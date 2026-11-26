import Link from "next/link";
import { HeroSlider } from "@/components/HeroSlider";
import { KeyOfferingsTabs } from "@/components/KeyOfferingsTabs";
import { WhatsNewTicker } from "@/components/WhatsNewTicker";
import { PersonaCarousel } from "@/components/PersonaCarousel";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { PartnersCarousel } from "@/components/PartnersCarousel";
import { PageMeta } from "@/components/PageMeta";

const IMPORTANT_LINKS = [
  { label: "The National Portal of India", href: "https://www.india.gov.in/" },
  { label: "Station Gallery", href: "https://nfr.indianrailways.gov.in/testnfr.jsp" },
  {
    label: "Run For Unity Photo Gallery",
    href: "https://nfr.indianrailways.gov.in/Runofphotogallery.jsp",
  },
  { label: "Sofacy Advisory", href: "https://nfr.indianrailways.gov.in/nciipc.htm" },
  {
    label: "Prevention of WannaCry Ransomware Threat - Session",
    href: "https://webcast.gov.in/cert-in/",
  },
  {
    label: "Complaints (Rail Madad)",
    href: "https://railmadad.indianrailways.gov.in/madad/final/home.jsp",
  },
  { label: "Public Grievances", href: "https://pgportal.gov.in/" },
  { label: "National Voter Service Portal", href: "https://www.nvsp.in/" },
  { label: "Pension Portal", href: "https://pensionersportal.gov.in/" },
  { label: "E-Nirakshan", href: "http://117.242.146.214/einspectionnfr/" },
  {
    label: "GST - Indian Railways",
    href: "https://indianrailways.gov.in/GST/index.html",
  },
  {
    label: "Explore Rail Heritage Online",
    href: "https://artsandculture.google.com/project/indian-railways",
  },
  {
    label: "Freight Business (RailSAHAY)",
    href: "https://www.fois.indianrail.gov.in/RailSAHAY/index.jsp",
  },
  {
    label: "Central Hospital, Maligaon",
    href: "https://nfr.indianrailways.gov.in/view_section.jsp?fontColor=black&backgroundColor=LIGHTSTEELBLUE&lang=0&id=0,6,592,1319",
  },
  {
    label: "NFR Construction Organisation",
    href: "https://nfrlyconstruction.org/",
  },
];

export function HomePageContent() {
  return (
    <>
      <h1 className="sr-only">
        Northeast Frontier Railway - Ministry of Railways, Government of India
      </h1>

      <HeroSlider />

      <section className="vision" aria-labelledby="vision-title">
        <div className="container vision-inner">
          <div className="vision-badge" aria-hidden="true">
            <svg className="ico">
              <use href="#i-train" />
            </svg>
          </div>
          <div>
            <svg className="ico vision-quote" aria-hidden="true">
              <use href="#i-quote" />
            </svg>
            <h2 id="vision-title">Four pillars for the growth of Indian Railways</h2>
            <ol className="pillars">
              <li>
                <span className="pillar-num">1</span>
                <span>Modernising railway infrastructure</span>
              </li>
              <li>
                <span className="pillar-num">2</span>
                <span>Modern amenities for passengers</span>
              </li>
              <li>
                <span className="pillar-num">3</span>
                <span>Taking rail connectivity to every corner of the country</span>
              </li>
              <li>
                <span className="pillar-num">4</span>
                <span>Creating jobs and supporting industry through the railways</span>
              </li>
            </ol>
            <div className="vision-foot">
              <p>Summary of the Prime Minister&apos;s address, 06.01.2025</p>
              <a
                className="btn btn-outline btn-sm"
                href="https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2090554&reg=48&lang=2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="ico ico-sm" aria-hidden="true">
                  <use href="#i-external" />
                </svg>
                View Programme
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <div className="section-head">
            <svg className="ico" aria-hidden="true">
              <use href="#i-org" />
            </svg>
            <h2 id="about-title">
              <Link href="/ministry/about-us.html">About Us</Link>
            </h2>
          </div>
          <p className="lead">
            <strong>Northeast Frontier Railway (NFR)</strong> is a zonal railway of Indian
            Railways, formed on 15 January 1958 to serve India&apos;s north-eastern
            region. Headquartered at Maligaon, Guwahati, it links the north-eastern
            states, together with the northern parts of West Bengal and Bihar, to the
            national rail network and carries passengers and freight across some of the
            most remote and strategically important terrain in the country.
          </p>
          <ul className="quick-cards">
            <li>
              <Link className="quick-card" href="/ministry/our-team.html">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-users" />
                </svg>
                Our Team
              </Link>
            </li>
            <li>
              <Link className="quick-card" href="/ministry/our-organisation.html">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-grid" />
                </svg>
                Our Organisation
              </Link>
            </li>
            <li>
              <Link className="quick-card" href="/ministry/our-performance.html">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-chart" />
                </svg>
                Our Performance
              </Link>
            </li>
          </ul>
          <ul className="leaders">
            <li>
              <Link className="leader" href="/ministry/our-team.html">
                <div className="leader-photo">
                  <img
                    src="/assets/images/minister-railways.jpg"
                    alt=""
                    width={150}
                    height={186}
                  />
                </div>
                <p className="leader-name">Shri Ashwini Vaishnaw</p>
                <p className="leader-role">Hon&apos;ble Minister of Railways</p>
              </Link>
            </li>
            <li>
              <Link className="leader" href="/ministry/our-team.html">
                <div className="leader-photo">
                  <img
                    src="/assets/images/mos-railways.jpg"
                    alt=""
                    width={150}
                    height={186}
                  />
                </div>
                <p className="leader-name">Shri V. Somanna</p>
                <p className="leader-role">Hon&apos;ble Minister of State for Railways</p>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section
        className="section section-alt"
        aria-label="Key offerings and what's new"
      >
        <div className="container split">
          <div>
            <div className="section-head">
              <svg className="ico" aria-hidden="true">
                <use href="#i-gift" />
              </svg>
              <h2>Key Offerings</h2>
            </div>
            <KeyOfferingsTabs />
          </div>
          <div>
            <div className="section-head">
              <svg className="ico" aria-hidden="true">
                <use href="#i-sparkle" />
              </svg>
              <h2>What&apos;s New</h2>
            </div>
            <WhatsNewTicker />
          </div>
        </div>
      </section>

      <section
        className="section"
        aria-label="Recent documents, user personas and important links"
      >
        <div className="container">
          <div className="section-head">
            <svg className="ico" aria-hidden="true">
              <use href="#i-doc" />
            </svg>
            <h2>Recent Documents</h2>
          </div>
          <ul className="recent-grid">
            <li>
              <a
                className="recent-card"
                href="https://nfr.indianrailways.gov.in/documents/publications/preview/378"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="recent-cat">Publications</span>
                <span className="recent-title">4 Years of Rail &amp; Coal Booklet</span>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                className="recent-card"
                href="https://nfr.indianrailways.gov.in/documents/custom/Documents (Vigilance Portal)/preview/392"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="recent-cat">Documents (Vigilance Portal)</span>
                <span className="recent-title">
                  Documents published on the Vigilance Portal
                </span>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                className="recent-card"
                href="https://nfr.indianrailways.gov.in/documents/press-release/preview/390"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="recent-cat">Press Release</span>
                <span className="recent-title">Latest press release of NFR</span>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                className="recent-card"
                href="https://nfr.indianrailways.gov.in/documents/custom/Notification/preview/379"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="recent-cat">Notification</span>
                <span className="recent-title">Notifications issued by NFR</span>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>

          <div className="split split-even split-top">
            <div>
              <div className="section-head">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-users" />
                </svg>
                <h2>Explore User Personas</h2>
              </div>
              <PersonaCarousel />
            </div>
            <div>
              <div className="section-head">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-link" />
                </svg>
                <h2>Important Links</h2>
              </div>
              <div className="panel">
                <ul className="link-list scroll">
                  {IMPORTANT_LINKS.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.label}
                        <svg className="ico chev" aria-hidden="true">
                          <use href="#i-chev-right" />
                        </svg>
                        <span className="sr-only newtab"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="social-section" aria-labelledby="social-title">
        <div className="container">
          <div className="section-head">
            <svg className="ico" aria-hidden="true">
              <use href="#i-globe" />
            </svg>
            <h2 id="social-title">In Social Media</h2>
          </div>
          <div className="social-grid">
            <article className="social-card">
              <h3 className="social-card-head">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-x" />
                </svg>
                X
              </h3>
              <div className="social-card-body">
                <p className="social-handle">@RailNf</p>
                <p>
                  Train updates, special trains, project milestones and travel
                  advisories from Northeast Frontier Railway.
                </p>
                <a
                  className="btn btn-primary btn-sm"
                  href="https://x.com/RailNf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow on X
                  <span className="sr-only newtab"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
            <article className="social-card">
              <h3 className="social-card-head">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-youtube" />
                </svg>
                YouTube
              </h3>
              <YouTubeFacade
                videoId="tdA8gt9hm_Y"
                title="Northeast Frontier Railway video"
              />
            </article>
            <article className="social-card">
              <h3 className="social-card-head">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-facebook" />
                </svg>
                Facebook
              </h3>
              <div className="social-card-body">
                <p className="social-handle">Northeast Frontier Railway</p>
                <p>
                  News, photographs and announcements from across the zone&apos;s five
                  divisions.
                </p>
                <a
                  className="btn btn-primary btn-sm"
                  href="https://www.facebook.com/NFRailway/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow on Facebook
                  <span className="sr-only newtab"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
            <article className="social-card">
              <h3 className="social-card-head">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-instagram" />
                </svg>
                Instagram
              </h3>
              <div className="social-card-body">
                <p className="social-handle">@railnf</p>
                <p>
                  Stations, landscapes and the people who keep the trains of the
                  Northeast running.
                </p>
                <a
                  className="btn btn-primary btn-sm"
                  href="https://www.instagram.com/railnf/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow on Instagram
                  <span className="sr-only newtab"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="campaign-title">
        <div className="container">
          <h2 className="sr-only" id="campaign-title">
            Campaigns and national portals
          </h2>
          <ul className="campaigns">
            <li>
              <a
                className="campaign campaign-a"
                href="https://innovateindia.mygov.in/dpdp-rules-2025/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <small>MyGov</small>
                <strong>Digital Personal Data Protection Rules, 2025</strong>
                <span>Citizen consultation and feedback</span>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                className="campaign campaign-b"
                href="https://innovateindia.mygov.in/cyber-security-grand-challenge/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <small>MeitY &middot; MyGov</small>
                <strong>Cyber Security Grand Challenge</strong>
                <span>Innovation challenge for cyber security start-ups</span>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                className="campaign campaign-c"
                href="https://nfr.indianrailways.gov.in/footer/related-links/preview/460"
                target="_blank"
                rel="noopener noreferrer"
              >
                <small>Jan Andolan</small>
                <strong>Swachh Bharat Mission</strong>
                <span>Clean stations, clean trains</span>
                <span className="sr-only newtab"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <PartnersCarousel />
        </div>
      </section>

      <div className="container">
        <PageMeta />
      </div>
    </>
  );
}
