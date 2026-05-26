import { useEffect } from "react";
import { Link } from "react-router-dom";

const icons = {
  savings: (
    <path d="M12 3v18m6-13.5C16.7 5.7 14.6 4.8 12 4.8c-3.1 0-5.2 1.4-5.2 3.5 0 4.8 10.4 2.2 10.4 7.3 0 2.1-2.1 3.6-5.2 3.6-2.8 0-5.1-1-6.5-3" />
  ),
  steps: <path d="M4 6h16M4 12h16M4 18h10" />,
  insight: <path d="M12 3a7 7 0 0 0-4 12.7V19h8v-3.3A7 7 0 0 0 12 3Zm-3 18h6" />,
  room: <path d="M4 20V6l8-3 8 3v14M8 20v-8h8v8" />,
  calculate: <path d="M6 4h12v16H6zM9 8h6M9 12h2m4 0h.01M9 16h2m4 0h.01" />,
  led: <path d="M9 18h6m-5-3h4m-2-12a5 5 0 0 0-3 9v3h6v-3a5 5 0 0 0-3-9Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  lux: <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.4-6.4-2.1 2.1M7.7 16.3l-2.1 2.1m12.8 0-2.1-2.1M7.7 7.7 5.6 5.6M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />,
  lumens: <path d="M5 12h14M12 5v14M7 7l10 10M17 7 7 17" />,
  watts: <path d="m13 2-7 12h6l-1 8 7-12h-6l1-8Z" />,
  kwh: <path d="M4 14a8 8 0 0 1 16 0M7 14a5 5 0 0 1 10 0M12 14l3-4M5 18h14" />,
  cost: <path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h3" />,
  factors: <path d="M4 7h16M7 7v10m10-10v10M4 17h16M9 4h6v16H9z" />
};

const stats = [
  { value: "75%", label: "LED Savings", icon: "savings" },
  { value: "3", label: "Input Steps", icon: "steps" },
  { value: "24/7", label: "Room Insight", icon: "insight" }
];

const heroImageUrl =
  "https://images.unsplash.com/photo-1751945965597-71171ec7a458?auto=format&fit=crop&fm=jpg&q=80&w=1600";

const roomReadings = [
  { label: "Target brightness", value: "420 lux" },
  { label: "LED plan", value: "5 x 12W" },
  { label: "Yearly cost", value: "Rs. 180.00" }
];

const steps = [
  {
    title: "Describe the room",
    eyebrow: "Step 1",
    icon: "room",
    description:
      "Add dimensions, wall color, usage, and sunlight so recommendations match the actual space."
  },
  {
    title: "Calculate lighting needs",
    eyebrow: "Step 2",
    icon: "calculate",
    description:
      "EcoBright converts room conditions into target lux, total lumens, and the right bulb count."
  },
  {
    title: "Choose smarter LEDs",
    eyebrow: "Step 3",
    icon: "led",
    description:
      "Compare wattage, energy use, placement guidance, and annual cost before buying bulbs."
  }
];

const lightingTerms = [
  {
    title: "Lux",
    label: "Illuminance",
    icon: "lux",
    tone: "emerald",
    description:
      "Brightness level measured in lux. Higher lux means brighter light. Living rooms need 100-300 lux, while offices require 300-500 lux."
  },
  {
    title: "Lumens",
    label: "Light Output",
    icon: "lumens",
    tone: "sky",
    description:
      "Total amount of light produced by bulbs. More lumens means brighter light. A 60W incandescent bulb produces about 800 lumens."
  },
  {
    title: "Watts",
    label: "Power",
    icon: "watts",
    tone: "amber",
    description:
      "Electricity consumption. Lower watts means more energy efficient. LED bulbs use much less power than traditional bulbs for the same brightness."
  },
  {
    title: "kWh",
    label: "Energy Use",
    icon: "kwh",
    tone: "violet",
    description:
      "Kilowatt-hours measure total energy consumption. Multiply watts x hours used / 1000. Lower kWh means lower electricity bills."
  },
  {
    title: "Annual Cost",
    label: "Budget Impact",
    icon: "cost",
    tone: "rose",
    description:
      "Estimated yearly electricity cost based on your usage hours and local electricity rates. Helps you compare lighting options financially."
  },
  {
    title: "Room Factors",
    label: "Context",
    icon: "factors",
    tone: "indigo",
    description:
      "Wall color and sunlight affect brightness needs. Dark walls absorb light, requiring more bulbs. Good sunlight reduces artificial lighting needs."
  }
];

const tips = [
  'Enter any room type like "home office" or "guest bedroom" and see dynamic lighting guidance.',
  'Use natural daylight first, then add LEDs where shadows remain.',
  'Pick warm light for relaxing rooms and neutral light for task-heavy spaces.',
  'Smart bulbs help reduce waste with dimming, schedules, and room-by-room control.'
];

const toneClasses = {
  emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  sky: "bg-sky-50 text-sky-600 ring-sky-100",
  amber: "bg-amber-50 text-amber-600 ring-amber-100",
  violet: "bg-violet-50 text-violet-600 ring-violet-100",
  rose: "bg-rose-50 text-rose-600 ring-rose-100",
  indigo: "bg-indigo-50 text-indigo-600 ring-indigo-100"
};

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {icons[name]}
    </svg>
  );
}

function Home() {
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
              Smart lighting calculator
            </p>

            <div className="mt-7 space-y-6">
              <h1 className="max-w-3xl text-4xl font-black leading-[1.03] text-slate-950 sm:text-6xl lg:text-7xl">
                Find your perfect light balance.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-650 sm:text-lg">
                Plan rooms that feel bright, comfortable, and efficient. EcoBright blends daylight, wall color, room size, and LED wattage into one clear recommendation.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/calculator"
                className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-7 py-4 text-base font-black text-white shadow-xl shadow-slate-900/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
              >
                Try the Calculator
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-7 py-4 text-base font-bold text-slate-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-700"
              >
                How It Works
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
              {roomReadings.map((reading) => (
                <div key={reading.label} className="rounded-lg border border-slate-200 bg-white/85 p-4 shadow-sm backdrop-blur">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{reading.label}</p>
                  <p className="mt-2 text-xl font-black text-slate-950">{reading.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-on-scroll reveal-delay-1">
            <div className="home-hero-visual" aria-label="Bright living room with daylight and LED lighting analysis overlay">
              <img
                src={heroImageUrl}
                alt="Modern bright living room with daylight, lamps, and ceiling lighting"
                className="home-hero-image"
              />
              <div className="hero-light-sweep" aria-hidden="true" />
              <div className="hero-meter hero-meter-top">
                <span>Natural light</span>
                <strong>68%</strong>
                <div className="meter-track"><i style={{ width: "68%" }} /></div>
              </div>
              <div className="hero-meter hero-meter-bottom">
                <span>LED support</span>
                <strong>32%</strong>
                <div className="meter-track"><i style={{ width: "32%" }} /></div>
              </div>
              <div className="hero-plan-card">
                <p>Recommended balance</p>
                <strong>Warm LEDs + daylight</strong>
                <span>Even light for reading, relaxing, and saving energy.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:px-6 md:grid-cols-3 lg:px-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`reveal-on-scroll rounded-lg border border-slate-200 bg-white p-5 shadow-sm ${
                index === 1 ? "reveal-delay-1" : index === 2 ? "reveal-delay-2" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
                  <Icon name={stat.icon} />
                </span>
                <div>
                  <p className="text-3xl font-black text-slate-950">{stat.value}</p>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="reveal-on-scroll mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-emerald-600">How it works</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">Three steps from room data to a smarter LED plan.</h2>
          </div>

          <div className="relative mt-12 grid gap-5 lg:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent lg:block" />
            {steps.map((step, index) => (
              <article
                key={step.title}
                className={`reveal-on-scroll group relative rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-200/70 ${
                  index === 1 ? "reveal-delay-1" : index === 2 ? "reveal-delay-2" : ""
                }`}
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-lg bg-slate-950 text-white shadow-lg shadow-slate-900/20 transition duration-200 group-hover:bg-emerald-500">
                  <Icon name={step.icon} />
                </div>
                <p className="mt-6 text-sm font-black uppercase tracking-[0.18em] text-emerald-600">{step.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-black text-slate-950">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="reveal-on-scroll mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-emerald-600">Lighting terms</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">Clear recommendations, without the guesswork.</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              The calculator explains the numbers behind a better lighting setup, from brightness to yearly energy cost.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {lightingTerms.map((term, index) => (
              <article
                key={term.title}
                className={`reveal-on-scroll rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg ${
                  index % 3 === 1 ? "reveal-delay-1" : index % 3 === 2 ? "reveal-delay-2" : ""
                }`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ring-1 ${toneClasses[term.tone]}`}>
                  <Icon name={term.icon} />
                </div>
                <h3 className="mt-5 text-2xl font-black text-slate-950">{term.title}</h3>
                <p className="mt-1 text-xs font-black uppercase tracking-[0.18em] text-emerald-600">{term.label}</p>
                <p className="mt-4 text-sm leading-6 text-slate-600">{term.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="reveal-on-scroll rounded-lg border border-emerald-100 bg-emerald-50 p-8 shadow-sm lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.22em] text-emerald-700">Practical tips</p>
                <h2 className="mt-3 text-3xl font-black text-slate-950">Make every bulb work smarter.</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {tips.map((tip) => (
                  <p key={tip} className="flex gap-3 rounded-lg bg-white/75 p-4 text-sm font-medium leading-6 text-slate-700 ring-1 ring-emerald-100">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    {tip}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-[#0f172a] px-4 py-8 text-center text-sm font-semibold text-slate-300">
        Empower your home with smart lighting decisions.
      </footer>
    </div>
  );
}

export default Home;
