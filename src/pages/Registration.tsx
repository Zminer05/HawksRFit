import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState("");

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

            <div className="mt-6 space-y-4">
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
                  type="password"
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
          </form>
        </div>
      </div>
    </main>
  );
}

export default Registration;
