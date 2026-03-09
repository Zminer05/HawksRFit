import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200 bg-white px-4 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          to="/"
          className="text-lg font-semibold text-slate-900 hover:text-slate-700"
        >
          HawksRFit
        </Link>
        <ul className="flex gap-4 text-sm text-slate-600">
          <li>
            <Link to="/" className="hover:text-slate-900">
              Home
            </Link>
          </li>
          <li>
            <Link to="/equipment" className="hover:text-slate-900">
              Equipment
            </Link>
          </li>
          <li>
            <Link to="/leaderboards" className="hover:text-slate-900">
              Leaderboards
            </Link>
          </li>
          <li>
            <Link to="/workout-split" className="hover:text-slate-900">
              Workout Split
            </Link>
          </li>
          <li>
            <Link to="/rec-updates" className="hover:text-slate-900">
              Rec Updates
            </Link>
          </li>
          <li>
            <Link to="/login" className="hover:text-slate-900">
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
