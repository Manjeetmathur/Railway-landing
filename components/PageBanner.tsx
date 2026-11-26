import Link from "next/link";
import { SUBNAV_GROUPS } from "@/lib/navigation";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  subnavGroup?: keyof typeof SUBNAV_GROUPS;
  currentPath?: string;
}

export function PageBanner({
  title,
  breadcrumbs,
  subnavGroup,
  currentPath,
}: PageBannerProps) {
  const group = subnavGroup ? SUBNAV_GROUPS[subnavGroup] : undefined;

  return (
    <>
      <section className={`page-banner${group ? " with-subnav" : ""}`}>
        <div className="container">
          <ol className="breadcrumb">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} aria-current={isLast ? "page" : undefined}>
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    crumb.label
                  )}
                </li>
              );
            })}
          </ol>
          <h1>{title}</h1>
        </div>
      </section>
      {group && (
        <div className="container">
          <nav className="subnav" aria-label={group.ariaLabel}>
            <ul>
              {group.items.map((item) => {
                const isCurrent = currentPath === item.href;
                return (
                  <li key={item.href + item.label}>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.label}
                        <span className="sr-only newtab"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={isCurrent ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
