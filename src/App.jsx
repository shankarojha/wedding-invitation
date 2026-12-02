import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import EnvelopeIntro from "./sections/EnvelopeIntro";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { wedding } from "./data/wedding";
import GaneshaLoader from "./components/loader/GaneshaLoader";

gsap.registerPlugin(useGSAP);

const WeddingExperience = lazy(() => import("./WeddingExperience.jsx"));

function App() {
  const root = useRef(null);
  const openRef = useRef(null);
  const opening = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const finishLoader = useCallback(() => setLoaderDone(true), []);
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
          .to(
            "[data-letter]",
            { yPercent: -100, duration: 1.35, ease: "power2.out" },
            1.08,
          )
          .to("[data-envelope]", { y: 80, scale: 0.92, opacity: 0, duration: 0.8 }, 2.1)
          .to(".intro-copy", { y: 20, opacity: 0, duration: 0.45 }, 1.85)
          .to(".envelope-intro", { opacity: 0, duration: 0.65 }, 2.45);
      });
    },
    { scope: root, dependencies: [], revertOnUpdate: true },
  );

  return (
    <div
      className="site-root"
      ref={root}
      style={{
        "--maroon": wedding.design.maroon,
        "--maroon-dark": wedding.design.maroonDark,
        "--maroon-light": wedding.design.maroonLight,
        "--gold": wedding.design.gold,
        "--gold-light": wedding.design.goldLight,
        "--gold-dark": wedding.design.goldDark,
        "--cream": wedding.design.cream,
        "--red": wedding.design.red,
        "--green": wedding.design.green,
        "--ink": wedding.design.cream,
      }}
    >
      {!loaderDone && <GaneshaLoader onComplete={finishLoader} />}
      {loaderDone && !isOpen && <EnvelopeIntro onOpen={() => openRef.current?.()} />}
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
