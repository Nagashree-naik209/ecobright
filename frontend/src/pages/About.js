import { useEffect } from "react";

const stats = [
  { label: "LED savings", value: "75%", detail: "Typical energy reduction with efficient bulbs." },
  { label: "Room inputs", value: "3 steps", detail: "Quick setup for room, light, and usage details." },
  { label: "Practical plans", value: "Ready to use", detail: "Bulb counts, wattage, and annual cost estimates." }
];

const features = [
  {
    title: "Room-first lighting",
    description: "EcoBright calculates lighting based on room size, wall color, and daylight rather than generic bulb labels."
  },
  {
    title: "Energy-aware guidance",
    description: "Gain suggestions that balance comfort and efficiency, with realistic yearly cost insights."
  },
  {
    title: "Fast, visual decisions",
    description: "The app turns technical lighting numbers into clear recommendations you can use immediately."
  }
];

const heroImageUrl =
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&fm=jpg&q=80&w=1200";

function About() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-900">
      <section className="relative overflow-hidden bg-[#f8faf7]">
        <div className="absolute inset-0 eco-grid opacity-70" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:min-h-[720px] lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8 lg:py-20">
          <div className="reveal-on-scroll max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
              About EcoBright
            </p>
            <div className="mt-7 space-y-6">
              <h1 className="max-w-3xl text-4xl font-black leading-[1.03] text-slate-950 sm:text-5xl lg:text-6xl">
                Plan brighter rooms with confidence and efficiency.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-650 sm:text-lg">
                EcoBright turns room dimensions, daylight, and wall tone into clear LED lighting recommendations so every space feels comfortable without wasting power.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                  <p className="text-3xl font-black text-slate-950">{item.value}</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-on-scroll reveal-delay-1">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70">
              <img
                src={heroImageUrl}
                alt="Bright modern living room with layered lighting"
                className="h-96 w-full rounded-[1.5rem] object-cover shadow-lg"
              />
              <div className="mt-6 grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Project focus</p>
                  <p className="mt-2 text-lg font-black text-slate-950">Realistic lighting advice for every room.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Comfort</p>
                    <p className="mt-2 text-sm text-slate-700">Balanced light that feels natural.</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Efficiency</p>
                    <p className="mt-2 text-sm text-slate-700">Recommended LED plans with cost context.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((item, index) => (
              <div
                key={item.title}
                className={`reveal-on-scroll rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg ${
                  index === 1 ? "reveal-delay-1" : index === 2 ? "reveal-delay-2" : ""
                }`}
              >
                <h2 className="text-xl font-black text-slate-950">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="reveal-on-scroll rounded-[1.75rem] bg-emerald-50 p-8 shadow-lg ring-1 ring-emerald-100">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">How it works</p>
            <p className="mt-4 text-sm leading-7 text-slate-700">Enter a room type, dimensions, and usage goals. EcoBright then recommends LED count, brightness targets, and yearly energy impact.</p>
          </div>
          <div className="reveal-on-scroll rounded-[1.75rem] bg-slate-900 p-8 text-white shadow-lg shadow-slate-900/10 reveal-delay-1">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-300">What’s included</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
              <li>✅ Practical lux and lumen planning</li>
              <li>✅ LED wattage and cost estimates</li>
              <li>✅ Comfort-first light balance</li>
            </ul>
          </div>
          <div className="reveal-on-scroll rounded-[1.75rem] bg-white p-8 shadow-lg ring-1 ring-slate-200 reveal-delay-2">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Why it matters</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">Good lighting supports productivity, mood, and sustainability. EcoBright helps you do that without over-lighting or overspending.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
