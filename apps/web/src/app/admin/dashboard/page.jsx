"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminManager } from "../../../components/AdminManager";
import { adminApi } from "../../../lib/api";
import { clearAdminToken, getAdminToken } from "../../../lib/admin-session";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");

  const syncApplications = (applications) => {
    setData((prev) => {
      if (!prev) {
        return prev;
      }

      return {
        ...prev,
        stats: {
          ...prev.stats,
          jobApplications: applications.length
        },
        latestApplications: applications.slice(0, 10)
      };
    });
  };

  useEffect(() => {
    const storedToken = getAdminToken();
    if (!storedToken) {
      router.replace("/admin/login");
      return;
    }

    setToken(storedToken);
    adminApi
      .dashboard(storedToken)
      .then(setData)
      .catch((err) => {
        clearAdminToken();
        setToken("");
        setError(err.message);
        router.replace("/admin/login");
      });
  }, [router]);

  const handleLogout = () => {
    clearAdminToken();
    setToken("");
    router.replace("/admin/login");
  };

  if (error) {
    return <main className="section-gap"><div className="container-shell text-red-600">{error}</div></main>;
  }

  if (!data) {
    return <main className="section-gap"><div className="container-shell">Loading dashboard...</div></main>;
  }

  return (
    <main className="section-gap">
      <div className="container-shell space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-4xl font-semibold">Admin Dashboard</h1>
            <p className="mt-3 text-sm text-black/60">Monitor contact demand, support activity, and incoming job applications.</p>
          </div>
          <button type="button" className="btn-secondary" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(data.stats).map(([key, value]) => (
            <div key={key} className="card-surface p-6">
              <p className="text-sm capitalize text-black/55">{key.replace(/([A-Z])/g, " $1")}</p>
              <p className="mt-3 text-3xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            ["Latest Contacts", data.latestContacts],
            ["Support Tickets", data.latestTickets],
            ["Job Applications", data.latestApplications]
          ].map(([title, items]) => (
            <section key={title} className="card-surface flex h-[360px] min-h-0 flex-col p-6">
              <h2 className="text-xl font-semibold">{title}</h2>
              <div className="mt-4 min-h-0 flex-1 space-y-3 overflow-y-auto pr-2 text-sm">
                {items.length ? (
                  items.map((item) => (
                    <div key={item.id} className="rounded-2xl bg-mist p-4">
                      <p className="font-medium">{item.full_name || item.name}</p>
                      <a href={`mailto:${item.email}`} className="text-black/55 hover:text-brand-700">
                        {item.email}
                      </a>
                      {item.phone ? (
                        <p className="mt-1">
                          <a href={`tel:${item.phone}`} className="text-black/55 hover:text-brand-700">
                            {item.phone}
                          </a>
                        </p>
                      ) : null}
                      {item.message ? (
                        <p className="admin-message-preview mt-2 text-black/60">{item.message}</p>
                      ) : null}
                      {item.job_title ? <p className="mt-1 text-xs uppercase tracking-[0.18em] text-black/45">{item.job_title}</p> : null}
                    </div>
                  ))
                ) : (
                  <p className="text-black/55">No records yet.</p>
                )}
              </div>
            </section>
          ))}
        </div>
        {token ? <AdminManager token={token} onApplicationsSync={syncApplications} /> : null}
      </div>
    </main>
  );
}
