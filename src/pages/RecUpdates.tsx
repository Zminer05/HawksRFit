import { useEffect, useMemo, useState } from "react";
import { fetchRecEvents } from "../services/rec-events.service";
import type { RecEvent, RecEventsResponse } from "../models/rec-events.model";

/**
 * Rec updates page.
 * Displays weekly recreation events with per-day grouping and
 * expandable day sections for dense schedules.
 *
 * @returns Weekly rec-events page JSX.
 */
function RecUpdates() {
  const MAX_EVENTS_PER_DAY = 3;
  const [weekOffset, setWeekOffset] = useState(0);
  const [data, setData] = useState<RecEventsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let isActive = true;

    const loadEvents = async () => {
      setLoading(true);
      setError("");
      try {
        const nextData = await fetchRecEvents(weekOffset);
        if (!isActive) return;
        setData(nextData);
      } catch (loadError) {
        if (!isActive) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load recreation events right now.",
        );
      } finally {
        if (isActive) setLoading(false);
      }
    };

    loadEvents();
    return () => {
      isActive = false;
    };
  }, [weekOffset]);

  const weekLabel = useMemo(() => {
    if (!data) return "This Week";
    const start = new Date(data.weekStart);
    const end = new Date(data.weekEnd);
    const endDisplay = new Date(end);
    endDisplay.setDate(endDisplay.getDate() - 1);
    return `${start.toLocaleDateString()} - ${endDisplay.toLocaleDateString()}`;
  }, [data]);

  const weekDays = useMemo(() => {
    if (!data) return [];

    const firstDay = new Date(data.weekStart);
    firstDay.setHours(0, 0, 0, 0);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(firstDay);
      date.setDate(firstDay.getDate() + index);
      return date;
    });
  }, [data]);

  const eventsByDay = useMemo(() => {
    if (!data) return new Map<string, RecEvent[]>();

    const grouped = new Map<string, RecEvent[]>();
    data.events.forEach((event) => {
      const eventDate = new Date(event.start);
      const key = new Date(
        eventDate.getFullYear(),
        eventDate.getMonth(),
        eventDate.getDate(),
      ).toDateString();
      const current = grouped.get(key) ?? [];
      current.push(event);
      grouped.set(key, current);
    });

    grouped.forEach((events) =>
      events.sort(
        (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
      ),
    );

    return grouped;
  }, [data]);

  useEffect(() => {
    setExpandedDays({});
  }, [weekOffset, data?.weekStart]);

  /**
   * Formats event start/end timestamps into compact user-facing text.
   *
   * @param startIso - ISO timestamp for event start.
   * @param endIso - Optional ISO timestamp for event end.
   * @returns Human-readable date/time label for cards.
   */
  const formatEventDate = (startIso: string, endIso: string | null) => {
    const start = new Date(startIso);
    const end = endIso ? new Date(endIso) : null;
    const startDay = start.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    const startTime = start.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });

    if (!end) return `${startDay} at ${startTime}`;

    const endTime = end.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    return `${startDay}, ${startTime} - ${endTime}`;
  };

  return (
    <main className="app-shell">
      <div className="app-container">
        <div className="mb-10">
          <div className="uncw-card w-full p-6">
            <h1 className="app-title">Updates & Notices</h1>
            <p className="app-subtitle">
              Weekly recreation events pulled from public UNCW Campus Recreation
              pages.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="uncw-btn-primary"
                onClick={() => setWeekOffset((prev) => prev - 1)}
                disabled={loading}
              >
                Previous week
              </button>
              <button
                type="button"
                className="uncw-btn-primary"
                onClick={() => setWeekOffset(0)}
                disabled={loading || weekOffset === 0}
              >
                This week
              </button>
              <button
                type="button"
                className="uncw-btn-primary"
                onClick={() => setWeekOffset((prev) => prev + 1)}
                disabled={loading}
              >
                Next week
              </button>
              <span className="text-sm font-medium text-[var(--uncw-text-muted)]">
                {weekLabel}
              </span>
            </div>
          </div>
        </div>

        <section className="uncw-card p-6">
          {loading && (
            <p className="text-sm text-[var(--uncw-text-muted)]">
              Loading weekly events...
            </p>
          )}

          {!loading && error && <p className="text-sm text-red-400">{error}</p>}

          {!loading && !error && data && (
            <div className="space-y-4">
              {data.stale && (
                <p className="text-sm text-amber-300">
                  Source is temporarily unavailable. Showing cached events.
                </p>
              )}

              {data.events.length === 0 && (
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  No published recreation events were found for this week, but
                  the full week view is shown below.
                </p>
              )}

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {weekDays.map((day) => {
                  const key = day.toDateString();
                  const dayEvents = eventsByDay.get(key) ?? [];
                  const isExpanded = expandedDays[key] ?? false;
                  const visibleEvents = isExpanded
                    ? dayEvents
                    : dayEvents.slice(0, MAX_EVENTS_PER_DAY);
                  const hiddenCount = Math.max(
                    dayEvents.length - MAX_EVENTS_PER_DAY,
                    0,
                  );
                  return (
                    <article
                      key={key}
                      className="rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] p-4"
                    >
                      <h2 className="text-base font-semibold text-[var(--uncw-text)]">
                        {day.toLocaleDateString(undefined, {
                          weekday: "long",
                          month: "short",
                          day: "numeric",
                        })}
                      </h2>

                      {dayEvents.length === 0 ? (
                        <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                          No listed events.
                        </p>
                      ) : (
                        <div className="mt-3 space-y-3">
                          {visibleEvents.map((event) => (
                            <div
                              key={event.id}
                              className="rounded-lg border border-[var(--uncw-border)] bg-[var(--uncw-card-bg)] p-3"
                            >
                              <p className="font-semibold text-[var(--uncw-text)]">
                                {event.title}
                              </p>
                              <p className="mt-1 text-xs text-[var(--uncw-text-muted)]">
                                {formatEventDate(event.start, event.end)}
                              </p>
                              <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                                {event.description}
                              </p>
                            </div>
                          ))}

                          {hiddenCount > 0 && !isExpanded && (
                            <button
                              type="button"
                              className="uncw-link text-sm"
                              onClick={() =>
                                setExpandedDays((prev) => ({
                                  ...prev,
                                  [key]: true,
                                }))
                              }
                            >
                              Show {hiddenCount} more
                            </button>
                          )}

                          {dayEvents.length > MAX_EVENTS_PER_DAY &&
                            isExpanded && (
                              <button
                                type="button"
                                className="uncw-link text-sm"
                                onClick={() =>
                                  setExpandedDays((prev) => ({
                                    ...prev,
                                    [key]: false,
                                  }))
                                }
                              >
                                Show less
                              </button>
                            )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <div className="mt-3 text-xs text-[var(--uncw-text-muted)]">
                <span>
                  Source:{" "}
                  <a
                    className="uncw-link"
                    href={data.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    UNCW Campus Recreation
                  </a>
                </span>
                {data.fetchedAt && (
                  <span className="ml-3">
                    Updated: {new Date(data.fetchedAt).toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default RecUpdates;
