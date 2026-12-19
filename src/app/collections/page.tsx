import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "FPV Film Disciplines | Flymac Studios",
  description: "Explore aerial, event, and location focused FPV filmmaking by Flymac Studios in Lagos, Nigeria.",
  alternates: { canonical: "/collections" },
};

const disciplines = [
  { id: "aerial", title: "Aerial", number: "01", note: "A wider point of view" },
  { id: "events", title: "Events", number: "02", note: "In the middle of the moment" },
  { id: "places-nature", title: "Places & Nature", number: "03", note: "Space, texture, movement" },
];

export default function CollectionsPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="collection-index section-pad">
        <Link href="/" className="back-link">← Back to the studio</Link>
        <div className="collection-index-heading">
          <div><p className="eyebrow">WORK / DISCIPLINES</p><h1 className="display-type">FIND A<br /><span>NEW ANGLE.</span></h1></div>
          <p className="section-intro">Different spaces call for different movement. Choose a discipline to explore.</p>
        </div>
        <div className="discipline-list">
          {disciplines.map((item) => (
            <Link className="discipline-feature" href={`/collections/${item.id}`} key={item.id}>
              <span className="discipline-feature-number">{item.number}</span>
              <span className="discipline-feature-title">{item.title}</span>
              <span className="discipline-feature-note">{item.note}</span>
              <span className="discipline-feature-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
