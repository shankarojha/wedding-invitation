import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BorKoneSvg from "./BorKoneSvg";
import GayeHoludSvg from "./GayeHoludSvg";
import MaalaBodolSvg from "./MaalaBodolSvg";
import MangalGhatSvg from "./MangalGhatSvg";
import MukutSvg from "./MukutSvg";
import SindurDaanSvg from "./SindurDaanSvg";
import SubhoDrishtiSvg from "./SubhoDrishtiSvg";
import ToporSvg from "./ToporSvg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const COMPONENTS = {
  "bor-kone": BorKoneSvg,
  "gaye-holud": GayeHoludSvg,
  "maala-bodol": MaalaBodolSvg,
  "mangal-ghat": MangalGhatSvg,
  "subho-drishti": SubhoDrishtiSvg,
  "sindur-daan": SindurDaanSvg,
  mukut: MukutSvg,
  topor: ToporSvg,
};

function animateSparkles(scope) {
  const sparkles = scope.querySelectorAll(".svg-sparkle");
  sparkles.forEach((el, i) => {
    gsap.to(el, {
      scale: 0.72,
      opacity: 0.45,
      duration: 1.3 + (i % 3) * 0.35,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.25,
      transformOrigin: "center",
    });
  });

  const petals = scope.querySelectorAll(".svg-petal");
  petals.forEach((el, i) => {
    gsap.to(el, {
      y: i % 2 === 0 ? -6 : 6,
      rotation: i % 2 === 0 ? 10 : -10,
      duration: 2.4 + (i % 3) * 0.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.2,
      transformOrigin: "center",
    });
  });
}

function animateCharacterBlink(eyes, delay, repeatDelay) {
  if (!eyes || eyes.length === 0) return;

  const tl = gsap.timeline({
    repeat: -1,
    repeatDelay,
    delay,
  });

  tl.to(eyes, {
    scaleY: 0.06,
    duration: 0.085,
    ease: "power2.in",
    transformOrigin: "50% 55%",
  }).to(eyes, {
    scaleY: 1,
    duration: 0.11,
    ease: "power2.out",
    transformOrigin: "50% 55%",
  });
}

function animateEyes(scope) {
  const brideEyes = scope.querySelectorAll(".svg-bride .svg-eye");
  const groomEyes = scope.querySelectorAll(".svg-groom .svg-eye");
  animateCharacterBlink(brideEyes, 1.1, 3.2);
  animateCharacterBlink(groomEyes, 2.2, 3.7);
}

export default function AnimatedBengaliArt({
  name,
  className = "",
  interactive = false,
  immediate = false,
  ...props
}) {
  const containerRef = useRef(null);
  const ceremonyTlRef = useRef(null);
  const SvgComponent = COMPONENTS[name];

  useGSAP(
    () => {
      const scope = containerRef.current;
      if (!scope || !SvgComponent) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      animateSparkles(scope);
      animateEyes(scope);

      const triggerConfig = immediate
        ? {}
        : {
            scrollTrigger: {
              trigger: scope,
              start: "top 85%",
              once: true,
            },
          };

      if (name === "gaye-holud") {
        const tl = gsap.timeline(triggerConfig);
        tl.fromTo(
          ".svg-holud-arm",
          { rotation: -14, svgOrigin: "358 283" },
          { rotation: 0, duration: 1.35, ease: "power2.out" },
          0.1,
        )
          .fromTo(
            ".svg-holud-bowl-hands",
            { y: 5 },
            { y: 0, duration: 1.15, ease: "power2.out" },
            0.15,
          )
          .fromTo(
            ".svg-holud-cheek-right",
            { scale: 0.45, opacity: 0.25, svgOrigin: "232 242" },
            { scale: 1, opacity: 0.92, duration: 0.85, ease: "back.out(1.6)" },
            0.85,
          )
          .to(
            ".svg-holud-arm",
            {
              rotation: -3,
              duration: 2.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "358 283",
            },
            1.5,
          )
          .to(
            ".svg-holud-bowl-hands",
            {
              y: -2,
              duration: 2.6,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
            1.5,
          )
          .to(
            ".svg-garland",
            {
              rotation: 1.6,
              duration: 2.8,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "398 272",
            },
            0.2,
          );
        ceremonyTlRef.current = tl;
      }

      if (name === "subho-drishti") {
        const tl = gsap.timeline(triggerConfig);
        tl.fromTo(
          ".svg-paan-arm-left",
          { rotation: 18, svgOrigin: "163 330" },
          { rotation: 0, duration: 1.45, ease: "power3.out" },
          0.15,
        )
          .fromTo(
            ".svg-paan-arm-right",
            { rotation: -18, svgOrigin: "249 330" },
            { rotation: 0, duration: 1.45, ease: "power3.out" },
            0.15,
          )
          .fromTo(
            ".svg-heart-accent",
            { scale: 0.4, opacity: 0, svgOrigin: "298 184" },
            { scale: 1, opacity: 1, duration: 0.85, ease: "back.out(1.8)" },
            0.95,
          )
          .to(
            ".svg-paan-arm-left",
            {
              rotation: 2.2,
              duration: 2.7,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "163 330",
            },
            1.65,
          )
          .to(
            ".svg-paan-arm-right",
            {
              rotation: -2.2,
              duration: 2.7,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "249 330",
            },
            1.65,
          )
          .to(
            ".svg-heart-accent",
            {
              y: -5,
              scale: 1.08,
              duration: 1.6,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "298 184",
            },
            1.85,
          );
        ceremonyTlRef.current = tl;
      }

      if (name === "maala-bodol") {
        const tl = gsap.timeline(triggerConfig);
        tl.fromTo(
          ".svg-bride-garland-rig",
          { rotation: 2, svgOrigin: "184 292" },
          { rotation: -6, duration: 1.3, ease: "power2.out" },
          0.1,
        )
          .fromTo(
            ".svg-groom-garland-rig",
            { rotation: -2, svgOrigin: "414 288" },
            { rotation: 6, duration: 1.3, ease: "power2.out" },
            0.1,
          )
          .fromTo(
            ".svg-heart-accent",
            { scale: 0.4, opacity: 0, y: 4, svgOrigin: "298 184" },
            { scale: 1, opacity: 1, y: 0, duration: 0.85, ease: "back.out(1.8)" },
            0.75,
          )
          .to(
            ".svg-bride-garland-rig",
            {
              rotation: 0,
              duration: 1.7,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "184 292",
            },
            1.45,
          )
          .to(
            ".svg-groom-garland-rig",
            {
              rotation: 0,
              duration: 1.7,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "414 288",
            },
            1.45,
          )
          .to(
            ".svg-heart-accent",
            {
              y: -6,
              scale: 1.09,
              duration: 1.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "298 184",
            },
            1.65,
          );
        ceremonyTlRef.current = tl;
      }

      if (name === "sindur-daan") {
        const tl = gsap.timeline(triggerConfig);
        tl.fromTo(
          ".svg-kouto-arm",
          { rotation: 5, svgOrigin: "439 284" },
          { rotation: 0, duration: 1.15, ease: "power2.out" },
          0.05,
        )
          .fromTo(
            ".svg-sindur-arm",
            { rotation: -16, svgOrigin: "358 283" },
            { rotation: 0, duration: 1.55, ease: "power2.out" },
            0.15,
          )
          .fromTo(
            ".svg-sindoor-mark",
            { scaleY: 0.2, opacity: 0.25, svgOrigin: "211 182" },
            { scaleY: 1, opacity: 1, duration: 0.9, ease: "power2.out" },
            1.0,
          )
          .fromTo(
            ".svg-heart-accent",
            { scale: 0.4, opacity: 0, svgOrigin: "294 156" },
            { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.8)" },
            1.15,
          )
          .to(
            ".svg-sindur-arm",
            {
              rotation: -2.2,
              duration: 2.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "358 283",
            },
            1.75,
          )
          .to(
            ".svg-bride-hands",
            {
              y: -1.5,
              duration: 2.8,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
            0.3,
          )
          .to(
            ".svg-heart-accent",
            {
              y: -5,
              scale: 1.09,
              duration: 1.6,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              svgOrigin: "294 156",
            },
            2.0,
          );
        ceremonyTlRef.current = tl;
      }

      if (name === "bor-kone") {
        gsap.to(".svg-bride-hands", {
          y: -1.5,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".svg-bride-head", {
          rotation: 1.3,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          svgOrigin: "220 262",
        });
        gsap.to(".svg-groom-head", {
          rotation: -1.3,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.3,
          svgOrigin: "380 258",
        });
        gsap.to(".svg-garland", {
          rotation: 1.8,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          svgOrigin: "380 274",
        });
      }

      if (name === "topor") {
        gsap.to(".svg-topor-body", {
          y: -5,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (name === "mukut") {
        gsap.to(".svg-mukut-body", {
          y: -5,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.4,
        });
      }

      if (name === "mangal-ghat") {
        gsap.to(".svg-ghat-body", {
          y: -4,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        const leaves = scope.querySelectorAll(".svg-mango-leaf");
        leaves.forEach((leaf, i) => {
          gsap.to(leaf, {
            rotation: i % 2 === 0 ? 1.8 : -1.8,
            duration: 2.4 + (i % 3) * 0.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "210 185",
          });
        });
      }
    },
    { scope: containerRef, dependencies: [name, immediate], revertOnUpdate: true },
  );

  if (!SvgComponent) return null;

  const handleReplay = () => {
    if (interactive && ceremonyTlRef.current) {
      ceremonyTlRef.current.restart();
    }
  };

  if (interactive) {
    return (
      <button
        type="button"
        ref={containerRef}
        className={`animated-svg-btn ${className}`}
        onClick={handleReplay}
        aria-label={`Replay ${name.replace("-", " ")} animation`}
        {...props}
      >
        <SvgComponent />
      </button>
    );
  }

  return (
    <div ref={containerRef} className={`animated-svg-wrap ${className}`} {...props}>
      <SvgComponent />
    </div>
  );
}
