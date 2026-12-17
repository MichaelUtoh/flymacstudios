import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectShowcase from "./project-showcase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const collectionInfo: Record<string, { title: string; description: string; number: string }> = {
  aerial: { title: "Aerial", description: "A wider point of view", number: "01" },
  events: { title: "Events", description: "In the middle of the moment", number: "02" },
  "places-nature": { title: "Places & Nature", description: "Space, texture, movement", number: "03" },
};

export function generateStaticParams() {
  return Object.keys(collectionInfo).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const collection = collectionInfo[params.slug];
  return {
    title: collection ? `${collection.title} | Flymac Studios` : "Discipline | Flymac Studios",
    description: collection?.description ?? "Creative disciplines by Flymac Studios.",
  };
}

export default function CollectionDetailPage({ params }: { params: { slug: string } }) {
  const collection = collectionInfo[params.slug];
  if (!collection) notFound();

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="collection-detail section-pad">
        <Link href="/collections" className="back-link">← All disciplines</Link>
        <div className="collection-detail-heading">
          <p className="eyebrow">DISCIPLINE / {collection.number}</p>
          <h1 className="display-type">{collection.title.toUpperCase()}<span className="acid-mark">.</span></h1>
          <p className="section-intro">{collection.description}</p>
        </div>
        <ProjectShowcase collectionTitle={collection.title} />
      </main>
      <SiteFooter />
    </div>
  );
}
