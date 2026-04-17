import { useState } from "react";
import { Link } from "react-router-dom";

function ReportMachine() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <main className="app-shell">
      <div className="app-container">
        <div className="mx-auto w-full max-w-2xl uncw-card p-8">
          <h1 className="app-title">Report a Broken Machine</h1>
          <p className="mb-8 text-sm text-[var(--uncw-text-muted)]">
            Let us know what equipment is broken so we can fix it quickly.
          </p>

          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              /* UI-only success for now; wire to POST /reports (or similar) when backend exists. */
              setIsSubmitted(true);
            }}
          >
            <div>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="machineName"
              >
                Machine Name
              </label>
              <input
                id="machineName"
                name="machineName"
                type="text"
                required
                className="uncw-input"
                placeholder="e.g., Treadmill #4"
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="location"
              >
                Location
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                className="uncw-input"
                placeholder="e.g., Cardio Area"
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-semibold"
                htmlFor="issue"
              >
                Issue Description
              </label>
              <textarea
                id="issue"
                name="issue"
                required
                rows={4}
                className="uncw-input"
                placeholder="Describe what is broken..."
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button type="submit" className="uncw-btn-primary">
                Submit Report
              </button>
              <Link to="/rec-updates" className="uncw-btn-accent">
                Back to Updates
              </Link>
            </div>
          </form>

          {isSubmitted && (
            <p className="mt-6 rounded-lg border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-4 py-3 text-[var(--uncw-text)]">
              Thanks. Your report has been submitted.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default ReportMachine;
