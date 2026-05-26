import { useEffect, useState } from "react";

const apiUrl = process.env.REACT_APP_API_URL || "";
const tokenKey = "ecobright_admin_token";
const formatInr = (amount) => (amount === undefined || amount === null ? "-" : `Rs. ${Number(amount).toFixed(2)}`);

function Admin() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey) || "");
  const [feedback, setFeedback] = useState([]);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const logout = () => {
    localStorage.removeItem(tokenKey);
    setToken("");
    setFeedback([]);
    setHistory([]);
    setStatus("Logged out successfully.");
  };

  const loadAdminData = async (adminToken = token) => {
    if (!adminToken) return;

    setLoading(true);
    setStatus("");

    try {
      const headers = { Authorization: `Bearer ${adminToken}` };
      const [feedbackResponse, historyResponse] = await Promise.all([
        fetch(`${apiUrl}/api/feedback`, { headers }),
        fetch(`${apiUrl}/api/calculation-history`, { headers })
      ]);

      const feedbackData = await feedbackResponse.json();
      const historyData = await historyResponse.json();

      if (!feedbackResponse.ok || !feedbackData.success) {
        throw new Error(feedbackData.error || "Unable to load feedback.");
      }

      if (!historyResponse.ok || !historyData.success) {
        throw new Error(historyData.error || "Unable to load calculation history.");
      }

      setFeedback(feedbackData.feedback || []);
      setHistory(historyData.history || []);
    } catch (error) {
      localStorage.removeItem(tokenKey);
      setToken("");
      setStatus(error.message || "Admin session expired. Please login again.");
    } finally {
      setLoading(false);
    }
  };

  const login = async (event) => {
    event.preventDefault();
    setStatus("");

    if (!credentials.username.trim() || !credentials.password) {
      setStatus("Please enter admin username and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${apiUrl}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Admin login failed.");
      }

      localStorage.setItem(tokenKey, data.token);
      setToken(data.token);
      setCredentials({ username: "", password: "" });
    } catch (error) {
      setStatus(error.message || "Admin login failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadAdminData(token);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (!token) {
    return (
      <div className="animate-fade-in min-h-screen bg-[#f8faf7] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-lg border border-emerald-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-700 shadow-sm">
              Admin area
            </p>
            <h1 className="mt-6 text-4xl font-black text-slate-950 sm:text-5xl animate-fade-in">Manage EcoBright records.</h1>
            <p className="mt-4 leading-8 text-slate-650">
              Sign in to review user feedback and saved lighting calculations from the same polished dashboard style as the public pages.
            </p>
          </div>

          <section className="animate-fade-in rounded-lg border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/70">
            <h2 className="text-2xl font-black text-slate-950">Admin Login</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Login is only for the project admin to view feedback and calculation records.
            </p>

            <form onSubmit={login} className="mt-6 space-y-5">
              <label className="block">
                <span className="text-sm font-bold text-slate-700">Username</span>
                <input
                  name="username"
                  value={credentials.username}
                  onChange={onChange}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  placeholder="ecobright_admin"
                />
              </label>

              <label className="block">
                <span className="text-sm font-bold text-slate-700">Password</span>
                <input
                  name="password"
                  value={credentials.password}
                  onChange={onChange}
                  type="password"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  placeholder="Enter strong password"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-slate-950 px-5 py-3 font-black text-white transition hover:-translate-y-0.5 hover:bg-emerald-600 disabled:bg-slate-400"
              >
                {loading ? "Checking..." : "Login"}
              </button>
            </form>

            {status && <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-700">{status}</p>}
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in min-h-screen bg-[#f8faf7] px-4 py-14 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="animate-fade-in flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700">Admin dashboard</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950">EcoBright records</h2>
          <p className="mt-1 text-sm text-slate-600">Private area for feedback and calculation history.</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => loadAdminData(token)}
            disabled={loading}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 disabled:text-slate-400"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-600"
          >
            Logout
          </button>
        </div>
      </div>

      {status && <p className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-700">{status}</p>}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-emerald-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-emerald-700">Total Feedback</p>
          <p className="mt-2 text-3xl font-black text-slate-950">{feedback.length}</p>
        </div>
        <div className="rounded-lg border border-sky-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-sky-700">Total Calculations</p>
          <p className="mt-2 text-3xl font-black text-slate-950">{history.length}</p>
        </div>
        <div className="rounded-lg border border-amber-100 bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-amber-700">Latest Room Type</p>
          <p className="mt-2 text-xl font-black text-slate-950">{history[0]?.roomUsageType || "No data"}</p>
        </div>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-black text-slate-950">User Feedback</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Message</th>
                <th className="py-3 pr-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {feedback.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4 font-medium text-slate-900">{item.name}</td>
                  <td className="py-3 pr-4 text-slate-700">{item.message}</td>
                  <td className="py-3 pr-4 text-slate-500">{new Date(item.created_at).toLocaleString()}</td>
                </tr>
              ))}
              {!feedback.length && (
                <tr>
                  <td className="py-4 text-slate-500" colSpan="3">No feedback submitted yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-black text-slate-950">Calculation History</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 pr-4">Room</th>
                <th className="py-3 pr-4">Size</th>
                <th className="py-3 pr-4">Sunlight</th>
                <th className="py-3 pr-4">Bulbs</th>
                <th className="py-3 pr-4">Annual Cost</th>
                <th className="py-3 pr-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {history.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-4 font-medium text-slate-900">{item.roomUsageType}</td>
                  <td className="py-3 pr-4 text-slate-700">
                    {item.width} x {item.length} x {item.height} m
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{item.sunlight}</td>
                  <td className="py-3 pr-4 text-slate-700">{item.result?.requiredBulbs || "-"}</td>
                  <td className="py-3 pr-4 text-slate-700">{formatInr(item.result?.annualCost)}</td>
                  <td className="py-3 pr-4 text-slate-500">{new Date(item.created_at).toLocaleString()}</td>
                </tr>
              ))}
              {!history.length && (
                <tr>
                  <td className="py-4 text-slate-500" colSpan="6">No calculations saved yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
    </div>
  );
}

export default Admin;
