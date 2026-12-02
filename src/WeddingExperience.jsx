import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SiteNav from "./components/layout/SiteNav";
import HeroSection from "./sections/HeroSection";
import InvitationSection from "./sections/InvitationSection";
import TraditionsSection from "./sections/TraditionsSection";
import SubhoDrishtiSection from "./sections/SubhoDrishtiSection";
import CelebrationsSection from "./sections/CelebrationsSection";
import CoupleSection from "./sections/CoupleSection";
import VenueSection from "./sections/VenueSection";
import GallerySection from "./sections/GallerySection";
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
        { y: 28, opacity: 0.4 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.15,
        },
      );

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 28, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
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
              duration: 1.8,
              ease: "power1.out",
              scrollTrigger: {
                trigger: shape.closest(".ritual-artwork"),
                start: "top 82%",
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
        <SubhoDrishtiSection />
        <CelebrationsSection />
        <CoupleSection />
        <VenueSection />
        <GallerySection />
        <ClosingSection />
      </main>
    </div>
  );
}
