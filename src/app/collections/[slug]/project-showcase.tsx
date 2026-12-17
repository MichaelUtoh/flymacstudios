import Link from "next/link";

export default function ProjectShowcase({ collectionTitle }: { collectionTitle: string }) {
  return (
    <section className="discipline-empty" aria-label={`${collectionTitle} projects`}>
      <div className="empty-flight-mark" aria-hidden="true"><span /><span /><span /></div>
      <p className="eyebrow">DISCIPLINE / FILMS COMING SOON</p>
      <h2>Work in motion<span className="acid-mark">.</span></h2>
      <p>Films in this discipline will appear here as new work is ready to share.</p>
      <Link href="/#contact" className="text-link">Talk about a project <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
