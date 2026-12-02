import { useState } from "react";

export default function EnquiryForm({ blueprint }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, blueprint }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed.");
      setStatus("done");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="success">
        <h3>Thank you, {form.name}!</h3>
        <p>Your project blueprint has been sent. The Cynbit team will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={submit}>
      <h3>Send this blueprint to Cynbit</h3>
      <input name="name" placeholder="Full name *" value={form.name} onChange={onChange} required />
      <input name="email" type="email" placeholder="Email address *" value={form.email} onChange={onChange} required />
      <input name="company" placeholder="Company (optional)" value={form.company} onChange={onChange} />
      <textarea name="message" placeholder="Anything else we should know? (optional)" rows={3} value={form.message} onChange={onChange} />
      {status === "error" && <p className="error">{error}</p>}
      <button className="primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}
