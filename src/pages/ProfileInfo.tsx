import { useCallback, useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import type { Area } from "react-easy-crop";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/useTheme";

/** Draws the cropped region from an image URL onto a canvas and returns a Blob. */
async function getCroppedBlob(imageSrc: string, cropArea: Area): Promise<Blob> {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.addEventListener("load", () => resolve(img));
    img.addEventListener("error", reject);
    img.src = imageSrc;
  });

  const canvas = document.createElement("canvas");
  canvas.width = cropArea.width;
  canvas.height = cropArea.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  ctx.drawImage(
    image,
    cropArea.x,
    cropArea.y,
    cropArea.width,
    cropArea.height,
    0,
    0,
    cropArea.width,
    cropArea.height,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Canvas toBlob failed"));
    }, "image/jpeg");
  });
}

export default function ProfileInfoPage() {
  const navigate = useNavigate();
  const { mode, toggleMode } = useTheme();
  const [firstName, setFirstName] = useState(
    localStorage.getItem("firstName") ?? "",
  );
  const [lastName, setLastName] = useState(
    localStorage.getItem("lastName") ?? "",
  );

  // Raw object URL of the selected file shown in the cropper.
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  // Pixel crop area reported by react-easy-crop on drag/zoom.
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const [uploadMessage, setUploadMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) navigate("/login");
  }, [navigate]);

  // Revoke the object URL when the component unmounts to free memory.
  useEffect(() => {
    return () => {
      if (imageSrc) URL.revokeObjectURL(imageSrc);
    };
  }, [imageSrc]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (imageSrc) URL.revokeObjectURL(imageSrc);
    setImageSrc(URL.createObjectURL(file));
    setUploadMessage("");
  };

  const onCropComplete = useCallback((_: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    localStorage.setItem("firstName", firstName.trim());
    localStorage.setItem("lastName", lastName.trim());
    navigate("/profile/settings");
  };

  const handleUpload = async () => {
    const rawUserId = localStorage.getItem("userId");
    const userId = rawUserId ? Number.parseInt(rawUserId, 10) : Number.NaN;

    if (!Number.isFinite(userId)) {
      setUploadMessage("Please log in again.");
      return;
    }

    if (!imageSrc || !croppedAreaPixels) {
      setUploadMessage("Please choose and crop an image first.");
      return;
    }

    setUploading(true);
    try {
      const blob = await getCroppedBlob(imageSrc, croppedAreaPixels);
      const formData = new FormData();
      formData.append("profileImage", blob, "profile.jpg");

      const response = await fetch(`/api/users/${userId}/profile-image`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        setUploadMessage("Failed to upload image.");
        return;
      }

      const data = await response.json();
      if (data.profileImage) {
        localStorage.setItem("profileImage", data.profileImage);
      }

      navigate("/profile/settings");
    } catch {
      setUploadMessage("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="app-shell">
      <div className="app-container uncw-card p-8">
        <h2 className="app-title">Edit Profile</h2>
        <p className="app-subtitle">Update your first and last name.</p>

        <form onSubmit={handleSave} className="mt-6 max-w-xl space-y-4">
          <div className="mb-2 flex items-center justify-between rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-4 py-3">
            <p className="text-sm font-semibold text-[var(--uncw-text)]">
              Theme preference
            </p>
            <button
              type="button"
              onClick={toggleMode}
              role="switch"
              aria-checked={mode === "dark"}
              className={`theme-switch ${mode === "dark" ? "theme-switch-on" : "theme-switch-off"}`}
              title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
              aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
            >
              <span className="theme-switch-track">
                <span className="theme-switch-thumb" />
              </span>
              <span className="theme-switch-label">
                {mode === "dark" ? "Dark" : "Light"}
              </span>
            </button>
          </div>

          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-[var(--uncw-text)]"
            >
              First name
            </label>
            <input
              id="firstName"
              type="text"
              className="uncw-input"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              autoComplete="given-name"
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-[var(--uncw-text)]"
            >
              Last name
            </label>
            <input
              id="lastName"
              type="text"
              className="uncw-input"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              autoComplete="family-name"
            />
          </div>

          {/* Profile picture section */}
          <div>
            <label
              htmlFor="profileImage"
              className="block text-sm font-medium text-[var(--uncw-text)]"
            >
              Change profile picture
            </label>
            <input
              id="profileImage"
              type="file"
              accept="image/*"
              className="mt-1 block w-full text-sm text-slate-600"
              onChange={handleFileChange}
            />
          </div>

          {/* Crop UI — shown only after a file is selected */}
          {imageSrc && (
            <div className="space-y-3">
              {/* Fixed-height container required by react-easy-crop */}
              <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[var(--uncw-border)]">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={1}
                  cropShape="round"
                  showGrid={false}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={onCropComplete}
                />
              </div>
              <div className="flex items-center gap-3">
                <label className="text-xs text-[var(--uncw-text)]">Zoom</label>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="flex-1"
                />
              </div>
              <button
                type="button"
                className="uncw-btn-primary w-full"
                onClick={handleUpload}
                disabled={uploading}
              >
                {uploading ? "Uploading…" : "Upload cropped picture"}
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="uncw-btn-primary">
              Save changes
            </button>
          </div>

          {uploadMessage && (
            <p className="rounded-lg border border-[#B9DDE0] bg-[#F4F9FB] px-3 py-2 text-sm text-[#0A4A6B]">
              {uploadMessage}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
