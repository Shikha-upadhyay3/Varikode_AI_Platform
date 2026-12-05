import { corsHeaders, getWorkspaceId, json } from "../_shared/common.ts";
import { PLANS } from "../_shared/plans.ts";
import { rzp } from "../_shared/razorpay.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const { plan } = await req.json();
    const workspaceId = await getWorkspaceId(req);

    if (!workspaceId) return json({ error: "Unauthorized" }, 401);
    if (!plan || !Object.hasOwn(PLANS, plan)) return json({ error: "Invalid plan" }, 400);
    if (!PLANS[plan].planId) return json({ error: "Razorpay Plan ID is not configured" }, 500);

    const subscription = await rzp("POST", "/subscriptions", {
      plan_id: PLANS[plan].planId,
      total_count: 120, // If 'razorpay' throws an error, set it to 12 or 60.
      customer_notify: 1,
      notes: { workspaceId, plan },
    });

    return json({ subscriptionId: subscription.id });
  } catch (e) {
    console.error("create-subscription error:", e);
    return json({ error: (e as Error).message || "Could not create subscription" }, 500);
  }
});
