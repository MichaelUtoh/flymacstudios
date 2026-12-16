import type { Metadata } from "next";
import Link from "next/link";
import ProjectShowcase from "./project-showcase";

const collectionInfo: Record<string, { title: string; description: string }> = {
  aerial: {
    title: "Aerial",
    description: "Bird's-eye perspectives from above",
  },
  events: {
    title: "Events",
    description: "Celebrations and moments captured in motion",
  },
  "places-nature": {
    title: "Places & Nature",
    description: "Landscapes, coastlines, cityscapes, and architecture",
  },
};

export function generateStaticParams() {
  return Object.keys(collectionInfo).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const collection = collectionInfo[params.slug];
  return {
    title: collection ? `${collection.title} | Flymac Studios` : "Collection | Flymac Studios",
    description: collection?.description ?? "Projects by Flymac Studios.",
  };
}

export default function CollectionDetailPage({ params }: { params: { slug: string } }) {
  const collection = collectionInfo[params.slug];

  if (!collection) {
    return (
      <main className="min-h-screen bg-white px-6 py-20 text-center text-charcoal dark:bg-dark-bg dark:text-white">
        <h1 className="font-serif text-4xl">Collection not found</h1>
        <Link href="/collections" className="mt-6 inline-block underline">Back to collections</Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white transition-colors duration-300 dark:bg-dark-bg">
      <header className="border-b border-gray-100 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 md:py-12">
          <Link href="/collections" className="mb-6 inline-block text-sm uppercase tracking-widest text-soft-gray transition-colors hover:text-charcoal dark:text-white/70 dark:hover:text-white">
            ← All collections
          </Link>
          <h1 className="font-serif text-4xl tracking-tight text-charcoal dark:text-white md:text-6xl">{collection.title}</h1>
          <p className="mt-3 max-w-xl text-soft-gray dark:text-white/70">{collection.description}</p>
        </div>
      </header>
      <ProjectShowcase collectionTitle={collection.title} />
    </main>
  );
}
