import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-col">
          <h2 className="footer-title">Useful Links</h2>
          <ul className="footer-links">
            <li>
              <Link href="/media/photo-gallery.html">Archives</Link>
            </li>
            <li>
              <Link href="/footer/related-links.html">Related Links</Link>
            </li>
            <li>
              <Link href="/footer/website-policies.html">Website Policies</Link>
            </li>
            <li>
              <Link href="/footer/sitemap.html">Sitemap</Link>
            </li>
            <li>
              <Link href="/footer/help.html">Help</Link>
            </li>
          </ul>
        </div>
        <div className="footer-col footer-follow">
          <h2 className="footer-title">Subscribe for Updates</h2>
          <ul className="social-links">
            <li>
              <a
                href="https://x.com/RailNf"
                title="NFR on X"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="ico" aria-hidden="true">
                  <use href="#i-x" />
                </svg>
                <span className="sr-only">
                  NFR on X<span className="sr-only newtab"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com/watch?v=tdA8gt9hm_Y"
                title="NFR on YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="ico" aria-hidden="true">
                  <use href="#i-youtube" />
                </svg>
                <span className="sr-only">
                  NFR on YouTube
                  <span className="sr-only newtab"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/NFRailway/"
                title="NFR on Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="ico" aria-hidden="true">
                  <use href="#i-facebook" />
                </svg>
                <span className="sr-only">
                  NFR on Facebook
                  <span className="sr-only newtab"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/railnf/"
                title="NFR on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="ico" aria-hidden="true">
                  <use href="#i-instagram" />
                </svg>
                <span className="sr-only">
                  NFR on Instagram
                  <span className="sr-only newtab"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          </ul>
          <div className="gov-badges">
            <a
              className="gov-badge"
              href="https://www.mygov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>MyGov</strong>
              <span lang="hi">मेरी सरकार</span>
              <span className="sr-only newtab"> (opens in a new tab)</span>
            </a>
            <a
              className="gov-badge"
              href="https://www.india.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>india.gov.in</strong>
              <span>National Portal of India</span>
              <span className="sr-only newtab"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p className="footer-updated">
          Last Updated On: <b>09-11-2026</b>
        </p>
        <p className="footer-note">
          This portal of the Northeast Frontier Railway gives a single point of access to
          information and online services of Indian Railways for the north-eastern region.
          Its content is contributed by the departments and divisions of NFR and is
          maintained under the Ministry of Railways, Government of India.
        </p>
      </div>
    </footer>
  );
}
