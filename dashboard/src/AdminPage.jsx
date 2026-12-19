import { useEffect, useState } from "react";
import { authFetch } from "./authFetch";

const API = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-api`;

async function call(action) {
  const res = await authFetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// Menu me "Admin" link sirf admin ko dikhane ke liye
export async function checkIsAdmin() {
  try {
    const data = await call("whoami");
    return data.isAdmin === true;
  } catch {
    return false;
  }
}

const card = { background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 16, minWidth: 170 };
const cell = { padding: "10px 12px", textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.08)", whiteSpace: "nowrap" };

export default function AdminPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    call("overview").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <div style={{ padding: 24 }}>Admin data load nahi hua: {error}</div>;
  if (!data) return <div style={{ padding: 24 }}>Loading...</div>;

  const t = data.totals;
  const date = (v) => (v ? new Date(v).toLocaleDateString("en-IN") : "-");

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 16 }}>Admin</h1>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
        <div style={card}><div>Organizations</div><h2>{t.organizations}</h2></div>
        <div style={card}><div>Paid clients</div><h2>{t.paid_clients}</h2></div>
        <div style={card}><div>Monthly revenue (est.)</div><h2>${t.monthly_revenue_usd}</h2></div>
        <div style={card}><div>AI replies this month</div><h2>{t.replies_this_month}</h2></div>
        <div style={card}><div>AI cost (est.)</div><h2>${t.est_ai_cost_usd}</h2></div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              {["Organization", "Owner", "Plan", "Status", "Used / Limit", "Chatbots", "Trial ends", "Created"].map((c) => (
                <th key={c} style={cell}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.organizations.map((o) => (
              <tr key={o.id}>
                <td style={cell}>{o.name}</td>
                <td style={cell}>{o.owner_email || "-"}</td>
                <td style={cell}>{o.plan}</td>
                <td style={cell}>{o.subscription_status}</td>
                <td style={cell}>{o.used_this_month} / {o.message_limit}</td>
                <td style={cell}>{o.chatbots}</td>
                <td style={cell}>{date(o.trial_ends_at)}</td>
                <td style={cell}>{date(o.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}