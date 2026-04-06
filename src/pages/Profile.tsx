/**
 * ProfilePage Component
 * ---------------------
 * Displays the user's profile, including their personal records (PRs)
 * and profile image.
 *
 * Responsibilities:
 * - Fetch and display the user's profile image
 * - Allow the user to upload a new profile image
 * - Display a logout button (no functionality yet)
 * - Render the PRSection for tracking personal records
 *
 * Note:
 * - Currently uses a hardcoded userId (temporary until auth is added)
 */

import { useEffect, useState } from "react";
import PRSection from "../components/PRSection";
import {
  getProfileImage,
  uploadProfileImage,
} from "../services/profileImageService";

export default function ProfilePage() {
  /**
   * Static list of exercises available for PR tracking.
   */
  const exercises = ["Bench Press", "Squat", "Deadlift", "Overhead Press"];

  /**
   * Temporary hardcoded user identifier.
   */
  const userId = 1;

  /**
   * State: profileImage
   * -------------------
   * Stores the current profile image path retrieved from the backend.
   */
  const [profileImage, setProfileImage] = useState<string | null>(null);

  /**
   * Effect: Load Profile Image
   * -------------------------
   * Fetches the user's profile image when the component mounts.
   */
  useEffect(() => {
    async function loadProfileImage() {
      try {
        const data = await getProfileImage(userId);
        setProfileImage(data.profileImage);
      } catch (error) {
        console.error("Error loading profile image:", error);
      }
    }

    loadProfileImage();
  }, [userId]);

  /**
   * handleImageUpload
   * -----------------
   * Uploads a new profile image and updates the displayed image.
   *
   * Parameters:
   * - event: React.ChangeEvent<HTMLInputElement>
   *   Contains the selected file from the file input
   *
   * Returns:
   * - void
   *
   * Exceptions:
   * - Displays an alert if the upload fails
   */
  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const updatedUser = await uploadProfileImage(userId, file);
      setProfileImage(updatedUser.profileImage);
    } catch (error) {
      console.error("Error uploading profile image:", error);
      alert("Failed to upload profile image.");
    }
  };

  return (
    <main className="app-shell">
      <div className="app-container uncw-card relative p-8 pt-28">
        {/* Logout button (top-left corner) */}
        <div className="absolute left-4 top-4">
          <button className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600">
            Logout
          </button>
        </div>

        {/* Profile image upload (top-right corner) */}
        <div className="absolute right-4 top-4">
          <label className="block cursor-pointer">
            {/* Hidden file input triggered by clicking the image */}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Displays current profile image or placeholder */}
            <img
              src={
                profileImage
                  ? `http://localhost:3000${profileImage}`
                  : "https://via.placeholder.com/150"
              }
              alt="Profile"
              className="h-36 w-36 rounded-lg border border-[#B9DDE0] object-cover transition hover:opacity-80"
            />
          </label>
        </div>

        {/* Page title and description */}
        <h2 className="app-title">Profile</h2>
        <p className="app-subtitle">
          Track your personal records and progress.
        </p>

        <div className="mt-6">
          {/* PR tracking section for the user */}
          <PRSection exercises={exercises} userId={userId} />
        </div>
      </div>
    </main>
  );
}
