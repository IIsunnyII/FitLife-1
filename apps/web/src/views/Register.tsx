import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    try {
      // Lógica real: createUserWithEmailAndPassword(auth, email, password)
      console.log({ email, password });
      // navegación al dashboard si todo OK
    } catch (err: any) {
      setError(err?.message || "Error al registrarte");
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join FitLife today"
      rightHeader={
        <Link
          to="/login"
          className="text-sm px-3 py-1.5 rounded-full border border-gray-300 hover:bg-gray-50"
        >
          Back to login
        </Link>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            type="email"
            placeholder="you@fitlife.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            type={showPwd ? "text" : "password"}
            placeholder="******"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium">Confirm password</label>
            <button
              type="button"
              className="text-xs text-gray-600 hover:underline"
              onClick={() => setShowPwd((s) => !s)}
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
          <input
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            type={showPwd ? "text" : "password"}
            placeholder="******"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            autoComplete="new-password"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full mt-2 rounded-full bg-gray-900 text-white py-2.5 font-semibold hover:bg-black transition"
        >
          Create account
        </button>

        <p className="text-center text-sm text-gray-600 mt-3">
          Already have an account?{" "}
          <Link to="/login" className="text-red-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
