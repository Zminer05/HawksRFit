import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="w-full border-b border-slate-200 bg-white/90 backdrop-blur px-4 py-3"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          to="/"
          className="text-lg font-semibold text-slate-900 hover:text-slate-700"
          title="Go to HawksRFit home"
        >
          HawksRFit
        </Link>
        <ul className="flex gap-5 text-sm text-slate-600">
          <li>
            <Link to="/" className="hover:text-slate-900" title="Go to Home page">
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/equipment"
              className="hover:text-slate-900"
              title="Browse gym equipment"
            >
              Equipment
            </Link>
          </li>
          <li>
            <Link
              to="/leaderboards"
              className="hover:text-slate-900"
              title="View leaderboards"
            >
              Leaderboards
            </Link>
          </li>
          <li>
            <Link
              to="/workout-split"
              className="hover:text-slate-900"
              title="See workout split"
            >
              Workout Split
            </Link>
          </li>
          <li>
            <Link
              to="/rec-updates"
              className="hover:text-slate-900"
              title="View Rec Center updates"
            >
              Rec Updates
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              className="hover:text-slate-900"
              title="Log in to HawksRFit"
            >
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
