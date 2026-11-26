import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { StatusChecker } from "@/components/StatusChecker";
import { getNoticeBySlug } from "@/lib/db";

export const metadata: Metadata = {
  title: "Notice No. CEN-08/2024 (Level - 1)",
  description:
    "Find your status for Employment Notification No. CEN-08/2024 (Level - 1, Level - 2, Level - 3) by Roll No. and Date of Birth.",
};

async function Cen08Content() {
  await connection();
  const notice = await getNoticeBySlug("cen-08-2024");
  const title =
    notice?.card_title ||
    "Notice No. CEN-08/2024 (Level - 1, Level - 2, Level - 3)";

  return <StatusChecker listId="cen-08-2024" captionTitle={title} />;
}

export default function Cen082024StatusPage() {
  return (
    <>
      <PageBanner
        title="Notice No. CEN-08/2024 (Level - 1, Level - 2, Level - 3)"
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Results", href: "/ministry/results.html" },
          { label: "Notice No. CEN-08/2024 (Level - 1, Level - 2, Level - 3)" },
        ]}
        subnavGroup="results"
        currentPath="/ministry/cen-08-2024-status.php"
      />
      <div className="container page-body">
        <Suspense fallback={<p className="muted">Loading status lookup...</p>}>
          <Cen08Content />
        </Suspense>
        <PageMeta />
      </div>
    </>
  );
}
