import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

type FriendRow = {
  user1: string;
  user2: string;
  requested: boolean;
  approved: boolean;
  remove: boolean;
};

const FRIEND_ROWS: FriendRow[] = [
  {
    user1: "alex-johnson",
    user2: "sam-williams",
    requested: true,
    approved: true,
    remove: false,
  },
  {
    user1: "jordan-lee",
    user2: "sam-williams",
    requested: true,
    approved: false,
    remove: false,
  },
  {
    user1: "alex-johnson",
    user2: "morgan-kim",
    requested: true,
    approved: false,
    remove: true,
  },
];

/**
 * Friends list page.
 * Shows placeholder friend relationships until backend friends APIs are wired.
 */
export default function ProfileFriendsPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Guard this page for logged-in users only.
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) navigate("/login");
  }, [navigate]);

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Friends List</h2>
        <p className="app-subtitle">Your current friend relationships.</p>

        {/* Temporary sample rows; replace with API data when friends backend is ready. */}
        <div className="mt-6 space-y-3">
          {FRIEND_ROWS.map((friend) => (
            <div
              key={`${friend.user1}-${friend.user2}`}
              className="rounded-xl border border-[#B9DDE0] bg-white px-4 py-3"
            >
              <p className="font-medium text-[#003057]">
                {friend.user1} &amp; {friend.user2}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Status:{" "}
                {friend.remove
                  ? "Removed"
                  : friend.approved
                    ? "Friends"
                    : friend.requested
                      ? "Pending request"
                      : "Not connected"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
