/**
 * Profile Image Service
 * ---------------------
 * Provides functionality for uploading and retrieving user profile images
 * from the backend API.
 *
 * Responsibilities:
 * - Upload a profile image for a specific user
 * - Fetch the stored profile image for a user
 */

/**
 * uploadProfileImage
 * ------------------
 * Uploads a profile image file to the backend for a given user.
 *
 * Parameters:
 * - userId: number
 *   Identifier of the user uploading the image
 * - file: File
 *   The image file selected by the user
 *
 * Returns:
 * - Promise<any>
 *   The updated user data (typically includes the image path)
 *
 * Exceptions:
 * - Throws an error if the upload request fails
 */
export async function uploadProfileImage(userId: number, file: File) {
  const formData = new FormData();
  formData.append("profileImage", file);

  const response = await fetch(`/api/users/${userId}/profile-image`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload profile image");
  }

  return response.json();
}

/**
 * getProfileImage
 * ---------------
 * Retrieves the profile image for a specific user from the backend.
 *
 * Parameters:
 * - userId: number
 *   Identifier of the user whose profile image is requested
 *
 * Returns:
 * - Promise<any>
 *   Object containing the profile image path
 *
 * Exceptions:
 * - Throws an error if the fetch request fails
 */
export async function getProfileImage(userId: number) {
  const response = await fetch(`/api/users/${userId}/profile-image`);

  if (!response.ok) {
    throw new Error("Failed to fetch profile image");
  }

  return response.json();
}
