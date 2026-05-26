import { useState } from "react";

function Feedback() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState("");

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("");

    if (!form.name.trim() || !form.message.trim()) {
      setStatus("Please enter both your name and message.");
      return;
    }

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "";
      const response = await fetch(`${apiUrl}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to submit feedback.");
      }

      setStatus("Thank you for your feedback. We'll review it soon.");
      setForm({ name: "", message: "" });
    } catch (error) {
      setStatus(error.message || "Unable to submit feedback.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <aside className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-700">Feedback</p>
          <h1 className="mt-4 text-4xl font-black text-slate-950">Help EcoBright feel clearer.</h1>
          <p className="mt-4 leading-8 text-slate-650">
            Share ideas, problems, or page suggestions. Your notes help improve the calculator and the lighting guidance.
          </p>
          <div className="mt-8 rounded-lg bg-slate-950 p-5 text-white">
            <p className="text-sm font-bold text-emerald-300">Good feedback includes</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              The room type you tested, what felt confusing, and what information you wanted to see next.
            </p>
          </div>
        </aside>

        <section className="rounded-lg border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70">
          <form onSubmit={onSubmit} className="space-y-5">
            <label className="block">
              <span className="text-sm font-bold text-slate-700">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                placeholder="John Doe"
              />
            </label>

            <label className="block">
              <span className="text-sm font-bold text-slate-700">Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                rows={7}
                className="mt-2 w-full resize-y rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                placeholder="How can we improve EcoBright?"
              />
            </label>

            <button
              type="submit"
              className="inline-flex rounded-lg bg-slate-950 px-6 py-3 font-black text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              Submit Feedback
            </button>
          </form>

          {status && <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">{status}</p>}
        </section>
      </div>
    </div>
  );
}

export default Feedback;
