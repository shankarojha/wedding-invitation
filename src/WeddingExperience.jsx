import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SiteNav from "./components/layout/SiteNav";
import HeroSection from "./sections/HeroSection";
import InvitationSection from "./sections/InvitationSection";
import TraditionsSection from "./sections/TraditionsSection";
import CelebrationsSection from "./sections/CelebrationsSection";
import VenueSection from "./sections/VenueSection";
import ClosingSection from "./sections/ClosingSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function WeddingExperience() {
  const root = useRef(null);

  useEffect(() => {
    document.getElementById("hero-title")?.focus({ preventScroll: true });
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        "[data-hero-line]",
        { y: 24, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.1,
        },
      );

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.matchMedia().add("(min-width: 800px)", () => {
        gsap.utils.toArray("[data-parallax]").forEach((element) => {
          const strength = Number(element.dataset.parallax) || 0.06;
          gsap.to(element, {
            yPercent: -strength * 100,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        });
      });

      gsap.to(".alpona-mandala-svg", {
        rotation: 360,
        duration: 95,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center",
      });

      gsap.utils
        .toArray(".ritual-artwork path, .ritual-artwork circle")
        .forEach((shape) => {
          if (typeof shape.getTotalLength !== "function") return;
          const length = shape.getTotalLength();
          gsap.fromTo(
            shape,
            { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              duration: 1.5,
              ease: "power1.out",
              scrollTrigger: {
                trigger: shape.closest(".ritual-artwork"),
                start: "top 84%",
                once: true,
              },
            },
          );
        });
    },
    { scope: root, dependencies: [], revertOnUpdate: true },
  );

  return (
    <div ref={root}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteNav />
      <main id="main-content">
        <HeroSection />
        <InvitationSection />
        <TraditionsSection />
        <CelebrationsSection />
        <VenueSection />
        <ClosingSection />
      </main>
    </div>
  );
}
