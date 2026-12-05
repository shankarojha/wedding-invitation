import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import EnvelopeIntro from "./sections/EnvelopeIntro";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { wedding } from "./data/wedding";
import GaneshaLoader from "./components/loader/GaneshaLoader";
import BackgroundMusic from "./components/audio/BackgroundMusic";

gsap.registerPlugin(useGSAP);

const WeddingExperience = lazy(() => import("./WeddingExperience.jsx"));

function App() {
  const root = useRef(null);
  const openRef = useRef(null);
  const musicRef = useRef(null);
  const opening = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const finishLoader = useCallback(() => setLoaderDone(true), []);
  useSmoothScroll(isOpen);

  useEffect(() => {
    document.title = `${wedding.couple.bride} & ${wedding.couple.groom} · শুভ বিবাহ`;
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
          .to("[data-door-left]", { xPercent: -105, rotateY: -16, opacity: 0.85, duration: 1.1 }, 0)
          .to("[data-door-right]", { xPercent: 105, rotateY: 16, opacity: 0.85, duration: 1.1 }, 0)
          .to(".intro-card", { y: -18, opacity: 0, duration: 0.65 }, 0.45)
          .to(".intro-art", { y: 18, opacity: 0, duration: 0.65 }, 0.45)
          .to(".mandap-frame", { scale: 1.05, opacity: 0, duration: 0.6 }, 0.65)
          .to(".envelope-intro", { opacity: 0, duration: 0.45 }, 0.95);
      });
    },
    { scope: root, dependencies: [], revertOnUpdate: true },
  );

  const handleOpenInvitation = () => {
    musicRef.current?.startFromGesture();
    openRef.current?.();
  };

  return (
    <div
      className="site-root"
      ref={root}
      style={{
        "--ivory": wedding.design.ivory,
        "--ivory-soft": wedding.design.ivorySoft,
        "--ivory-card": wedding.design.ivoryCard,
        "--maroon": wedding.design.maroon,
        "--maroon-dark": wedding.design.maroonDark,
        "--maroon-light": wedding.design.maroonLight,
        "--sindoor": wedding.design.sindoor,
        "--gold": wedding.design.gold,
        "--gold-light": wedding.design.goldLight,
        "--gold-dark": wedding.design.goldDark,
        "--cream": wedding.design.cream,
        "--red": wedding.design.red,
        "--green": wedding.design.green,
        "--holud": wedding.design.holud,
        "--ink": wedding.design.ink,
        "--ink-muted": wedding.design.inkMuted,
      }}
    >
      <BackgroundMusic
        ref={musicRef}
        videoId={wedding.music.youtubeId}
        startSeconds={wedding.music.startSeconds}
        volume={wedding.music.volume}
        visible={isOpen}
      />
      {!loaderDone && <GaneshaLoader onComplete={finishLoader} />}
      {loaderDone && !isOpen && <EnvelopeIntro onOpen={handleOpenInvitation} />}
      <div className="site-world" inert={!isOpen} aria-hidden={!isOpen}>
        {isOpen && (
          <Suspense
            fallback={
              <p className="experience-loading" aria-live="polite">
                শুভ বিবাহ · Preparing the invitation…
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
