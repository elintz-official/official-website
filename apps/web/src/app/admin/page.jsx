"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAdminToken } from "../../lib/admin-session";

export default function AdminEntryPage() {
  const router = useRouter();

  useEffect(() => {
    const token = getAdminToken();
    router.replace(token ? "/admin/dashboard" : "/admin/login");
  }, [router]);

  return (
    <main className="section-gap">
      <div className="container-shell">Redirecting to admin...</div>
    </main>
  );
}
