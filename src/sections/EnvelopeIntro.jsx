import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import AlpanaMotif from "../components/decorations/AlpanaMotif";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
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
        .from(".mandap-frame", { scale: 0.96, opacity: 0, duration: 1.2 })
        .from(".intro-card", { y: 30, opacity: 0, duration: 1 }, 0.18)
        .from(".intro-couple", { x: 32, opacity: 0, duration: 1.25 }, 0.4)
        .from(".intro-card > *", { y: 14, opacity: 0, duration: 0.65, stagger: 0.1 }, 0.68);

      gsap.to(".intro-aura", {
        rotation: 360,
        duration: 60,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".intro-couple", {
        y: -7,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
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
      <AlpanaMotif className="intro-alpana" color={wedding.design.gold} />
      <div className="mandap-frame" data-opening aria-hidden="true">
        <span className="mandap-pillar mandap-pillar--left" />
        <span className="mandap-pillar mandap-pillar--right" />
        <span className="mandap-canopy" />
        <span className="mandap-door mandap-door--left" data-door-left />
        <span className="mandap-door mandap-door--right" data-door-right />
        <span className="mandap-chain mandap-chain--one">◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆</span>
        <span className="mandap-chain mandap-chain--two">◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆ ◆</span>
      </div>

      <main className="intro-scene" data-folio>
        <section className="intro-card" aria-labelledby="intro-names">
          <p className="intro-kicker">With the blessings of our families</p>
          <span className="intro-shubh">শুভ বিবাহ</span>
          <h1 className="intro-names" id="intro-names">
            <span>{wedding.couple.bride}</span>
            <i>&amp;</i>
            <span>{wedding.couple.groom}</span>
          </h1>
          <GoldBorder className="intro-divider" />
          <p className="intro-invitation">invite you to share in the joy of their wedding</p>
          <time className="intro-date" dateTime={wedding.dates.wedding}>
            {formatDate(wedding.dates.wedding)}
          </time>
          <button className="open-invitation" onClick={onOpen}>
            <span>Enter the celebration</span>
            <span className="button-arrow" aria-hidden="true">↗</span>
          </button>
          <span className="intro-hint">A Bengali wedding celebration</span>
        </section>

        <div className="intro-art" aria-hidden="true">
          <span className="intro-aura intro-aura--outer" />
          <span className="intro-aura intro-aura--inner" />
          <span className="intro-arch" />
          <img
            className="intro-couple"
            src="/images/bor-kone.svg"
            alt=""
            width="600"
            height="580"
          />
          <span className="intro-art-caption">Together, with love</span>
        </div>
      </main>
      <GoldBorder className="envelope-bottom-border" />
    </dialog>
  );
}
