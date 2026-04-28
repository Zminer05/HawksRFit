import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = useMemo(() => searchParams.get("token") ?? "", [searchParams]);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: string[] = [];

    if (!token) {
      nextErrors.push("Reset token is missing.");
    }
    if (!password.trim()) {
      nextErrors.push("Password is required.");
    } else {
      if (password.length < 12) {
        nextErrors.push("Password must be at least 12 characters long.");
      }
      if (!/\d/.test(password)) {
        nextErrors.push("Password must include at least one number.");
      }
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        nextErrors.push(
          "Password must include at least one special character.",
        );
      }
    }
    if (!confirmPassword.trim()) {
      nextErrors.push("Please confirm your password.");
    } else if (password !== confirmPassword) {
      nextErrors.push("Passwords do not match.");
    }

    if (nextErrors.length > 0) {
      setSuccessMessage("");
      setErrors(nextErrors);
      return;
    }

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password, confirmPassword }),
      });
      const result = (await response.json()) as {
        success?: true;
        error?: string;
      };
      if (!response.ok) {
        setSuccessMessage("");
        setErrors([
          result.error ??
            "Unable to reset password right now. Please try again.",
        ]);
        return;
      }

      setErrors([]);
      setSuccessMessage("Password updated successfully. You can now log in.");
      setPassword("");
      setConfirmPassword("");
    } catch {
      setSuccessMessage("");
      setErrors([
        "Unable to reach the server. Start backend on port 3000 and try again.",
      ]);
    }
  };

  return (
    <main className="relative overflow-hidden app-shell">
      <div className="relative mx-auto flex max-w-6xl items-center justify-center px-4 py-2">
        <div className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="uncw-card p-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--uncw-text)]">
                Reset password
              </h2>
              <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                Enter your new password below.
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[var(--uncw-text)]"
                >
                  New password
                </label>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 12 chars, 1 number, 1 special character"
                  className="uncw-input"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="uncw-link mt-2 text-xs"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide password" : "Show password"}
                </button>
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-[var(--uncw-text)]"
                >
                  Confirm new password
                </label>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Re-enter your new password"
                  className="uncw-input"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="uncw-link mt-2 text-xs"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                >
                  {showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"}
                </button>
              </div>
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
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                {successMessage}
              </div>
            )}

            <button type="submit" className="uncw-btn-primary mt-6 w-full py-3">
              Update password
            </button>

            <div className="mt-4 text-center text-sm text-[var(--uncw-text-muted)]">
              <Link to="/login" className="uncw-link">
                Back to login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default ResetPassword;
