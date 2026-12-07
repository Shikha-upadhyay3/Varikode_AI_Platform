// Plan names -> Razorpay plan ids (Supabase secrets se) aur monthly message limits
export const PLANS: Record<string, { planId: string | undefined; limit: number }> = {
starter: { planId: Deno.env.get("RAZORPAY_PLAN_STARTER"), limit: 1000 },
growth: { planId: Deno.env.get("RAZORPAY_PLAN_GROWTH"), limit: 2000 },
scale: { planId: Deno.env.get("RAZORPAY_PLAN_SCALE"), limit: 3000 },
};

// Free trial: 7 din ke andar itne messages
export const FREE_LIMIT = 50;