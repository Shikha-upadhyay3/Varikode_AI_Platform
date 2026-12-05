import { corsHeaders, db, getWorkspaceId, json } from "../_shared/common.ts";
import { rzp } from "../_shared/razorpay.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const workspaceId = await getWorkspaceId(req);
    if (!workspaceId) return json({ error: "Unauthorized" }, 401);

    const { data: org } = await db
      .from("organizations")
      .select("subscription_id")
      .eq("id", workspaceId)
      .single();

    if (!org?.subscription_id) return json({ error: "No subscription" }, 400);

    // Cancel_at_cycle_end: 1 = Access will continue until the end of the billing cycle
    await rzp("POST", `/subscriptions/${org.subscription_id}/cancel`, { cancel_at_cycle_end: 1 });
    await db.from("organizations").update({ subscription_status: "cancelling" }).eq("id", workspaceId);

    return json({ ok: true });
  } catch (e) {
    console.error("cancel-subscription error:", e);
    return json({ error: (e as Error).message || "Could not cancel" }, 500);
  }
});
