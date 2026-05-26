import { NavLink } from "react-router-dom";

function NavBar() {
  const baseClasses = "text-slate-700 px-3 py-2 rounded-lg text-sm font-bold hover:bg-emerald-50 hover:text-emerald-700 transition duration-150 ease-out";
  const activeClasses = "bg-slate-950 text-white shadow-sm hover:bg-slate-950 hover:text-white";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3">
          <span className="text-xl font-black text-emerald-700">EcoBright</span>
          <span className="hidden text-sm font-semibold text-slate-500 sm:inline">Sustainable lighting calculator</span>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto">
          <NavLink to="/" className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : ""}`}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : ""}`}>
            About
          </NavLink>
          <NavLink to="/calculator" className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : ""}`}>
            Calculator
          </NavLink>
          <NavLink to="/feedback" className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : ""}`}>
            Feedback
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : ""}`}>
            Admin Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
