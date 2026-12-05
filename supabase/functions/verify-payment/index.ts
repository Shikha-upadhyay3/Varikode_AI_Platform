import { corsHeaders, getWorkspaceId, hmacHex, json, safeEqual } from "../_shared/common.ts";
import { PLANS } from "../_shared/plans.ts";
import { rzp } from "../_shared/razorpay.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const {
      razorpay_payment_id,
      razorpay_subscription_id,
      razorpay_signature,
      plan,
    } = await req.json();

    const workspaceId = await getWorkspaceId(req);
    if (!workspaceId) return json({ error: "Unauthorized" }, 401);
    if (!plan || !Object.hasOwn(PLANS, plan)) return json({ error: "Invalid plan" }, 400);
    if (!PLANS[plan].planId) return json({ error: "Razorpay Plan ID is not configured" }, 500);

    if (!razorpay_payment_id || !razorpay_subscription_id || !razorpay_signature) {
      return json({ error: "Missing payment verification details" }, 400);
    }

    const expected = await hmacHex(
      Deno.env.get("RAZORPAY_KEY_SECRET")!,
      `${razorpay_payment_id}|${razorpay_subscription_id}`,
    );
    if (!safeEqual(expected, razorpay_signature)) {
      return json({ error: "Invalid payment signature" }, 400);
    }

    const subscription = await rzp("GET", `/subscriptions/${razorpay_subscription_id}`);

    if (
      subscription.plan_id !== PLANS[plan].planId ||
      subscription.notes?.workspaceId !== workspaceId ||
      subscription.notes?.plan !== plan
    ) {
      return json({ error: "Subscription details do not match" }, 400);
    }

    //The plan will activate.
    return json({
      ok: true,
      message: "Payment signature verified. Waiting for subscription activation.",
    });
  } catch (e) {
    console.error("Payment verification error:", e);
    return json({ error: "Payment verification failed" }, 500);
  }
});
