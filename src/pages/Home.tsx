import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroSlideshow from "../components/HeroSlideshow.tsx";
import HomeLiveRecPreview from "../pages/LiveRecPreview.tsx";
import { getFacilityCounts } from "../services/facility.service.ts";
import {
  fetchLeaderboard,
  type LeaderboardCategory,
} from "../services/leaderboard.service.ts";
import { fetchRecEvents } from "../services/rec-events.service.ts";
import type { Facility } from "../models/facility.model.ts";
import type { LeaderboardEntry } from "../models/leaderboard.model.ts";
import type { RecEvent } from "../models/rec-events.model.ts";

/**
 * Home page dashboard showing feature previews in a 2x2 layout.
 * @returns {JSX.Element} Main home dashboard.
 */
function Home() {
  // #region agent log
  fetch("http://127.0.0.1:7823/ingest/a23f50f7-6b3d-43eb-bfb8-c9d6e78ab7e9", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "027362",
    },
    body: JSON.stringify({
      sessionId: "027362",
      runId: "pre-fix",
      hypothesisId: "H1",
      location: "src/pages/Home.tsx:Home",
      message: "Home component render",
      data: { pathname: window.location.pathname },
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  // #endregion
  /**
   * Stores facility data for preview section.
   */
  const [facilities, setFacilities] = useState<Facility[]>([]);

  /**
   * Tracks loading state for facility data.
   */
  const [loadingFacilities, setLoadingFacilities] = useState(true);

  /**
   * Stores leaderboard entries for preview.
   */
  const [rankedEntries, setRankedEntries] = useState<LeaderboardEntry[]>([]);

  /**
   * Stores selected leaderboard category.
   */
  const [leaderboardCategory, setLeaderboardCategory] =
    useState<LeaderboardCategory>("streak");

  /**
   * Stores leaderboard error message if fetch fails.
   */
  const [leaderboardError, setLeaderboardError] = useState("");

  const [recEvents, setRecEvents] = useState<RecEvent[]>([]);
  const [updatesError, setUpdatesError] = useState("");

  /**
   * Loads facility and rec update data once when the page opens.
   */
  useEffect(() => {
    const loadHomeData = async () => {
      // #region agent log
      fetch("http://127.0.0.1:7823/ingest/a23f50f7-6b3d-43eb-bfb8-c9d6e78ab7e9", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Debug-Session-Id": "027362",
        },
        body: JSON.stringify({
          sessionId: "027362",
          runId: "pre-fix",
          hypothesisId: "H1",
          location: "src/pages/Home.tsx:loadHomeData",
          message: "Begin home data load",
          data: { isLoggedIn: localStorage.getItem("isLoggedIn") === "true" },
          timestamp: Date.now(),
        }),
      }).catch(() => {});
      // #endregion
      try {
        const facilityData = await getFacilityCounts();
        // #region agent log
        fetch("http://127.0.0.1:7823/ingest/a23f50f7-6b3d-43eb-bfb8-c9d6e78ab7e9", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "027362",
          },
          body: JSON.stringify({
            sessionId: "027362",
            runId: "pre-fix",
            hypothesisId: "H2",
            location: "src/pages/Home.tsx:getFacilityCounts",
            message: "Facility data loaded",
            data: {
              isArray: Array.isArray(facilityData),
              count: Array.isArray(facilityData) ? facilityData.length : -1,
              firstKeys:
                Array.isArray(facilityData) && facilityData.length > 0
                  ? Object.keys(facilityData[0] ?? {})
                  : [],
            },
            timestamp: Date.now(),
          }),
        }).catch(() => {});
        // #endregion
        setFacilities(facilityData);
      } catch (error) {
        // #region agent log
        fetch("http://127.0.0.1:7823/ingest/a23f50f7-6b3d-43eb-bfb8-c9d6e78ab7e9", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "027362",
          },
          body: JSON.stringify({
            sessionId: "027362",
            runId: "pre-fix",
            hypothesisId: "H2",
            location: "src/pages/Home.tsx:getFacilityCounts:catch",
            message: "Facility load failed",
            data: {
              error:
                error instanceof Error ? error.message : "unknown facility error",
            },
            timestamp: Date.now(),
          }),
        }).catch(() => {});
        // #endregion
        console.error("Error loading facility preview:", error);
      } finally {
        setLoadingFacilities(false);
      }

      try {
        const recEventData = await fetchRecEvents(0);
        // #region agent log
        fetch("http://127.0.0.1:7823/ingest/a23f50f7-6b3d-43eb-bfb8-c9d6e78ab7e9", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "027362",
          },
          body: JSON.stringify({
            sessionId: "027362",
            runId: "pre-fix",
            hypothesisId: "H3",
            location: "src/pages/Home.tsx:fetchRecEvents",
            message: "Rec events loaded",
            data: { count: recEventData.events.length },
            timestamp: Date.now(),
          }),
        }).catch(() => {});
        // #endregion
        setRecEvents(recEventData.events);
      } catch {
        setUpdatesError("Unable to load weekly rec updates.");
      }
    };

    loadHomeData();
  }, []);

  /**
   * Loads leaderboard data whenever the selected category changes.
   */
  useEffect(() => {
    const loadLeaderboardPreview = async () => {
      const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
      const rawUserId = localStorage.getItem("userId");
      const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;

      if (!isLoggedIn || !Number.isFinite(userId)) {
        return;
      }

      try {
        setLeaderboardError("");
        const rows = await fetchLeaderboard(userId, leaderboardCategory);
        setRankedEntries(rows);
      } catch {
        setLeaderboardError("Unable to load leaderboard preview.");
      }
    };

    loadLeaderboardPreview();
  }, [leaderboardCategory]);

  /**
   * Returns the display label for the selected leaderboard category.
   */
  const getLeaderboardCategoryLabel = () => {
    switch (leaderboardCategory) {
      case "benchPress":
        return "Bench Press";
      case "squat":
        return "Squat";
      case "deadlift":
        return "Deadlift";
      case "overheadPress":
        return "Overhead Press";
      case "totalWorkouts":
        return "Total Workouts";
      default:
        return "Streak";
    }
  };

  /**
   * Selects top 3 leaderboard entries for preview.
   */
  const topThree = rankedEntries.slice(0, 3);
  const upcomingUpdates = recEvents.slice(0, 3);

  return (
    <main className="app-shell">
      <div className="app-container">
        <HeroSlideshow />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {!loadingFacilities && <HomeLiveRecPreview facilities={facilities} />}

          <section className="uncw-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[var(--uncw-text)]">
                  Leaderboards
                </h2>
                <p className="mt-1 text-sm text-[var(--uncw-text-muted)]">
                  Top users ranked by{" "}
                  {getLeaderboardCategoryLabel().toLowerCase()}.
                </p>
              </div>

              <Link to="/leaderboards" className="uncw-btn-primary">
                View More
              </Link>
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-sm font-medium text-[var(--uncw-text)]">
                Category
              </label>

              <select
                value={leaderboardCategory}
                onChange={(event) =>
                  setLeaderboardCategory(
                    event.target.value as LeaderboardCategory,
                  )
                }
                className="w-full rounded-lg border border-[var(--uncw-border)] bg-[var(--uncw-card-bg)] px-3 py-2 text-sm text-[var(--uncw-text)]"
              >
                <option value="benchPress">Bench Press</option>
                <option value="squat">Squat</option>
                <option value="deadlift">Deadlift</option>
                <option value="overheadPress">Overhead Press</option>
                <option value="streak">Streak</option>
                <option value="totalWorkouts">Total Workouts</option>
              </select>
            </div>

            <div className="mt-6 space-y-3">
              {leaderboardError && (
                <p className="text-red-600">{leaderboardError}</p>
              )}

              {!leaderboardError && topThree.length === 0 && (
                <p className="text-[var(--uncw-text-muted)]">
                  No leaderboard data yet.
                </p>
              )}

              {topThree.map((entry) => (
                <div
                  key={entry.userId}
                  className="flex items-center justify-between rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-4 py-3 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--uncw-navy)] text-sm font-bold text-white">
                      #{entry.position}
                    </div>

                    <div>
                      <p className="font-medium text-[var(--uncw-text)]">
                        {entry.name}
                      </p>
                      <p className="text-xs text-[var(--uncw-text-muted)]">
                        {entry.email}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-[var(--uncw-text)]">
                      {getLeaderboardCategoryLabel()}: {entry.score ?? 0}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="uncw-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[var(--uncw-text)]">
                  Workout Split
                </h2>
                <p className="mt-1 text-sm text-[var(--uncw-text-muted)]">
                  Plan and organize your weekly routine.
                </p>
              </div>

              <Link to="/workout-split" className="uncw-btn-primary">
                View More
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4 text-center">
                <p className="text-sm font-semibold text-[var(--uncw-teal)]">
                  Day 1
                </p>
                <p className="mt-1 text-lg font-bold text-[var(--uncw-text)]">
                  Push
                </p>
              </div>

              <div className="rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4 text-center">
                <p className="text-sm font-semibold text-[var(--uncw-teal)]">
                  Day 2
                </p>
                <p className="mt-1 text-lg font-bold text-[var(--uncw-text)]">
                  Pull
                </p>
              </div>

              <div className="rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4 text-center">
                <p className="text-sm font-semibold text-[var(--uncw-teal)]">
                  Day 3
                </p>
                <p className="mt-1 text-lg font-bold text-[var(--uncw-text)]">
                  Legs
                </p>
              </div>

              <div className="rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4 text-center">
                <p className="text-sm font-semibold text-[var(--uncw-teal)]">
                  Day 4
                </p>
                <p className="mt-1 text-lg font-bold text-[var(--uncw-text)]">
                  Core
                </p>
              </div>
            </div>
          </section>

          <section className="uncw-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[var(--uncw-text)]">
                  Rec Updates
                </h2>
                <p className="mt-1 text-sm text-[var(--uncw-text-muted)]">
                  Quick look at important updates and announcements.
                </p>
              </div>

              <Link to="/rec-updates" className="uncw-btn-primary">
                View More
              </Link>
            </div>

            <div className="mt-6 space-y-3">
              {updatesError && (
                <p className="text-sm text-red-400">{updatesError}</p>
              )}

              {!updatesError && upcomingUpdates.length === 0 && (
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  No weekly events posted yet.
                </p>
              )}

              {upcomingUpdates.map((event) => (
                <div
                  key={event.id}
                  className="rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4 shadow-sm"
                >
                  <p className="text-sm font-semibold text-[var(--uncw-text)]">
                    {event.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--uncw-text-muted)]">
                    {new Date(event.start).toLocaleDateString(undefined, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    at{" "}
                    {new Date(event.start).toLocaleTimeString(undefined, {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Home;
