"use client";

import { useEffect, useState } from "react";

/** Use approved Flymac footage from an environment URL or local public asset. */
const defaultVideoSrc =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_HERO_VIDEO_URL) ||
  "/hero-video.mp4";

interface HeroVideoProps {
  /** URL to the video (e.g. Cloudinary: https://res.cloudinary.com/.../video/upload/.../file.mp4) */
  src?: string;
  /** Optional poster image URL for lazy loading / fallback */
  poster?: string;
  /** Prefer not to load video on mobile for performance (shows poster or gradient) */
  disableOnMobile?: boolean;
}

export function HeroVideo({
  src = defaultVideoSrc,
  poster,
  disableOnMobile = true,
}: HeroVideoProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const shouldShowVideo =
    mounted &&
    (!disableOnMobile || !isMobile) &&
    !!src &&
    !videoError;

  return (
    <div className="hero-visual relative h-full w-full overflow-hidden">
      {shouldShowVideo ? (
        <video
          className="hero-footage absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden="true"
          onError={() => setVideoError(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <div className="hero-art-fallback absolute inset-0" aria-hidden="true">
          <div className="hero-art-grid" />
          <svg className="hero-art-path" viewBox="0 0 900 700" fill="none">
            <path d="M-50 505C134 505 99 180 312 180c167 0 116 332 306 332 145 0 138-219 320-219" stroke="currentColor" strokeWidth="2" strokeDasharray="7 12" />
            <circle cx="312" cy="180" r="8" fill="currentColor" />
            <circle cx="618" cy="512" r="8" fill="currentColor" />
            <path d="M612 512h110m-55-55v110" stroke="currentColor" strokeWidth="1" opacity=".55" />
          </svg>
          <span className="hero-art-coordinate">FPV / 01<br />POINT OF VIEW</span>
          <span className="hero-art-signal"><i /><i /><i /></span>
        </div>
      )}
      {shouldShowVideo && <div className="hero-footage-shade" aria-hidden="true" />}
    </div>
  );
}
