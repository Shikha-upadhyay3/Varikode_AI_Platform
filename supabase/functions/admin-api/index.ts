import { createClient } from "npm:@supabase/supabase-js@2";

const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

// Sirf kamai ke andaze ke liye. plans.js ke prices se match rakhna.
const PRICES: Record<string, number> = { starter: 20, growth: 35, scale: 45 };
const PAID_STATUSES = ["active", "cancelling", "past_due"];
const AI_COST_PER_REPLY_USD = 0.002; // andaza, asli number SQL se naapna

function cors(origin: string | null) {
  return {
    "Access-Control-Allow-Origin": origin ?? "*",
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

Deno.serve(async (req) => {
  const h = cors(req.headers.get("origin"));
  const json = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { ...h, "Content-Type": "application/json" } });

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  if (req.method !== "POST") return json(405, { error: "Use POST" });

  try {
    // 1. Kaun login hai?
    const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
    if (!token) return json(401, { error: "Not logged in" });
    const { data: userData, error: userErr } = await admin.auth.getUser(token);
    const email = userData?.user?.email?.toLowerCase();
    if (userErr || !email) return json(401, { error: "Not logged in" });

    // 2. Kya wo admin list me hai?
    const { data: adminRow } = await admin
      .from("platform_admins").select("email").eq("email", email).maybeSingle();
    const isAdmin = !!adminRow;

    const body = await req.json().catch(() => ({}));
    if (body?.action === "whoami") return json(200, { isAdmin });
    if (!isAdmin) return json(403, { error: "Not allowed" });

    // 3. Overview
    if (body?.action === "overview") {
      const now = new Date();
      const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();

      const { data: orgs, error } = await admin
        .from("organizations")
        .select("id, name, plan, message_limit, subscription_status, trial_ends_at, created_at")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;

      const rows = await Promise.all((orgs ?? []).map(async (o) => {
        const [used, bots] = await Promise.all([
          admin.from("messages")
            .select("id, conversations!inner(organization_id)", { count: "exact", head: true })
            .eq("conversations.organization_id", o.id)
            .eq("role", "assistant")
            .gte("created_at", monthStart),
          admin.from("chatbots")
            .select("id", { count: "exact", head: true })
            .eq("organization_id", o.id),
        ]);

        // Owner ki email (memberships ke column alag hue to ye khali rahega)
        let ownerEmail: string | null = null;
        try {
          const { data: m } = await admin
            .from("memberships").select("user_id, role").eq("organization_id", o.id).limit(10);
          const owner = (m ?? []).find((x: { role?: string }) => x.role === "owner") ?? (m ?? [])[0];
          if (owner?.user_id) {
            const { data: u } = await admin.auth.admin.getUserById(owner.user_id);
            ownerEmail = u?.user?.email ?? null;
          }
        } catch { /* ignore */ }

        return {
          ...o,
          used_this_month: used.count ?? 0,
          chatbots: bots.count ?? 0,
          owner_email: ownerEmail,
        };
      }));

      const paid = rows.filter((r) =>
        r.plan !== "free" && PAID_STATUSES.includes(String(r.subscription_status)));
      const replies = rows.reduce((s, r) => s + r.used_this_month, 0);

      return json(200, {
        totals: {
          organizations: rows.length,
          paid_clients: paid.length,
          monthly_revenue_usd: paid.reduce((s, r) => s + (PRICES[r.plan] ?? 0), 0),
          replies_this_month: replies,
          est_ai_cost_usd: Math.round(replies * AI_COST_PER_REPLY_USD * 100) / 100,
        },
        organizations: rows,
      });
    }

    return json(400, { error: "Unknown action" });
  } catch (e) {
    console.error("admin-api error:", (e as Error).message);
    return json(500, { error: "Something went wrong" });
  }
});