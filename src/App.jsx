import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import EnvelopeIntro from "./sections/EnvelopeIntro";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { wedding } from "./data/wedding";

gsap.registerPlugin(useGSAP);

const WeddingExperience = lazy(() => import("./WeddingExperience.jsx"));

function App() {
  const root = useRef(null);
  const openRef = useRef(null);
  const opening = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  useSmoothScroll(isOpen);

  useEffect(() => {
    document.title = `${wedding.couple.bride} & ${wedding.couple.groom} - Wedding Invitation`;
  }, []);

  useGSAP(
    (_, contextSafe) => {
      openRef.current = contextSafe(() => {
        if (opening.current) return;
        opening.current = true;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setIsOpen(true);
          return;
        }

        const timeline = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          onComplete: () => setIsOpen(true),
        });
        timeline
          .to("[data-ribbon]", { scale: 0, opacity: 0, duration: 0.55, stagger: 0.04 }, 0)
          .to("[data-knot]", { scale: 0.2, rotation: 120, opacity: 0, duration: 0.45 }, 0)
          .to(
            "[data-flap]",
            { rotateX: -168, duration: 0.85, ease: "power2.inOut" },
            0.32,
          )
          .to("[data-letter]", { y: -112, duration: 0.95, ease: "power2.out" }, 0.8)
          .to("[data-envelope]", { y: 80, scale: 0.92, opacity: 0, duration: 0.8 }, 1.4)
          .to(".intro-copy", { y: 20, opacity: 0, duration: 0.45 }, 1.38)
          .to(".envelope-intro", { opacity: 0, duration: 0.65 }, 1.8);
      });
    },
    { scope: root, dependencies: [], revertOnUpdate: true },
  );

  return (
    <div
      className="site-root"
      ref={root}
      style={{
        "--paper": wedding.design.paper,
        "--paper-light": wedding.design.paperLight,
        "--aged-paper": wedding.design.agedPaper,
        "--red": wedding.design.red,
        "--burgundy": wedding.design.burgundy,
        "--gold": wedding.design.gold,
        "--sage": wedding.design.sage,
        "--ink": wedding.design.ink,
      }}
    >
      {!isOpen && <EnvelopeIntro onOpen={() => openRef.current?.()} />}
      <div className="site-world" inert={!isOpen} aria-hidden={!isOpen}>
        {isOpen && (
          <Suspense
            fallback={
              <p className="experience-loading" aria-live="polite">
                Preparing the celebration
              </p>
            }
          >
            <WeddingExperience />
          </Suspense>
        )}
      </div>
    </div>
  );
}

export default App;
