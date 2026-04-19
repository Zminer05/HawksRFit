import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * FriendUser - represents a friend returned from the backend.
 */
type FriendUser = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string | null;
};

/**
 * Builds a usable image URL for profile images coming from the backend.
 * - If already a full URL, use it
 * - Otherwise prepend backend base URL
 */
const buildProfileImageUrl = (profileImage: string | null) => {
  if (!profileImage) return null;
  if (
    profileImage.startsWith("http://") ||
    profileImage.startsWith("https://")
  ) {
    return profileImage;
  }
  return `http://localhost:3000${profileImage}`;
};

/**
 * Friends list page.
 * Allows users to add friends and view their friend list.
 */
export default function ProfileFriendsPage() {
  const navigate = useNavigate();

  // Check login state from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  // Parse userId safely from localStorage
  const rawUserId = localStorage.getItem("userId");
  const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;

  // Input field state
  const [usernamePrefix, setUsernamePrefix] = useState("");

  // Friends list state
  const [friends, setFriends] = useState<FriendUser[]>([]);

  // Status / error message
  const [message, setMessage] = useState("");

  /**
   * Fetches friends for the current user from the backend.
   */
  const loadFriends = async (currentUserId: number) => {
    const response = await fetch(
      `http://localhost:3000/api/friends?userId=${currentUserId}`,
    );

    if (!response.ok) {
      throw new Error("Unable to load friends.");
    }

    const rows = (await response.json()) as FriendUser[];
    setFriends(rows);
  };

  /**
   * Runs on page load.
   * - Redirects if not logged in
   * - Loads friends from backend
   */
  useEffect(() => {
    if (!isLoggedIn || !Number.isFinite(userId)) {
      navigate("/login");
      return;
    }

    // FIX: wrap async call in function to avoid ESLint error
    async function fetchData() {
      try {
        await loadFriends(userId);
      } catch {
        setMessage("Unable to load friends right now.");
      }
    }

    fetchData();
  }, [isLoggedIn, navigate, userId]);

  /**
   * Adds a friend using username prefix.
   */
  const handleAddFriend = async () => {
    if (!Number.isFinite(userId)) {
      setMessage("Please log in again.");
      return;
    }

    if (!usernamePrefix.trim()) {
      setMessage("Enter a UNCW username prefix (example: ldr8238).");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/friends", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          friendUsername: usernamePrefix.trim().toLowerCase(),
        }),
      });

      const result = (await response.json()) as
        | { error: string }
        | { friendship: unknown };

      if (!response.ok) {
        setMessage("error" in result ? result.error : "Unable to add friend.");
        return;
      }

      setMessage("Friend added.");
      setUsernamePrefix("");

      // Reload friends after adding
      await loadFriends(userId);
    } catch {
      setMessage("Unable to add friend right now.");
    }
  };

  /**
   * Manually refreshes the friends list.
   */
  const handleRefreshFriends = async () => {
    if (!Number.isFinite(userId)) {
      setMessage("Please log in again.");
      return;
    }

    try {
      await loadFriends(userId);
      setMessage("");
    } catch {
      setMessage("Unable to load friends right now.");
    }
  };

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Friends List</h2>
        <p className="app-subtitle">Add friends by UNCW username prefix.</p>

        {/* Input + buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={usernamePrefix}
            onChange={(event) => setUsernamePrefix(event.target.value)}
            placeholder="example: ldr8238"
            className="uncw-input max-w-xs"
          />

          <button
            type="button"
            onClick={handleAddFriend}
            className="uncw-btn-primary"
          >
            Add friend
          </button>

          <button
            type="button"
            onClick={handleRefreshFriends}
            className="rounded-md border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-4 py-2 text-sm font-semibold text-[var(--uncw-text)]"
          >
            Refresh list
          </button>
        </div>

        {message && (
          <p className="mt-3 text-sm text-[var(--uncw-text-muted)]">
            {message}
          </p>
        )}

        {/* Friends list */}
        <div className="mt-6 space-y-3">
          {friends.length === 0 && (
            <p className="text-sm text-[var(--uncw-text-muted)]">
              No friends added yet.
            </p>
          )}
          {friends.map((friend) => {
            const friendImage = buildProfileImageUrl(friend.profileImage);

            return (
              <div
                key={friend.id}
                className="rounded-xl border border-[var(--uncw-card-border)] bg-[var(--uncw-card-bg)] px-4 py-3"
              >
                <div className="flex items-center gap-4">
                  {/* Profile image */}
                  {friendImage ? (
                    <img
                      src={friendImage}
                      alt={`${friend.firstName} ${friend.lastName}`}
                      className="h-14 w-14 rounded-full object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--uncw-surface-soft)] text-xs text-[var(--uncw-text-muted)]">
                      No Photo
                    </div>
                  )}

                  {/* Friend info */}
                  <div>
                    <p className="font-medium text-[var(--uncw-text)]">
                      {friend.firstName} {friend.lastName}
                    </p>
                    <p className="text-sm text-[var(--uncw-text-muted)]">
                      {friend.email}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
