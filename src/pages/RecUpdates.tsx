import { Link } from "react-router-dom";

// TODO - Add real updates and notices from the facility
// Mock data for now, but this page should be dynamic and pull from a database in the future

function RecUpdates() {
  return (
    <main className="app-shell">
      <div className="app-container">
        {/* Title + action */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="uncw-card p-6">
            <h1 className="app-title">Updates & Notices</h1>
            <p className="app-subtitle">
              Important updates and information for the facility.
            </p>
          </div>
          <Link
            to="/report-machine"
            className="uncw-btn-accent inline-flex items-center justify-center"
          >
            Report Broken Machine
          </Link>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Closures */}
          <div className="uncw-card p-6 transition hover:shadow-lg">
            <h2 className="mb-4 text-xl font-semibold text-[var(--uncw-text)]">
              Closures
            </h2>
            <ul className="space-y-2 text-[var(--uncw-text-muted)]">
              <li>• Gym closed for repairs</li>
              <li className="text-sm text-[var(--uncw-text-muted)]">
                February 1st
              </li>
            </ul>
          </div>

          {/* Upcoming Events */}
          <div className="uncw-card p-6 transition hover:shadow-lg">
            <h2 className="mb-4 text-xl font-semibold text-[var(--uncw-text)]">
              Upcoming Events
            </h2>
            <ul className="space-y-2 text-[var(--uncw-text-muted)]">
              <li>• Safety Training Session</li>
              <li className="text-sm text-[var(--uncw-text-muted)]">
                February 1st, 7:00 PM
              </li>
            </ul>
          </div>

          {/* Equipment Maintenance */}
          <div className="uncw-card p-6 transition hover:shadow-lg">
            <h2 className="mb-4 text-xl font-semibold text-[var(--uncw-text)]">
              Equipment Maintenance
            </h2>
            <ul className="space-y-2 text-[var(--uncw-text-muted)]">
              <li>• Treadmill maintenance</li>
              <li className="text-sm text-[var(--uncw-text-muted)]">
                February 1st, 8:00 AM
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

export default RecUpdates;
