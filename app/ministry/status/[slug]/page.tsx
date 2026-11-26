import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { StatusChecker } from "@/components/StatusChecker";
import { getNoticeBySlug } from "@/lib/db";

export const metadata: Metadata = {
  title: "Recruitment Status",
  description: "Check recruitment result status by Roll No. and Date of Birth.",
};

async function DynamicNoticeStatus({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await paramsPromise;
  const notice = await getNoticeBySlug(slug);

  if (!notice) {
    notFound();
  }

  return (
    <>
      <PageBanner
        title={notice.card_title}
        breadcrumbs={[
          { label: "Home", href: "/index-2.html" },
          { label: "Results", href: "/ministry/results.html" },
          { label: notice.card_title },
        ]}
        subnavGroup="results"
        currentPath={notice.status_path}
      />
      <div className="container page-body">
        <StatusChecker listId={notice.slug} captionTitle={notice.card_title} />
        <PageMeta />
      </div>
    </>
  );
}

export default function DynamicStatusPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container page-body">
          <p className="muted">Loading recruitment notice...</p>
        </div>
      }
    >
      <DynamicNoticeStatus paramsPromise={params} />
    </Suspense>
  );
}
