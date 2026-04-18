import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type FriendUser = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string | null;
};

/**
 * Friends list page.
 * Lets users add friends by UNCW username prefix and view current friends.
 */
export default function ProfileFriendsPage() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const rawUserId = localStorage.getItem("userId");
  const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;
  const [usernamePrefix, setUsernamePrefix] = useState("");
  const [friends, setFriends] = useState<FriendUser[]>([]);
  const [message, setMessage] = useState("");

  const loadFriends = async (userId: number) => {
    const response = await fetch(
      `http://localhost:3000/api/friends?userId=${userId}`,
    );
    if (!response.ok) {
      throw new Error("Unable to load friends.");
    }
    const rows = (await response.json()) as FriendUser[];
    setFriends(rows);
  };

  useEffect(() => {
    if (!isLoggedIn || !Number.isFinite(userId)) {
      navigate("/login");
    }
  }, [isLoggedIn, navigate, userId]);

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
        headers: { "Content-Type": "application/json" },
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
      await loadFriends(userId);
    } catch {
      setMessage("Unable to add friend right now.");
    }
  };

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
            className="rounded-md border border-[#003057] px-4 py-2 text-sm font-semibold text-[#003057]"
          >
            Refresh list
          </button>
        </div>

        {message && <p className="mt-3 text-sm text-[#0A4A6B]">{message}</p>}

        <div className="mt-6 space-y-3">
          {friends.length === 0 && (
            <p className="text-sm text-slate-600">No friends added yet.</p>
          )}
          {friends.map((friend) => {
            const friendImage = friend.profileImage
              ? `http://localhost:3000${friend.profileImage}`
              : null;

            return (
              <div
                key={friend.id}
                className="flex items-center gap-4 rounded-xl border border-[#B9DDE0] bg-white px-4 py-3"
              >
                {friendImage ? (
                  <img
                    src={friendImage}
                    alt={`${friend.firstName} ${friend.lastName}`}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 text-xs text-gray-500">
                    No photo
                  </div>
                )}

                <div>
                  <p className="font-medium text-[#003057]">
                    {friend.firstName} {friend.lastName}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{friend.email}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}