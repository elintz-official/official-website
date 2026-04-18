"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminApi } from "../../../lib/api";
import { setAdminToken } from "../../../lib/admin-session";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await adminApi.login(form);
      setAdminToken(data.token);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section-gap">
      <div className="container-shell max-w-lg">
        <div className="card-surface p-8">
          <h1 className="text-3xl font-semibold">Admin Login</h1>
          <p className="mt-3 text-sm text-black/60">Use JWT authentication to access dashboard data and management modules.</p>
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <input
              className="field"
              type="email"
              placeholder="Email"
              autoComplete="username"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            />
            <input
              className="field"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              value={form.password}
              onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            />
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? "Signing In..." : "Login"}
            </button>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
          </form>
        </div>
      </div>
    </main>
  );
}
