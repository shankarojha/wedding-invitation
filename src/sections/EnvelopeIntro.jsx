import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import AlpanaMotif from "../components/decorations/AlpanaMotif";
import { GoldBorder, KalashOrnament } from "../components/decorations/BengaliOrnaments";
import { formatDate, wedding } from "../data/wedding";
import { BrideMukut, GroomTopor, PaanLeaf } from "./BengaliMotifs";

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
        .timeline()
        .fromTo(
          "[data-envelope-ornament]",
          { autoAlpha: 0, y: 9, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.16,
            ease: "power2.out",
          },
        )
        .fromTo(
          "[data-envelope-ornament]",
          { filter: "drop-shadow(0 0 0 rgba(240, 209, 122, 0))" },
          {
            filter: "drop-shadow(0 0 7px rgba(240, 209, 122, 0.38))",
            duration: 0.65,
            stagger: 0.14,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
          0.85,
        );

      gsap.to("[data-envelope-ornament]", {
        y: -3,
        duration: 2.8,
        delay: 1.25,
        stagger: 0.18,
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
      <AlpanaMotif className="intro-alpana" color={wedding.design.red} />
      <PaanLeaf className="intro-leaf" />
      <p className="envelope-overline">Joyfully invite you to celebrate</p>
      <div className="envelope-stage" data-envelope>
        <div className="envelope-back" />
        <div className="invitation-letter" data-letter>
          <span className="letter-rule" />
          <p className="eyebrow">A Bengali wedding invitation</p>
          <p className="letter-script">With joy in our hearts</p>
          <h1>
            {wedding.couple.bride}
            <span>&</span>
            {wedding.couple.groom}
          </h1>
          <div className="envelope-crest">
            <span className="envelope-motif envelope-motif--topor" data-envelope-ornament>
              <GroomTopor />
            </span>
            <span
              className="envelope-motif envelope-motif--kalash"
              data-envelope-ornament
            >
              <KalashOrnament />
            </span>
            <span className="envelope-motif envelope-motif--mukut" data-envelope-ornament>
              <BrideMukut />
            </span>
          </div>
          <p className="letter-date">{formatDate(wedding.dates.wedding)}</p>
          <GoldBorder className="letter-bottom-border" />
        </div>
        <div className="envelope-pocket" />
        <div className="envelope-flap" data-flap />
        <span className="ribbon ribbon-horizontal" data-ribbon />
        <span className="ribbon ribbon-vertical" data-ribbon />
        <span className="ribbon-knot" data-knot aria-hidden="true" />
        <span className="envelope-seal" aria-hidden="true">
          {wedding.couple.bride[0]}
          <span>&</span>
          {wedding.couple.groom[0]}
        </span>
      </div>
      <div className="intro-copy">
        <span className="eyebrow">A little note, sealed with love</span>
        <button className="open-invitation" onClick={onOpen}>
          <span>Open your invitation</span>
          <span className="button-arrow" aria-hidden="true">
            &rarr;
          </span>
        </button>
        <span className="intro-hint">Tap to begin</span>
      </div>
      <GoldBorder className="envelope-bottom-border" />
    </dialog>
  );
}
