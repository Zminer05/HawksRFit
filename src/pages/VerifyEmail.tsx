import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<"pending" | "success" | "error">(
    "pending",
  );
  const [message, setMessage] = useState("Verifying your email...");

  const token = useMemo(() => searchParams.get("token") ?? "", [searchParams]);

  useEffect(() => {
    const verify = async () => {
      if (!token) {
        setStatus("error");
        setMessage("Verification token is missing.");
        return;
      }

      try {
        const response = await fetch(
          `/api/auth/verify-email?token=${encodeURIComponent(token)}`,
        );
        const result = (await response.json()) as {
          success?: true;
          error?: string;
        };
        if (!response.ok) {
          setStatus("error");
          setMessage(result.error ?? "Unable to verify email.");
          return;
        }

        setStatus("success");
        setMessage("Email verified. You can now log in.");
      } catch {
        setStatus("error");
        setMessage(
          "Unable to reach the server. Start backend on port 3000 and try again.",
        );
      }
    };

    void verify();
  }, [token]);

  return (
    <main className="relative overflow-hidden app-shell">
      <div className="relative mx-auto flex max-w-3xl items-center justify-center px-4 py-12">
        <section className="uncw-card w-full max-w-xl p-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--uncw-text)]">
            Email verification
          </h1>
          <p className="mt-4 text-sm text-[var(--uncw-text-muted)]">
            {message}
          </p>

          {status !== "pending" && (
            <div className="mt-6">
              <Link
                to="/login"
                className="uncw-btn-primary inline-flex px-4 py-2"
              >
                Go to login
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default VerifyEmail;
