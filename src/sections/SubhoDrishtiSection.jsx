import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import { wedding } from "../data/wedding";
import { PaanPair } from "./BengaliMotifs";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ritual = wedding.traditions.find((tradition) => tradition.id === "drishti");

export default function SubhoDrishtiSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 72%",
          once: true,
        },
      });

      timeline
        .fromTo(
          ".paan-left",
          { xPercent: -145, rotation: -18, autoAlpha: 0 },
          {
            xPercent: 11,
            rotation: 30,
            autoAlpha: 1,
            duration: 1.25,
            ease: "power3.out",
          },
          0,
        )
        .fromTo(
          ".paan-right",
          { xPercent: 145, rotation: 18, autoAlpha: 0 },
          {
            xPercent: -11,
            rotation: -30,
            autoAlpha: 1,
            duration: 1.25,
            ease: "power3.out",
          },
          0.08,
        )
        .fromTo(
          ".subho-copy h2",
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out" },
          1.35,
        )
        .fromTo(
          ".subho-copy > p:not(.eyebrow)",
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.75, ease: "power2.out" },
          1.58,
        );
    },
    { scope: root, dependencies: [], revertOnUpdate: true },
  );

  if (!ritual) return null;

  return (
    <section
      ref={root}
      className="subho-drishti-section"
      id="subho-drishti"
      aria-labelledby="subho-drishti-title"
    >
      <div className="subho-art" aria-hidden="true">
        <span className="subho-art-ring" />
        <PaanPair className="subho-pair" />
        <span className="subho-art-caption">A first look, shared</span>
      </div>
      <div className="subho-copy">
        <p className="eyebrow">{ritual.eyebrow}</p>
        <p className="script-line">A meeting of two hearts</p>
        <h2 id="subho-drishti-title">{ritual.title}</h2>
        <p>{ritual.description}</p>
        <GoldBorder className="subho-divider" />
      </div>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
