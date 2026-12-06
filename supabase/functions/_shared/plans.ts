// Plan names -> Razorpay plan ids (Supabase secrets se) aur monthly message limits
export const PLANS: Record<string, { planId: string | undefined; limit: number }> = {
starter: { planId: Deno.env.get("RAZORPAY_PLAN_STARTER"), limit: 500 },
growth: { planId: Deno.env.get("RAZORPAY_PLAN_GROWTH"), limit: 1500 },
scale: { planId: Deno.env.get("RAZORPAY_PLAN_SCALE"), limit: 4000 },
};

// Free trial: 7 din ke andar itne messages
export const FREE_LIMIT = 50;