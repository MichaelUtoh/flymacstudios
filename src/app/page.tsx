import type { Metadata } from "next";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { EquipmentExperience } from "@/components/EquipmentExperience";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Flymac Studios | FPV stories in motion",
  description:
    "Flymac Studios creates cinematic FPV drone films for places, events, and ideas in motion.",
};

const disciplines = ["Property", "Events", "Cinematic", "Experimental"];

export default function HomePage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <section className="hero-section" aria-labelledby="hero-headline">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> FPV / AERIAL STORYTELLING</p>
            <h1 id="hero-headline" className="display-type hero-title">
              BEYOND<br />THE <span>FRAME.</span>
            </h1>
            <div className="hero-bottomline">
              <p>First-person flight.<br />Stories with a different point of view.</p>
              <a className="text-link" href="#work">Explore the work <span aria-hidden="true">↘</span></a>
            </div>
          </div>
          <div className="hero-media-wrap">
            <HeroVideo disableOnMobile />
            <div className="hero-media-index" aria-hidden="true"><span>FM—01</span><span>FPV / MOTION STUDY</span></div>
            <div className="hero-media-caption"><span>LIVE TO TELL STORIES</span><span className="caption-mark">↗</span></div>
          </div>
          <a className="scroll-cue" href="#work"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section section-pad" id="work" aria-labelledby="work-heading">
          <div className="section-heading scroll-reveal">
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2 id="work-heading" className="display-type">MADE TO<br /><span>MOVE.</span></h2>
            <p className="section-intro">A collection of perspectives shaped by place, people, and motion.</p>
          </div>
          <div className="work-coming-soon scroll-reveal">
            <div className="work-signal" aria-hidden="true"><span /><span /><span /><span /></div>
            <p className="eyebrow">SELECTED WORK / COMING SOON</p>
            <p className="coming-title">The next frame<br />is taking shape<span className="acid-mark">.</span></p>
            <p className="coming-copy">Selected films will land here soon. Until then, explore the work by discipline.</p>
            <Link href="/collections" className="text-link">Browse disciplines <span aria-hidden="true">↗</span></Link>
            <span className="work-coordinate" aria-hidden="true">FLYMAC STUDIOS<br />COMING SOON</span>
          </div>
          <div className="discipline-row scroll-reveal" aria-label="Creative disciplines">
            {disciplines.map((discipline, index) => (
              <Link href="/collections" className="discipline-item" key={discipline}>
                <span className="discipline-number">0{index + 1}</span>
                <span>{discipline}</span>
                <span className="discipline-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="manifesto-section" aria-labelledby="manifesto-heading">
          <p className="eyebrow">02 / THE POV</p>
          <h2 id="manifesto-heading" className="manifesto-copy scroll-reveal">A different angle<br />changes <span>everything.</span></h2>
          <div className="manifesto-meta"><span>FLYMAC STUDIOS</span><span>LIVE TO TELL STORIES</span><span>FPV · FILM · FEELING</span></div>
          <svg className="flight-line" viewBox="0 0 1280 250" fill="none" aria-hidden="true">
            <path d="M-12 172C174 172 141 46 322 46c152 0 93 158 266 158 180 0 114-113 292-113 136 0 128 98 257 98 76 0 115-34 155-82" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 10" />
            <circle cx="322" cy="46" r="5" fill="currentColor" /><circle cx="880" cy="91" r="5" fill="currentColor" />
          </svg>
        </section>

        <section className="about-section section-pad" id="about" aria-labelledby="about-heading">
          <div className="about-art scroll-reveal" aria-label="Graphic illustration of FPV goggles">
            <div className="goggle-orbit orbit-one" /><div className="goggle-orbit orbit-two" />
            <svg className="goggles-graphic" viewBox="0 0 600 360" fill="none" role="img" aria-labelledby="goggles-title">
              <title id="goggles-title">An abstract illustration of FPV goggles</title>
              <path d="M91 111c45-32 107-46 209-46s164 14 209 46l41 33-21 130c-7 41-44 70-86 70h-69c-30 0-57-15-72-41l-2-4-2 4c-15 26-42 41-72 41h-69c-42 0-79-29-86-70L50 144l41-33Z" stroke="currentColor" strokeWidth="3" />
              <path d="M119 143c35-17 78-26 132-26h17v120c-17 23-38 34-65 34h-52c-27 0-45-18-50-47l-12-66 30-15Zm362 0c-35-17-78-26-132-26h-17v120c17 23 38 34 65 34h52c27 0 45-18 50-47l12-66-30-15Z" stroke="currentColor" strokeWidth="3" />
              <path d="M268 117h64M71 154l-24-22m482 22 24-22M104 111l-25-31m417 31 25-31" stroke="currentColor" strokeWidth="3" />
              <path d="M144 169c31-12 67-18 108-18m204 18c-31-12-67-18-108-18" stroke="var(--acid)" strokeWidth="8" strokeLinecap="round" />
            </svg>
            <span className="art-label art-label-top">FPV / FIELD OF VIEW</span>
            <span className="art-label art-label-bottom">SEE DIFFERENTLY ↗</span>
          </div>
          <div className="about-copy scroll-reveal">
            <p className="eyebrow">03 / ABOUT THE PILOT</p>
            <h2 id="about-heading" className="display-type">FLY THE<br /><span>FEELING.</span></h2>
            <p>Flymac Studios is an FPV drone pilot and filmmaking practice focused on capturing places and moments from a different perspective.</p>
            <p className="about-note">A personal portrait and more of the story are coming soon.</p>
            <a className="text-link" href="#contact">Start a conversation <span aria-hidden="true">↘</span></a>
          </div>
        </section>

        <section className="gear-section section-pad" id="gear" aria-labelledby="gear-heading">
          <div className="gear-heading">
            <div><p className="eyebrow">04 / BEHIND THE FLIGHT</p><h2 id="gear-heading" className="display-type">TOOLS OF<br /><span>THE TRADE.</span></h2></div>
            <p className="section-intro">Rotate the aircraft and camera studies to explore the tools behind each perspective.</p>
          </div>
          <EquipmentExperience />
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="contact-topline"><p className="eyebrow">05 / YOUR NEXT PROJECT</p><span>FPV FILMMAKING · PROJECT ENQUIRIES</span></div>
          <h2 id="contact-heading" className="display-type contact-title scroll-reveal">LET&apos;S MAKE<br /><span>SOMETHING MOVE.</span></h2>
          <div className="contact-bottomline">
            <p>Have a place, event, or idea you want to see differently?</p>
            <div className="contact-methods" aria-label="Contact by phone or WhatsApp">
              <a className="contact-method" href="tel:+2348180095009">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.1 3.8 9.4 3.3l2 4.8-2.1 1.4a14.1 14.1 0 0 0 5.2 5.2l1.4-2.1 4.8 2-.5 2.3a3 3 0 0 1-3.2 2.3A16.7 16.7 0 0 1 4.8 7a3 3 0 0 1 2.3-3.2Z" /></svg>
                +234 818 009 5009
              </a>
              <a className="contact-method" href="https://wa.me/2348180095009" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4l-4.6 1.2 1.2-4.5a8.4 8.4 0 1 1 15.8-4.1Z" /><path d="M9 8.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.3 1 2.7 1.1 2.9c.2.2 2 3.1 4.8 4.2 2.4.9 2.9.7 3.4.6.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.1-1.4-.1-.1-.3-.2-.6-.4l-1.9-.9c-.3-.1-.5-.2-.7.2l-.9 1.1c-.2.2-.3.3-.6.1a7.5 7.5 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5L9 8.1Z" /></svg>
                +234 818 009 5009
              </a>
            </div>
            <a href="https://instagram.com/_slyPapi" target="_blank" rel="noopener noreferrer" className="contact-cta">GET IN TOUCH <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
