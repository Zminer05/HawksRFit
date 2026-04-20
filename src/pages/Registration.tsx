import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Account creation screen for temporary local auth flow.
 * Captures basic identity fields and validates password requirements.
 *
 * @returns Registration page JSX for new users.
 */
function Registration() {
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
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  /**
   * Posts to backend auth API.
   * Tries Vite proxy first, then localhost backend fallback for local dev.
   *
   * @param path - Auth route segment; currently only "register".
   * @param payload - Registration payload with profile fields and credentials.
   * @returns Promise resolving to the backend registration response.
   * @throws {TypeError} When both fetch attempts fail due to network/runtime issues.
   */
  const postAuth = async (
    path: "register",
    payload: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
      confirmPassword: string;
    },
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
   * Validates registration fields and persists temporary auth/profile state.
   *
   * @param event - Native form submission event from the registration form.
   * @returns Promise that resolves after validation and register flow complete.
   * @throws {TypeError} When parsing a malformed response body as JSON fails.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: string[] = [];

    if (!firstName.trim()) {
      nextErrors.push("First name is required.");
    }

    if (!lastName.trim()) {
      nextErrors.push("Last name is required.");
    }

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

    if (!confirmPassword.trim()) {
      nextErrors.push("Please confirm your password.");
    } else if (password !== confirmPassword) {
      nextErrors.push("Passwords do not match.");
    }

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors([]);
    try {
      const response = await postAuth("register", {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: normalizeUncwEmailInput(email),
        password,
        confirmPassword,
      });

      const result = (await response.json()) as
        | { user: AuthUser }
        | { error: string };

      if (!response.ok || !("user" in result)) {
        setErrors([
          "error" in result
            ? result.error
            : "Unable to create account right now. Please try again.",
        ]);
        return;
      }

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

  return (
    <main className="relative overflow-hidden app-shell">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[color-mix(in_srgb,var(--uncw-teal)_12%,transparent)] via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-6xl items-center justify-center px-4 py-2">
        <div className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="uncw-card p-6">
            {/* Registration heading and helper copy. */}
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--uncw-text)]">
                Create your account
              </h2>
              <p className="mt-2 text-sm text-[var(--uncw-text-muted)]">
                Register with your UNCW email and create a secure password.
              </p>
            </div>

            {/* Profile + account credential inputs. */}
            <div className="mt-6 space-y-4">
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
                  name="firstName"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  placeholder="First name"
                  className="uncw-input"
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
                  name="lastName"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  placeholder="Last name"
                  className="uncw-input"
                  autoComplete="family-name"
                />
              </div>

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
                  autoComplete="new-password"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-[var(--uncw-text)]"
                >
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Re-enter your password"
                  className="uncw-input"
                  autoComplete="new-password"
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
              </div>
            )}

            <button type="submit" className="uncw-btn-primary mt-6 w-full py-3">
              Create account
            </button>

            <p className="mt-5 rounded-xl border border-[var(--uncw-border)] bg-[var(--uncw-surface-soft)] px-4 py-3 text-sm text-[var(--uncw-text)]">
              Password rules: 12+ characters, at least one number, one special
              character, and both password fields must match.
            </p>

            <div className="mt-4 text-center text-sm text-[var(--uncw-text-muted)]">
              <span>Already have an account? </span>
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

export default Registration;
