import { Link } from "react-router-dom";

function Login() {
  /* When the API is on another origin, set VITE_API_BASE_URL in .env (e.g. http://localhost:3000). */
  const oauthBaseUrl =
    (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "";

  const startOAuth = (provider: "google" | "microsoft") => {
    // UI-first: redirect to backend when it exists; otherwise keep user unblocked.
    /* Backend starts OAuth: redirects to Google/Microsoft, then callback creates the session. */
    const path = provider === "google" ? "/auth/google" : "/auth/microsoft";
    /* With no base URL, path is same-origin (dev proxy or future API on the Vite host). */
    const target = oauthBaseUrl ? `${oauthBaseUrl}${path}` : path;
    window.location.assign(target);
  };

  return (
    <main className="relative overflow-hidden app-shell">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E7F6F8] via-white to-white"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-6xl items-center justify-center px-4 py-2">
        <div className="w-full max-w-md">
          <div className="uncw-card p-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[#003057]">
                Welcome back
              </h2>
              <p className="mt-2 text-sm text-slate-700">
                Sign in with OAuth. No password is stored by HawksRFit.
              </p>
            </div>

            {/* OAuth entrypoints only; no email/password fields on this screen. */}
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => startOAuth("google")}
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#B9DDE0] bg-white px-4 py-3 text-sm font-semibold text-[#003057] shadow-sm transition hover:border-[#008F9C] hover:bg-[#F4F9FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F9C] focus-visible:ring-offset-2"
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
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#B9DDE0] bg-white px-4 py-3 text-sm font-semibold text-[#003057] shadow-sm transition hover:border-[#008F9C] hover:bg-[#F4F9FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F9C] focus-visible:ring-offset-2"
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
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium text-slate-500">
                New here?
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="mt-4 text-center text-sm text-slate-600">
              <span>Don&apos;t have an account yet? </span>
              <Link to="/registration" className="uncw-link">
                Create one here.
              </Link>
            </div>

            <p className="mt-5 text-center text-xs text-slate-500">
              By continuing, you&apos;ll be redirected to your provider to
              authenticate securely.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
