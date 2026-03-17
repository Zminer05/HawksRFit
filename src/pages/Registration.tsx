import { useState } from "react";
import { Link } from "react-router-dom";
import type { ChangeEvent, FormEvent } from "react";

function Registration() {
  const oauthBaseUrl =
    (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

  const startOAuth = (provider: "google" | "microsoft") => {
    const path = provider === "google" ? "/auth/google" : "/auth/microsoft";
    const target = oauthBaseUrl ? `${oauthBaseUrl}${path}` : path;
    window.location.assign(target);
  };

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  const flashPasswords = (durationMs = 900) => {
    setShowPasswords(true);
    window.setTimeout(() => setShowPasswords(false), durationMs);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const newErrors: string[] = [];
    setSuccessMessage("");

    // Email validation: required and must be UNCW email
    if (!formData.email.trim()) {
      newErrors.push("Email is required.");
    } else if (!formData.email.toLowerCase().endsWith("@uncw.edu")) {
      newErrors.push("Email must be a UNCW address ending with @uncw.edu.");
    }

    // Password validation: required, length, special character
    if (!formData.password.trim()) {
      newErrors.push("Password is required.");
    } else {
      if (formData.password.length < 12) {
        newErrors.push("Password must be at least 12 characters long.");
      }
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
        newErrors.push("Password must contain at least one special character.");
      }
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.push("Please confirm your password.");
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.push("Passwords do not match.");
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);
    setSuccessMessage(
      "Registration information looks valid! (Ready to send to backend.)",
    );

    console.log("Registration Data:", formData);
  };

  return (
    <main className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-50 via-white to-white"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200/70 bg-white/80 p-6 shadow-sm backdrop-blur"
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Create your account
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Use your UNCW email to register for HawksRFit.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => startOAuth("google")}
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                aria-label="Continue with Google"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    fill="#FFC107"
                    d="M43.611 20.083H42V20H24v8h11.303C33.651 32.657 29.197 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917Z"
                  />
                  <path
                    fill="#FF3D00"
                    d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.323 6.306 14.691Z"
                  />
                  <path
                    fill="#4CAF50"
                    d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.176 0-9.617-3.318-11.281-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44Z"
                  />
                  <path
                    fill="#1976D2"
                    d="M43.611 20.083H42V20H24v8h11.303a12.03 12.03 0 0 1-4.084 5.57l.003-.002 6.19 5.238C36.975 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917Z"
                  />
                </svg>
                Continue with Google
              </button>

              <button
                type="button"
                onClick={() => startOAuth("microsoft")}
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                aria-label="Continue with Microsoft Outlook"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path fill="#F25022" d="M1 1h10v10H1z" />
                  <path fill="#7FBA00" d="M13 1h10v10H13z" />
                  <path fill="#00A4EF" d="M1 13h10v10H1z" />
                  <path fill="#FFB900" d="M13 13h10v10H13z" />
                </svg>
                Continue with Outlook
              </button>

              <div className="flex items-center gap-3 py-1">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs font-medium text-slate-500">
                  Or create an account with email
                </span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-slate-700"
                >
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700"
                >
                  UNCW email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="student@uncw.edu"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  inputMode="email"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700"
                >
                  Password
                </label>
                <input
                  id="password"
                  type={showPasswords ? "text" : "password"}
                  name="password"
                  placeholder="At least 12 chars + 1 special character"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <p className="mt-2 text-xs text-slate-500">
                  Must be 12+ characters and include a special character.
                </p>
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-700"
                >
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  type={showPasswords ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
              </div>

              <button
                type="button"
                className="inline-flex w-fit items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                onClick={() => flashPasswords()}
                onMouseDown={() => setShowPasswords(true)}
                onMouseUp={() => setShowPasswords(false)}
                onMouseLeave={() => setShowPasswords(false)}
                onTouchStart={() => setShowPasswords(true)}
                onTouchEnd={() => setShowPasswords(false)}
                aria-pressed={showPasswords}
                aria-label="Temporarily show passwords"
                title="Click to flash, press and hold to peek"
              >
                {showPasswords ? "Hide" : "Peek"}
              </button>
            </div>

            {errors.length > 0 && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <p className="font-semibold">Please fix the following:</p>
                <ul className="mt-2 list-disc pl-5">
                  {errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            {successMessage && (
              <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                {successMessage}
              </div>
            )}

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              Create account
            </button>

            <div className="mt-4 text-center text-sm text-slate-600">
              <span>Already have an account? </span>
              <Link
                to="/login"
                className="font-semibold text-sky-700 hover:text-sky-900"
              >
                Back to login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Registration;
