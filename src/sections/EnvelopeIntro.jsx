import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import AlponaBorderEdge from "../components/svg/AlponaBorderEdge";
import AlponaMandalaSvg from "../components/svg/AlponaMandalaSvg";
import AnimatedBengaliArt from "../components/svg/AnimatedBengaliArt";
import { formatDate, wedding } from "../data/wedding";

export default function EnvelopeIntro({ onOpen }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => {
      if (element?.open) element.close();
    };
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".mandap-frame", { scale: 0.96, opacity: 0, duration: 0.9 })
        .from(".intro-card", { y: 24, opacity: 0, duration: 0.85 }, 0.12)
        .from(".intro-couple-wrap", { y: 24, opacity: 0, duration: 0.95 }, 0.25)
        .from(".intro-card > *", { y: 12, opacity: 0, duration: 0.55, stagger: 0.08 }, 0.45);

      gsap.to(".intro-aura, .intro-alpana", {
        rotation: 360,
        duration: 80,
        repeat: -1,
        ease: "none",
      });
    },
    { scope: dialog, dependencies: [], revertOnUpdate: true },
  );

  return (
    <dialog
      ref={dialog}
      className="envelope-intro"
      aria-label="Open the wedding invitation"
      onCancel={(event) => {
        event.preventDefault();
        onOpen();
      }}
    >
      <div className="intro-wash" aria-hidden="true" />
      <AlponaMandalaSvg
        className="intro-alpana"
        color="rgba(255, 253, 248, 0.9)"
        accent="#C9181E"
      />
      <div className="mandap-frame" data-opening aria-hidden="true">
        <span className="mandap-pillar mandap-pillar--left" />
        <span className="mandap-pillar mandap-pillar--right" />
        <span className="mandap-canopy" />
        <span className="mandap-door mandap-door--left" data-door-left />
        <span className="mandap-door mandap-door--right" data-door-right />
      </div>

      <main className="intro-scene" data-folio>
        <section className="intro-card" aria-labelledby="intro-names">
          <p className="intro-kicker">With the blessings of our families</p>
          <span className="intro-shubh">{wedding.content.bengaliBlessing}</span>
          <h1 className="intro-names" id="intro-names">
            <span>{wedding.couple.bride}</span>
            <i>&amp;</i>
            <span>{wedding.couple.groom}</span>
          </h1>
          <span className="intro-divider" aria-hidden="true" />
          <p className="intro-invitation">
            invite you to share in the joy of their wedding
          </p>
          <time className="intro-date" dateTime={wedding.dates.wedding}>
            {formatDate(wedding.dates.wedding)}
          </time>
          <button type="button" className="open-invitation" onClick={onOpen}>
            <span>Open Invitation</span>
            <span className="button-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </section>

        <div className="intro-art" aria-hidden="true">
          <span className="intro-aura intro-aura--outer" />
          <span className="intro-aura intro-aura--inner" />
          <span className="intro-arch" />
          <div className="intro-couple-wrap">
            <AnimatedBengaliArt name="bor-kone" className="intro-couple" immediate />
          </div>
          <span className="intro-art-caption">
            বর ও কনে · {wedding.couple.groom} &amp; {wedding.couple.bride}
          </span>
        </div>
      </main>
      <AlponaBorderEdge
        className="envelope-bottom-border"
        color="rgba(255, 253, 248, 0.82)"
      />
    </dialog>
  );
}
