import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectShowcase from "./project-showcase";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const collectionInfo: Record<string, { title: string; description: string; metaDescription: string; number: string }> = {
  aerial: { title: "Aerial", description: "A wider point of view", metaDescription: "FPV aerial filming for properties, events, and places in Lagos, Nigeria, and across West Africa.", number: "01" },
  events: { title: "Events", description: "In the middle of the moment", metaDescription: "Cinematic FPV event coverage in Lagos and across Nigeria, capturing the energy and scale of live experiences.", number: "02" },
  "places-nature": { title: "Places & Nature", description: "Space, texture, movement", metaDescription: "Cinematic FPV films for destinations, properties, and landscapes in Lagos and across West Africa.", number: "03" },
};

export function generateStaticParams() {
  return Object.keys(collectionInfo).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const collection = collectionInfo[params.slug];
  return {
    title: collection ? `${collection.title} FPV Films | Flymac Studios` : "FPV Discipline | Flymac Studios",
    description: collection?.metaDescription ?? "Explore FPV filmmaking disciplines from Flymac Studios in Lagos, Nigeria.",
    alternates: { canonical: `/collections/${params.slug}` },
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
