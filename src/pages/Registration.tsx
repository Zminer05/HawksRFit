import { useState } from "react";
import type { ChangeEvent } from "react";
import type React from "react";

// useState stores the values typed into the form
function Registration() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState("");

  // This function runs whenever a user types in an input field
  // It updates the corresponding value in formData
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // This function runs when the form is submitted
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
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
      if (!/[!@#$%^&*(),.?\":{}|<>]/.test(formData.password)) {
        newErrors.push("Password must contain at least one special character.");
      }
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);
    setSuccessMessage("Registration information looks valid! (Ready to send to backend.)");

    // Later this will send data to the backend instead of just logging.
    console.log("Registration Data:", formData);
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="p-6 border rounded w-80">
        <h2 className="text-xl mb-4">Register</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="UNCW Email (e.g., student@uncw.edu)"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password (≥ 12 chars, special char)"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        {errors.length > 0 && (
          <div className="mb-3 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <p className="font-semibold">Please fix the following:</p>
            <ul className="mt-1 list-disc pl-5">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        {successMessage && (
          <div className="mb-3 rounded border border-green-200 bg-green-50 p-3 text-sm text-green-700">
            {successMessage}
          </div>
        )}

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 w-full"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Registration;