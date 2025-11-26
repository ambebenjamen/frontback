"use client";

import { useState } from "react";
import { api } from "../../../services/api.services";

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // ▬▬▬ HANDLE CHANGE ▬▬▬
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ▬▬▬ HANDLE SUBMIT ▬▬▬
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    const response = await api("/api/auth/register", "POST", form);

    setLoading(false);

    if (response.error) {
      setErrorMsg(response.message || "Registration failed");
      return;
    }

    setSuccessMsg(response.message);
    setForm({ username: "", email: "", password: "" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Create Account</h2>

        {/* Success Message */}
        {successMsg && (
          <p className="mb-3 text-center text-green-600 font-medium">
            {successMsg}
          </p>
        )}

        {/* Error Message */}
        {errorMsg && (
          <p className="mb-3 text-center text-red-600 font-medium">
            {errorMsg}
          </p>
        )}

        {/* USERNAME */}
        <input
          name="username"
          type="text"
          placeholder="Username"
          required
          className="w-full border p-2 rounded mb-3"
          value={form.username}
          onChange={handleChange}
        />

        {/* EMAIL */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full border p-2 rounded mb-3"
          value={form.email}
          onChange={handleChange}
        />

        {/* PASSWORD */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="w-full border p-2 rounded mb-4"
          value={form.password}
          onChange={handleChange}
        />

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
