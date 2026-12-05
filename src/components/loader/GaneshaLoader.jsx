import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import AlponaBorderEdge from "../svg/AlponaBorderEdge";
import { wedding } from "../../data/wedding";

gsap.registerPlugin(useGSAP);

const LOADER_STARTED_AT = performance.now();
let loaderFinishedForPage = false;

export default function GaneshaLoader({ onComplete }) {
  const root = useRef(null);

  useEffect(() => {
    if (loaderFinishedForPage) {
      onComplete();
      return undefined;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 900 : 2800;
    const remaining = Math.max(0, duration - (performance.now() - LOADER_STARTED_AT));
    const timer = window.setTimeout(() => {
      loaderFinishedForPage = true;
      onComplete();
    }, remaining);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const timeline = gsap.timeline();
      timeline
        .fromTo(
          root.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: "power1.out" },
          0,
        )
        .fromTo(
          ".loader-frame path",
          {
            strokeDasharray: (index, element) => element.getTotalLength(),
            strokeDashoffset: (index, element) => element.getTotalLength(),
          },
          {
            strokeDashoffset: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: "power2.out",
          },
          0.08,
        )
        .fromTo(
          ".loader-gold-halo",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" },
          0.25,
        )
        .fromTo(
          ".loader-white-medallion",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
          0.3,
        )
        .fromTo(
          ".loader-ganesha",
          { clipPath: "circle(0% at 50% 50%)", scale: 0.96 },
          {
            clipPath: "circle(74% at 50% 50%)",
            scale: 1,
            duration: 0.85,
            ease: "power2.out",
          },
          0.35,
        )
        .fromTo(
          ".loader-gold-sweep",
          { xPercent: -140, opacity: 0 },
          { xPercent: 360, opacity: 0.85, duration: 0.85, ease: "power1.inOut" },
          1.15,
        )
        .fromTo(
          ".loader-names",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
          1.45,
        )
        .fromTo(
          ".loader-separator",
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.45, ease: "power2.out" },
          1.6,
        )
        .to(root.current, { opacity: 0, duration: 0.4, ease: "power1.inOut" }, 2.4);
    },
    { scope: root, dependencies: [], revertOnUpdate: true },
  );

  const handleSkip = () => {
    loaderFinishedForPage = true;
    onComplete();
  };

  return (
    <section
      ref={root}
      className="ganesha-loader"
      aria-label="Wedding invitation welcome"
    >
      <div className="loader-texture" aria-hidden="true" />
      <svg
        className="loader-frame"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M3 22V3H22M78 3H97V22M97 78V97H78M22 97H3V78" />
        <path d="M5 25V5H25M75 5H95V25M95 75V95H75M25 95H5V75" />
      </svg>
      <div className="loader-center">
        <div className="loader-art-wrap">
          <span className="loader-gold-halo" aria-hidden="true" />
          <span className="loader-white-medallion" aria-hidden="true" />
          <img
            className="loader-ganesha"
            src="/images/ganesha-transparent.svg"
            alt="Lord Ganesha blessing the wedding"
            width="340"
            height="340"
            fetchPriority="high"
            decoding="async"
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
          <span className="loader-gold-sweep" aria-hidden="true" />
        </div>
        <p className="loader-shubho">{wedding.content.bengaliBlessing}</p>
        <h1 className="loader-names">
          {wedding.couple.bride} <span>&amp;</span> {wedding.couple.groom}
        </h1>
        <AlponaBorderEdge className="loader-separator" color="var(--gold-light)" />
        <button type="button" className="loader-skip" onClick={handleSkip}>
          Continue
        </button>
      </div>
    </section>
  );
}
