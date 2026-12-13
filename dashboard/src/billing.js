import { authFetch } from "./authFetch";

// Payment functions Supabase Edge Functions par chalte hain
const FN = (name) => `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/${name}`;

function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Razorpay checkout could not load"));
    document.body.appendChild(script);
  });
}

export async function handleUpgrade(plan) {
  try {
    await loadRazorpay();

    const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!key) throw new Error("Razorpay Key ID is not configured");

    const res = await authFetch(FN("create-subscription"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });

    const data = await res.json();
    if (!res.ok || !data.subscriptionId) {
      throw new Error(data.error || "Could not create subscription");
    }

    const checkout = new window.Razorpay({
      key,
      subscription_id: data.subscriptionId,
      name: "Varikode AI Chatbot",
      description: `${plan} plan (monthly auto-renewal)`,

      handler: async (response) => {
        try {
          const verification = await authFetch(FN("verify-payment"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, plan }),
          });

          const result = await verification.json();
          if (!verification.ok || !result.ok) {
            throw new Error(result.error || "Payment verification failed");
          }

          alert("Payment verified successfully. Your subscription will activate after Razorpay confirms it.");
          window.location.href = "/?payment=verified";
        } catch (error) {
          console.error("Payment verification:", error);
          alert(error.message || "Payment verification failed. Please contact support.");
        }
      },

      modal: { ondismiss: () => console.log("Razorpay checkout closed") },
      theme: { color: "#2dd4bf" },
    });

    checkout.on("payment.failed", (response) => {
      console.error("Payment failed:", response.error);
      alert(response.error?.description || "Payment failed. Please try again.");
    });

    checkout.open();
  } catch (error) {
    console.error("Upgrade error:", error);
    alert(error.message || "Unable to start payment. Please try again.");
  }
}
