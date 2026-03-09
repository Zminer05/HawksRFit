import { useState } from "react";
import { Link } from "react-router-dom";

function ReportMachine() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12 text-gray-800">
      <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-8 shadow-md">
        <h1 className="mb-2 text-3xl font-bold">Report a Broken Machine</h1>
        <p className="mb-8 text-gray-500">
          Let us know what equipment is broken so we can fix it quickly.
        </p>

        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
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
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none ring-red-200 transition focus:ring-2"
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
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none ring-red-200 transition focus:ring-2"
              placeholder="e.g., Cardio Area"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold" htmlFor="issue">
              Issue Description
            </label>
            <textarea
              id="issue"
              name="issue"
              required
              rows={4}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none ring-red-200 transition focus:ring-2"
              placeholder="Describe what is broken..."
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Submit Report
            </button>
            <Link
              to="/rec-updates"
              className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Back to Updates
            </Link>
          </div>
        </form>

        {isSubmitted && (
          <p className="mt-6 rounded-lg bg-green-50 px-4 py-3 text-green-700">
            Thanks. Your report has been submitted.
          </p>
        )}
      </div>
    </main>
  );
}

export default ReportMachine;
