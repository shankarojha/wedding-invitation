import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { GoldBorder } from "../decorations/BengaliOrnaments";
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
    const duration = reducedMotion ? 1200 : 5000;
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
          { opacity: 1, duration: 0.75, ease: "power1.out" },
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
            duration: 0.7,
            stagger: 0.06,
            ease: "power2.out",
          },
          0.1,
        )
        .fromTo(
          ".loader-gold-halo",
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
          0.8,
        )
        .fromTo(
          ".loader-white-medallion",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.85, ease: "power2.out" },
          0.9,
        )
        .fromTo(
          ".loader-ganesha",
          { clipPath: "circle(0% at 50% 50%)", scale: 0.97 },
          {
            clipPath: "circle(74% at 50% 50%)",
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
          },
          0.8,
        )
        .fromTo(
          ".loader-ganesha",
          { filter: "drop-shadow(0 0 0 rgba(213, 166, 63, 0))" },
          {
            filter: "drop-shadow(0 0 18px rgba(213, 166, 63, 0.28))",
            duration: 0.9,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
          2,
        )
        .fromTo(
          ".loader-gold-sweep",
          { xPercent: -140, opacity: 0 },
          { xPercent: 380, opacity: 0.9, duration: 1.05, ease: "power1.inOut" },
          2.3,
        )
        .fromTo(
          ".loader-names",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
          3.5,
        )
        .fromTo(
          ".loader-separator",
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.65, ease: "power2.out" },
          3.75,
        )
        .to(root.current, { opacity: 0, duration: 0.5, ease: "power1.inOut" }, 4.5);
    },
    { scope: root, dependencies: [], revertOnUpdate: true },
  );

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
            src="/images/ganesha.svg"
            alt="A detailed green illustration of Lord Ganesha surrounded by a leafy wreath"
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
        <h1 className="loader-names">
          {wedding.couple.bride} <span>&amp;</span> {wedding.couple.groom}
        </h1>
        <GoldBorder className="loader-separator" />
      </div>
    </section>
  );
}
