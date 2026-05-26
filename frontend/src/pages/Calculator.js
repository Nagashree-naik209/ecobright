import { useState } from "react";

const fieldClass =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100";

const panelClass = "rounded-lg border border-slate-200 bg-white p-6 shadow-sm";

const formatInr = (amount) => `Rs. ${Number(amount || 0).toFixed(2)}`;

const formSections = [
  { number: "01", title: "Room size", description: "Measure the room so EcoBright can estimate total brightness." },
  { number: "02", title: "Daily use", description: "Tell us how the room is used and how long lights stay on." },
  { number: "03", title: "Room context", description: "Wall color, shape, and daylight change how much LED support you need." }
];

function Calculator() {
  const [form, setForm] = useState({
    width: "",
    length: "",
    height: "",
    usageHoursPerDay: "",
    roomWallColor: "white",
    roomUsageType: "living",
    roomShape: "rectangular",
    sunlight: "medium"
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const calculate = async (e) => {
    e.preventDefault();

    const width = Number(form.width);
    const length = Number(form.length);
    const height = Number(form.height);
    const usageHours = Number(form.usageHoursPerDay);

    if (!width || !length || !height || !usageHours) {
      setResult({ error: "Please fill all required fields with valid numbers." });
      return;
    }

    setLoading(true);
    setServerError("");

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "";
      const response = await fetch(`${apiUrl}/api/calculate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const contentType = response.headers.get("content-type") || "";
      let data;

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        throw new Error(`Proxy/backend error: ${text}`);
      }

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Backend calculation failed");
      }

      setResult(data.result);
    } catch (err) {
      setResult(null);
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const metricCards =
    result && !result.error
      ? [
          { label: "Room area", value: `${result.area.toFixed(1)} m2`, tone: "text-emerald-700" },
          { label: "Target brightness", value: `${result.targetLux} lux`, tone: "text-sky-700" },
          { label: "LED bulbs", value: result.requiredBulbs, tone: "text-amber-700" },
          { label: "Annual cost", value: formatInr(result.annualCost), tone: "text-rose-700" }
        ]
      : [];

  return (
    <div className="min-h-screen bg-[#f8faf7] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-8 grid max-w-5xl gap-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="inline-flex rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-700">
              Lighting calculator
            </p>
            <h1 className="mt-6 text-4xl font-black leading-tight text-slate-950 sm:text-5xl">
              Build a practical LED plan for your room.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-650">
              Enter room dimensions, usage, wall color, and daylight level. EcoBright turns that into bulb count, wattage, lumens, placement guidance, and yearly energy cost.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {formSections.map((section) => (
              <div key={section.number} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-700">{section.number} / {section.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{section.description}</p>
              </div>
            ))}
          </div>
        </header>

        <div className="mx-auto max-w-5xl space-y-8">
          <form onSubmit={calculate} className="space-y-5 rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <SectionTitle number="01" title="Room dimensions" />
              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                <Field label="Width" suffix="meters">
                  <input name="width" value={form.width} onChange={onChange} type="number" min="0" step="0.1" required className={fieldClass} placeholder="4.5" />
                </Field>
                <Field label="Length" suffix="meters">
                  <input name="length" value={form.length} onChange={onChange} type="number" min="0" step="0.1" required className={fieldClass} placeholder="6.0" />
                </Field>
                <Field label="Height" suffix="meters">
                  <input name="height" value={form.height} onChange={onChange} type="number" min="0" step="0.1" required className={fieldClass} placeholder="2.8" />
                </Field>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <SectionTitle number="02" title="Usage pattern" />
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Daily usage" suffix="hours">
                  <input name="usageHoursPerDay" value={form.usageHoursPerDay} onChange={onChange} type="number" min="0" step="0.1" required className={fieldClass} placeholder="8" />
                </Field>
                <Field label="Room usage type">
                  <input name="roomUsageType" value={form.roomUsageType} onChange={onChange} type="text" required className={fieldClass} placeholder="living room, bedroom, office" />
                </Field>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <SectionTitle number="03" title="Lighting context" />
              <div className="mt-5 grid gap-5 lg:grid-cols-3">
                <Field label="Wall color">
                  <input name="roomWallColor" value={form.roomWallColor} onChange={onChange} type="text" required className={fieldClass} placeholder="white, beige, gray" />
                </Field>
                <Field label="Room shape">
                  <select name="roomShape" value={form.roomShape} onChange={onChange} className={fieldClass}>
                    <option value="rectangular">Rectangular</option>
                    <option value="square">Square</option>
                    <option value="irregular">Irregular / L-shaped</option>
                  </select>
                </Field>
                <Field label="Natural light">
                  <select name="sunlight" value={form.sunlight} onChange={onChange} className={fieldClass}>
                    <option value="high">High daylight</option>
                    <option value="medium">Medium daylight</option>
                    <option value="low">Low daylight</option>
                  </select>
                </Field>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-slate-950 px-8 py-4 text-base font-black text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-600 disabled:bg-slate-400"
            >
              {loading ? "Calculating..." : "Calculate My Lighting"}
            </button>
          </form>

          <section className="space-y-5">
            {!result && !serverError && (
              <div className="calculator-preview rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-700">Result preview</p>
                <h2 className="mt-3 text-2xl font-black text-slate-950">Your lighting balance appears here.</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Run the calculator to see room brightness, bulb count, energy use, and installation recommendations.
                </p>
                <div className="mt-6 rounded-lg bg-slate-950 p-5 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-300">Example balance</p>
                      <p className="mt-2 text-3xl font-black">68 / 32</p>
                    </div>
                    <p className="text-right text-sm text-slate-300">Daylight / LED support</p>
                  </div>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-yellow-300 to-emerald-400" />
                  </div>
                </div>
              </div>
            )}

            {serverError && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{serverError}</p>}
            {result?.error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{result.error}</p>}

            {result && !result.error && (
              <>
                <div className="rounded-lg bg-slate-950 p-6 text-white shadow-xl shadow-slate-900/20">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-300">Recommended setup</p>
                  <h2 className="mt-3 text-3xl font-black">{result.requiredBulbs} LED bulbs</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Targeting {result.targetLux} lux with {result.totalWattage}W total power and about {formatInr(result.annualCost)} per year.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {metricCards.map((metric) => (
                    <div key={metric.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                      <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">{metric.label}</p>
                      <p className={`mt-2 text-3xl font-black ${metric.tone}`}>{metric.value}</p>
                    </div>
                  ))}
                </div>

                <div className={panelClass}>
                  <h3 className="text-xl font-black text-slate-950">Lighting requirements</h3>
                  <div className="mt-5 grid gap-3">
                    <ResultRow label="Recommended lumens" value={`${result.recommendedLumens.toLocaleString()} lm`} />
                    <ResultRow label="Power per bulb" value={`${result.singleBulbWatt} W`} />
                    <ResultRow label="Total system power" value={`${result.totalWattage} W`} />
                    <ResultRow label="Annual energy use" value={`${result.annualEnergyKWh} kWh`} />
                  </div>
                </div>

                <div className={panelClass}>
                  <h3 className="text-xl font-black text-slate-950">Recommended bulbs</h3>
                  <div className="mt-4 space-y-3">
                    {result.bulbOptions.map((option, index) => (
                      <article key={`${option.bulbType}-${index}`} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <h4 className="font-black text-slate-900">{option.bulbType}</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{option.description}</p>
                        <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
                          {option.formFactor} | {option.colorTemperature}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>

                <div className={panelClass}>
                  <h3 className="text-xl font-black text-slate-950">Placement guide</h3>
                  <div className="mt-4 space-y-3">
                    {result.placementRecommendations.map((rec, index) => (
                      <div key={`${rec.position}-${index}`} className="flex gap-3 rounded-lg bg-slate-50 p-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-sm font-black text-white">{index + 1}</span>
                        <div>
                          <p className="font-black text-slate-900">{rec.position}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{rec.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function ResultRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-slate-50 px-4 py-3">
      <span className="text-sm font-semibold text-slate-600">{label}</span>
      <strong className="text-right text-base text-slate-950">{value}</strong>
    </div>
  );
}

function SectionTitle({ number, title }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-xs font-black text-white">{number}</span>
      <h2 className="text-lg font-black text-slate-950">{title}</h2>
    </div>
  );
}

function Field({ label, suffix, children }) {
  return (
    <label className="block">
      <span className="flex items-center justify-between gap-3 text-sm font-bold text-slate-700">
        {label}
        {suffix && <span className="text-xs font-black uppercase tracking-[0.14em] text-slate-400">{suffix}</span>}
      </span>
      {children}
    </label>
  );
}

export default Calculator;
