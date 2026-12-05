import { db, hmacHex, safeEqual } from "../_shared/common.ts";
import { FREE_LIMIT, PLANS } from "../_shared/plans.ts";

// Notifications are optional: a failure is logged but never breaks the webhook.
async function notify(workspaceId: string, type: string, title: string, message: string) {
  const { error } = await db
    .from("notifications")
    .insert({ workspace_id: workspaceId, type, title, message });
  if (error) console.error("Notification insert failed:", error.message);
}

// Updates the organization row and throws if the database rejects the update,
// so the failure is visible in the logs and Razorpay retries the webhook.
async function updateOrganization(workspaceId: string, values: Record<string, unknown>) {
  const { data, error } = await db
    .from("organizations")
    .update(values)
    .eq("id", workspaceId)
    .select("id");

  if (error) throw new Error(`Organization update failed: ${error.message}`);
  if (!data || data.length === 0) {
    throw new Error(`Organization update matched no rows for id ${workspaceId}`);
  }
}

Deno.serve(async (req) => {
  // The raw body is required for the signature check.
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") || "";

  const expected = await hmacHex(Deno.env.get("RAZORPAY_WEBHOOK_SECRET")!, raw);
  if (!safeEqual(expected, signature)) {
    console.error("Webhook rejected: invalid signature");
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    const event = JSON.parse(raw);
    const sub = event.payload?.subscription?.entity;
    const workspaceId = sub?.notes?.workspaceId;
    const plan = sub?.notes?.plan;

    console.log("Webhook event:", event.event, "workspace:", workspaceId, "plan:", plan);

    // Ignore events that are not linked to one of our organizations.
    if (!workspaceId || !PLANS[plan]) {
      console.log("Webhook ignored: missing workspaceId or unknown plan");
      return new Response("ok");
    }

    const renewal = sub.current_end
      ? new Date(sub.current_end * 1000).toISOString()
      : null;

    switch (event.event) {
      case "subscription.activated":
      case "subscription.charged":
        await updateOrganization(workspaceId, {
          plan,
          message_limit: PLANS[plan].limit,
          subscription_id: sub.id,
          subscription_status: "active",
          renewal_date: renewal,
          reminder_sent_for: null,
        });

        if (event.event === "subscription.charged" && renewal) {
          await notify(
            workspaceId,
            "success",
            "Plan renewed",
            `Your ${plan} plan has been renewed. Next renewal: ${new Date(renewal).toDateString()}.`,
          );
        }
        break;

      case "subscription.pending":
        await updateOrganization(workspaceId, { subscription_status: "past_due" });
        await notify(
          workspaceId,
          "warning",
          "Payment failed",
          "We could not renew your plan. Please check your payment method.",
        );
        break;

      case "subscription.halted":
        await updateOrganization(workspaceId, {
          plan: "free",
          message_limit: FREE_LIMIT,
          subscription_status: "halted",
        });
        await notify(
          workspaceId,
          "error",
          "Plan downgraded to Free",
          "Repeated payment failures moved your workspace to the Free plan. Please upgrade again.",
        );
        break;

      case "subscription.cancelled":
      case "subscription.completed":
        await updateOrganization(workspaceId, {
          plan: "free",
          message_limit: FREE_LIMIT,
          subscription_status: "cancelled",
        });
        await notify(
          workspaceId,
          "info",
          "Subscription ended",
          "Your workspace is now on the Free plan.",
        );
        break;
    }

    return new Response("ok");
  } catch (e) {
    // A non-200 response makes Razorpay retry, and the error shows up in the logs.
    console.error("Webhook processing failed:", (e as Error).message);
    return new Response("Webhook processing failed", { status: 500 });
  }
});