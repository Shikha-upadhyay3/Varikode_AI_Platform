import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";

const box = { padding: 10, borderRadius: 8, background: "#14141f", color: "#fff", border: "1px solid #2a2a3a", width: "100%", marginTop: 6 };
const btn = { padding: "8px 16px", borderRadius: 8, border: "none", background: "#14b8a6", color: "#fff", cursor: "pointer" };
const hint = { opacity: 0.6, fontSize: 13, margin: "4px 0 8px" };
const divider = { margin: "28px 0", border: 0, borderTop: "1px solid rgba(255,255,255,0.1)" };
const isHttps = (u) => !u || /^https:\/\//i.test(u.trim());

export default function ChatbotExtras({ chatbot }) {
  const [questions, setQuestions] = useState(chatbot.suggested_questions ?? []);
  const [qInput, setQInput] = useState("");
  const [meeting, setMeeting] = useState(chatbot.meeting_link ?? "");
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: "", price: "", image_url: "", product_url: "" });
  const [msg, setMsg] = useState("");

  async function loadProducts() {
    const { data } = await supabase
      .from("chatbot_products")
      .select("*")
      .eq("chatbot_id", chatbot.id)
      .order("sort_order")
      .order("created_at");
    setProducts(data ?? []);
  }

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatbot.id]);

  async function saveSettings(nextQuestions = questions) {
    if (!isHttps(meeting)) {
      setMsg("Meeting link https:// se shuru hona chahiye");
      return;
    }
    const { error } = await supabase
      .from("chatbots")
      .update({ suggested_questions: nextQuestions, meeting_link: meeting.trim() || null })
      .eq("id", chatbot.id);
    setMsg(error ? error.message : "Saved ✓");
    setTimeout(() => setMsg(""), 2500);
  }

  function addQuestion() {
    const q = qInput.trim().slice(0, 40);
    if (!q || questions.length >= 5) return;
    const next = [...questions, q];
    setQuestions(next);
    setQInput("");
    saveSettings(next);
  }

  function removeQuestion(i) {
    const next = questions.filter((_, idx) => idx !== i);
    setQuestions(next);
    saveSettings(next);
  }

  async function addProduct() {
    if (!form.title.trim()) {
      setMsg("Product ka naam likho");
      return;
    }
    if (!isHttps(form.image_url) || !isHttps(form.product_url)) {
      setMsg("Image aur product link https:// wale hone chahiye");
      return;
    }
    const { error } = await supabase.from("chatbot_products").insert({
      organization_id: chatbot.organization_id,
      chatbot_id: chatbot.id,
      title: form.title.trim(),
      price: form.price.trim() || null,
      image_url: form.image_url.trim() || null,
      product_url: form.product_url.trim() || null,
      sort_order: products.length,
    });
    if (error) {
      setMsg(error.message);
      return;
    }
    setForm({ title: "", price: "", image_url: "", product_url: "" });
    setMsg("Product added ✓");
    setTimeout(() => setMsg(""), 2500);
    loadProducts();
  }

  async function removeProduct(id) {
    await supabase.from("chatbot_products").delete().eq("id", id);
    loadProducts();
  }

  return (
    <div style={{ maxWidth: 640, color: "#fff" }}>
      <h3>Suggested questions (optional, max 5)</h3>
      <p style={hint}>Quick buttons visitors can tap to start chatting.</p>
      {questions.map((q, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
          <span>{q}</span>
          <button type="button" onClick={() => removeQuestion(i)}>Delete</button>
        </div>
      ))}
      {questions.length < 5 && (
        <div style={{ display: "flex", gap: 8 }}>
          <input
            style={box}
            maxLength={40}
            placeholder="e.g. What are your shipping details?"
            value={qInput}
            onChange={(e) => setQInput(e.target.value)}
          />
          <button type="button" style={{ ...btn, marginTop: 6 }} onClick={addQuestion}>Add</button>
        </div>
      )}

      <hr style={divider} />

      <h3>Meeting link (optional)</h3>
      <p style={hint}>Shown as a "Book a meeting" button when a visitor asks for a call or demo.</p>
      <input
        style={box}
        placeholder="https://calendly.com/team-varikode/30min"
        value={meeting}
        onChange={(e) => setMeeting(e.target.value)}
      />
      <button type="button" style={{ ...btn, marginTop: 8 }} onClick={() => saveSettings()}>Save meeting link</button>

      <hr style={divider} />

      <h3>Products (optional)</h3>
      <p style={hint}>Product cards shown in the chat. Skip this if you don't sell products.</p>
      {products.map((p) => (
        <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
          {p.image_url && (
            <img src={p.image_url} alt="" style={{ width: 44, height: 44, objectFit: "cover", borderRadius: 8 }} />
          )}
          <span style={{ flex: 1 }}>{p.title} {p.price && `· ${p.price}`}</span>
          <button type="button" onClick={() => removeProduct(p.id)}>Delete</button>
        </div>
      ))}
      <input style={box} placeholder="Product name *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <input style={box} placeholder="Price (e.g. $25)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
      <input style={box} placeholder="Image URL (https://...)" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
      <input style={box} placeholder="Product page link (https://...)" value={form.product_url} onChange={(e) => setForm({ ...form, product_url: e.target.value })} />
      <button type="button" style={{ ...btn, marginTop: 8 }} onClick={addProduct}>Add product</button>

      {msg && <p style={{ color: "#4ade80" }}>{msg}</p>}
    </div>
  );
}