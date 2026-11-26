import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { PageMeta } from "@/components/PageMeta";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Photo galleries and media archives of Northeast Frontier Railway.",
};

export default function PhotoGalleryPage() {
  return (
    <>
      <PageBanner
        title="Photo Gallery"
        breadcrumbs={[{ label: "Home", href: "/index-2.html" }, { label: "Media", href: "/media/railway-museum.html" }, { label: "Photo Gallery" }]}
        subnavGroup="media"
        currentPath="/media/photo-gallery.html"
      />
      <div className="container page-body">
        <p className="lead prose">Photographs of stations, events and campaigns of Northeast Frontier Railway, and archived media.</p>
        <ul className="card-grid"><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-camera" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Photo Archives</h3><p className="doc-card-desc">Archived photographs of NFR</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/media/photos?archive=true" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Photo Archives</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/media/photos?archive=true" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-camera" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Station Gallery</h3><p className="doc-card-desc">Photographs of stations across the zone</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/testnfr.jsp" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Station Gallery</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/testnfr.jsp" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-camera" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">Run For Unity Photo Gallery</h3><p className="doc-card-desc">Photographs from the Run for Unity</p></div><div className="doc-card-actions"><a className="btn-view" href="https://nfr.indianrailways.gov.in/Runofphotogallery.jsp" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>View<span className="sr-only">: Run For Unity Photo Gallery</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://nfr.indianrailways.gov.in/Runofphotogallery.jsp" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li><li className="doc-card" data-filter-item=""><span aria-hidden="true" className="doc-card-ico"><svg className="ico"><use href="#i-youtube" /></svg></span><div className="doc-card-body"><h3 className="doc-card-title">NFR on YouTube</h3><p className="doc-card-desc">Videos from Northeast Frontier Railway</p></div><div className="doc-card-actions"><a className="btn-view" href="https://www.youtube.com/watch?v=tdA8gt9hm_Y" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" className="ico ico-sm"><use href="#i-eye" /></svg>Watch<span className="sr-only">: NFR on YouTube</span><span className="sr-only newtab"> (opens in a new tab)</span></a><a aria-hidden="true" className="btn-go" href="https://www.youtube.com/watch?v=tdA8gt9hm_Y" rel="noopener noreferrer" tabIndex={-1} target="_blank"><svg className="ico ico-sm"><use href="#i-arrow-right" /></svg><span className="sr-only newtab"> (opens in a new tab)</span></a></div></li></ul>
        <PageMeta />
      </div>
    </>
  );
}
