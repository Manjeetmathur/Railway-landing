import Link from "next/link";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export default function NotFound() {
  return (
    <>
      <PageBanner
        title="Page Not Found"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "404" }]}
      />
      <div className="container page-body">
        <div className="not-found">
          <p className="code">404</p>
          <h2>Page Not Found</h2>
          <p className="muted">
            The page you are looking for could not be found. Use the main menu, site
            search or sitemap to find what you need.
          </p>
          <p>
            <Link className="btn btn-primary" href="/index-2.html">
              Back to Home
            </Link>{" "}
            <Link className="btn btn-outline" href="/footer/sitemap.html">
              View Sitemap
            </Link>
          </p>
        </div>
        <PageMeta />
      </div>
    </>
  );
}
