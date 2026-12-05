// Plan names -> Razorpay plan ids (Supabase secrets se) aur monthly message limits
export const PLANS: Record<string, { planId: string | undefined; limit: number }> = {
  starter: { planId: Deno.env.get("RAZORPAY_PLAN_STARTER"), limit: 50 },
  growth: { planId: Deno.env.get("RAZORPAY_PLAN_GROWTH"), limit: 150 },
  scale: { planId: Deno.env.get("RAZORPAY_PLAN_SCALE"), limit: 200 },
};

export const FREE_LIMIT = 50;
