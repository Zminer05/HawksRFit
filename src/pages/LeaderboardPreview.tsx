import { Link } from "react-router-dom";

/**
 * Represents a single leaderboard entry.
 */
interface LeaderboardEntry {
  id: number;
  name: string;
  points: number;
}

/**
 * Props for the HomeLeaderboardPreview component.
 */
interface HomeLeaderboardPreviewProps {
  leaders: LeaderboardEntry[];
}

/**
 * Displays the top 3 leaderboard users.
 * @param {HomeLeaderboardPreviewProps} props Component props
 * @returns {JSX.Element} Rendered component
 */
export default function HomeLeaderboardPreview({
  leaders,
}: HomeLeaderboardPreviewProps) {
  /**
   * Selects the top three users from the leaderboard.
   * @type {LeaderboardEntry[]}
   */
  const topThree = leaders.slice(0, 3);

  return (
    <section className="uncw-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[var(--uncw-text)]">
            Leaderboards
          </h2>
          <p className="mt-1 text-sm text-[var(--uncw-text-muted)]">
            See the top performers in the community.
          </p>
        </div>

        <Link to="/leaderboards" className="uncw-btn-primary">
          View More
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {/**
         * Iterates through top three users and displays their rank, name. and points.
         */}
        {topThree.map((person, index) => (
          <div
            key={person.id}
            className="flex items-center justify-between rounded-2xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-4 py-3 shadow-sm"
          >
            <div className="flex items-center gap-4">
              {/**
               * Displays ranking number inside a circular badge.
               */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--uncw-navy)] text-sm font-bold text-white">
                #{index + 1}
              </div>
              <div>
                {/**
                 * Displays users name and total points.
                 */}
                <p className="font-semibold text-[var(--uncw-text)]">
                  {person.name}
                </p>
                <p className="text-sm text-[var(--uncw-text-muted)]">
                  {person.points} points
                </p>
              </div>
            </div>

            {/**
             * Badgeindicating leaderboard position.
             */}
            <span className="rounded-full bg-[var(--uncw-yellow)] px-3 py-1 text-xs font-semibold text-[var(--uncw-navy)]">
              Top {index + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
