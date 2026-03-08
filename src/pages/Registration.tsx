import { useState } from "react";


// useState stores the values typed into the form
function Registration() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  // This function runs whenever a user types in an input field
  // It updates the corresponding value in formData
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // This function runs when the form is submitted
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // For now we just print the data to the console
    // Later this will send data to the backend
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
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          onChange={handleChange}
        />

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