// Razorpay calls the REST API directly (no intermediary required)
export async function rzp(method: string, path: string, body?: unknown) {
  const auth = "Basic " + btoa(
    `${Deno.env.get("RAZORPAY_KEY_ID")}:${Deno.env.get("RAZORPAY_KEY_SECRET")}`,
  );
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method,
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.description || "Razorpay request failed");
  return data;
}
