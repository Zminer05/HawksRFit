import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Login screen for temporary local auth flow.
 * Validates UNCW email + password rules before marking user as logged in.
 *
 * @returns Login page JSX for existing users.
 */
function Login() {
  const normalizeUncwEmailInput = (value: string) => {
    const trimmed = value.toLowerCase().trim();
    if (!trimmed) return "";
    return trimmed.includes("@") ? trimmed : `${trimmed}@uncw.edu`;
  };

  type AuthUser = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  };

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [showResendVerification, setShowResendVerification] = useState(false);

  /**
   * Posts to backend auth API.
   * Tries Vite proxy first, then localhost backend fallback for local dev.
   *
   * @param path - Auth route segment; currently only "login".
   * @param payload - Request body with normalized email and plain-text password.
   * @returns Promise resolving to the backend auth response.
   * @throws {TypeError} When both fetch attempts fail due to network/runtime issues.
   */
  const postAuth = async (
    path: "login" | "resend-verification" | "forgot-password",
    payload: { email: string; password?: string },
  ) => {
    try {
      return await fetch(`/api/auth/${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      return fetch(`http://localhost:3000/api/auth/${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
  };

  /**
   * Validates form input and stores temporary auth state for the session.
   *
   * @param event - Native form submission event from the login form.
   * @returns Promise that resolves after validation and auth flow complete.
   * @throws {TypeError} When parsing a malformed response body as JSON fails.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: string[] = [];

    if (!email.trim()) {
      nextErrors.push("UNCW email is required.");
    } else if (!normalizeUncwEmailInput(email).endsWith("@uncw.edu")) {
      nextErrors.push("Email must end in @uncw.edu.");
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

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors([]);
    try {
      const response = await postAuth("login", {
        email: normalizeUncwEmailInput(email),
        password,
      });

      const result = (await response.json()) as
        | { user: AuthUser }
        | { error: string; requiresEmailVerification?: boolean };

      if (!response.ok || !("user" in result)) {
        setShowResendVerification(
          "requiresEmailVerification" in result
            ? Boolean(result.requiresEmailVerification)
            : false,
        );
        setErrors([
          "error" in result
            ? result.error
            : "Unable to log in right now. Please try again.",
        ]);
        return;
      }

      setShowResendVerification(false);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userId", String(result.user.id));
      localStorage.setItem("loggedInEmail", result.user.email);
      localStorage.setItem("firstName", result.user.firstName);
      localStorage.setItem("lastName", result.user.lastName);
      navigate("/");
    } catch {
      setErrors([
        "Unable to reach the server. Start backend on port 3000 and try again.",
      ]);
    }
  };

  const handleResendVerification = async () => {
    const normalizedEmail = normalizeUncwEmailInput(email);
    if (!normalizedEmail || !normalizedEmail.endsWith("@uncw.edu")) {
      setErrors(["Enter your UNCW email before requesting a new link."]);
      return;
    }

    try {
      const response = await postAuth("resend-verification", {
        email: normalizedEmail,
      });
      const result = (await response.json()) as {
        success?: true;
        error?: string;
      };
      if (!response.ok) {
        setErrors([
          result.error ??
            "Unable to resend verification email right now. Please try again.",
        ]);
        return;
      }
      setErrors([
        "Verification email sent. Please check your inbox and then log in.",
      ]);
    } catch {
      setErrors([
        "Unable to reach the server. Start backend on port 3000 and try again.",
      ]);
    }
  };

  const handleForgotPassword = async () => {
    const normalizedEmail = normalizeUncwEmailInput(email);
    if (!normalizedEmail || !normalizedEmail.endsWith("@uncw.edu")) {
      setErrors(["Enter your UNCW email before requesting a reset link."]);
      return;
    }

    try {
      const response = await postAuth("forgot-password", {
        email: normalizedEmail,
      });
      const result = (await response.json()) as {
        success?: true;
        error?: string;
      };
      if (!response.ok) {
        setErrors([
          result.error ??
            "Unable to send password reset email right now. Please try again.",
        ]);
        return;
      }
      setErrors([
        "If an account exists for that email, a password reset link has been sent.",
      ]);
    } catch {
      setErrors([
        "Unable to reach the server. Start backend on port 3000 and try again.",
      ]);
    }
  };

  return (
    <main className="relative overflow-hidden app-shell">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[color-mix(in_srgb,var(--uncw-teal)_12%,transparent)] via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-6xl items-center justify-center px-4 py-2">
        <div className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="uncw-card p-6">
            {/* Login heading and helper copy. */}
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--uncw-text)]">
                Welcome back
              </h2>
              <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                Sign in with your UNCW email and password.
              </p>
            </div>

            {/* Credentials inputs (UNCW email + password). */}
            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[var(--uncw-text)]"
                >
                  UNCW email
                </label>
                <input
                  id="email"
                  type="text"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="UNCW username (example: ldr8238)"
                  className="uncw-input"
                  autoComplete="email"
                  inputMode="email"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[var(--uncw-text)]"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 12 chars, 1 number, 1 special character"
                  className="uncw-input"
                  autoComplete="current-password"
                />
              </div>
            </div>

            {/* Validation feedback block. */}
            {errors.length > 0 && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <p className="font-semibold">Please fix the following:</p>
                <ul className="mt-2 list-disc pl-5">
                  {errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
                {showResendVerification && (
                  <button
                    type="button"
                    className="uncw-btn-secondary mt-3 px-3 py-2"
                    onClick={handleResendVerification}
                  >
                    Resend verification email
                  </button>
                )}
              </div>
            )}

            <button type="submit" className="uncw-btn-primary mt-6 w-full py-3">
              Log in
            </button>
            <div className="mt-3 text-center">
              <button
                type="button"
                className="uncw-link text-sm"
                onClick={handleForgotPassword}
              >
                Forgot your password?
              </button>
            </div>

            <div className="mt-4 text-center text-sm text-[var(--uncw-text-muted)]">
              <span>Don&apos;t have an account yet? </span>
              <Link to="/registration" className="uncw-link">
                Create one here.
              </Link>
            </div>

            <p className="mt-5 text-center text-xs text-[var(--uncw-text-muted)]">
              Password rules: 12+ characters, at least one number, and one
              special character.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Login;
