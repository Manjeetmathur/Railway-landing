import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Results Admin Portal",
  description:
    "Manage recruitment notices and candidate results stored in Neon Postgres.",
};

export default function AdminPage() {
  return (
    <>
      <PageBanner
        title="Results Admin Portal"
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Results", href: "/ministry/results.html" },
          { label: "Admin" },
        ]}
      />
      <div className="container page-body">
        <AdminDashboard />
        <PageMeta />
      </div>
    </>
  );
}
