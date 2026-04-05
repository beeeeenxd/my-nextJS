"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearAdminAuthenticated, isAdminAuthenticated } from "../../../lib/adminAuth";

export default function AdminDashboard() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      router.replace("/login");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAuthenticated(true);
  }, [router]);

  const handleLogout = () => {
    clearAdminAuthenticated();
    router.push("/login");
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="flex min-h-screen items-center justify-center px-4 text-sm text-slate-300">
          Checking admin access...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-3xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Backoffice dashboard</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Admin control panel</h1>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              You are authenticated as an admin. Manage products, orders, and users from this secure dashboard.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-2xl bg-rose-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-rose-400"
          >
            Log out
          </button>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Products</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Manage inventory</h2>
            <p className="mt-3 text-slate-300">
              Add, edit, or remove products from your catalog and publish updates instantly.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Orders</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Track sales</h2>
            <p className="mt-3 text-slate-300">
              Review recent orders, update fulfillment status, and maintain a healthy checkout workflow.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Users</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Manage accounts</h2>
            <p className="mt-3 text-slate-300">
              Access user details, revoke access, and maintain a secure admin-only experience.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
