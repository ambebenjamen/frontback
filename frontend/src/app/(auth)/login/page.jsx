"use client";

import { useState } from "react";
import { api } from "../../../services/api.services";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    const response = await api("/api/auth/login", "POST", {
      email,
      password,
    });

    setLoading(false);

    if (!response || response.error) {
      setErrorMsg(response?.message || "Login failed");
      return;
    }

    // Safely store token
    const token = response?.data?.token?.token;

    if (!token) {
      setErrorMsg("Invalid server response. Token missing.");
      return;
    }

    localStorage.setItem("token", token);

    setSuccessMsg("Login successful!");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-[350px]"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

        {errorMsg && (
          <p className="text-red-500 mb-3 text-sm">{errorMsg}</p>
        )}

        {successMsg && (
          <p className="text-green-600 mb-3 text-sm">{successMsg}</p>
        )}

        <label className="block mb-2">Email</label>
        <input
          type="email"
          className="w-full px-3 py-2 border rounded-lg mb-4"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="block mb-2">Password</label>
        <input
          type="password"
          className="w-full px-3 py-2 border rounded-lg mb-4"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
