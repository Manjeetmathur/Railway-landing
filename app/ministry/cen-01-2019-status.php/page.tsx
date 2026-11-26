import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { StatusChecker } from "@/components/StatusChecker";
import { getNoticeBySlug } from "@/lib/db";

export const metadata: Metadata = {
  title: "Notice No. CEN-01/2019 (Level - 1)",
  description:
    "Find your status for Employment Notification No. CEN-01/2019 (Level - 1, Level - 2, Level - 3) by Roll No. and Date of Birth.",
};

async function Cen01Content() {
  await connection();
  const notice = await getNoticeBySlug("cen-01-2019");
  const title =
    notice?.card_title ||
    "Notice No. CEN-01/2019 (Level - 1, Level - 2, Level - 3)";

  return <StatusChecker listId="cen-01-2019" captionTitle={title} />;
}

export default function Cen012019StatusPage() {
  return (
    <>
      <PageBanner
        title="Notice No. CEN-01/2019 (Level - 1, Level - 2, Level - 3)"
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Results", href: "/ministry/results.html" },
          { label: "Notice No. CEN-01/2019 (Level - 1, Level - 2, Level - 3)" },
        ]}
        subnavGroup="results"
        currentPath="/ministry/cen-01-2019-status.php"
      />
      <div className="container page-body">
        <Suspense fallback={<p className="muted">Loading status lookup...</p>}>
          <Cen01Content />
        </Suspense>
        <PageMeta />
      </div>
    </>
  );
}
