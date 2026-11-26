import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";
import { SearchPageClient } from "@/components/SearchPageClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search pages, documents, and services of Northeast Frontier Railway.",
};

export default function SearchPage() {
  return (
    <>
      <PageBanner
        title="Search"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Search" }]}
      />
      <div className="container page-body">
        <Suspense
          fallback={
            <p className="muted">
              Type a word or phrase above to search the pages of this website.
            </p>
          }
        >
          <SearchPageClient />
        </Suspense>
        <PageMeta />
      </div>
    </>
  );
}
