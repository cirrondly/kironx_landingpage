"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InstallButton } from "./InstallButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function StackScroll({
  className = "",
}: {
  className?: string;
}) {
  const introRef = useRef<HTMLDivElement>(null);
  const kironRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const uniformBoxClasses =
    "w-[clamp(140px,28vw,320px)] flex items-center justify-center overflow-hidden";

  useLayoutEffect(() => {
    let ctx: gsap.Context | null = null;
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        // Parallax-like scroll animations for intro elements
        try {
          const vh = window.innerHeight || 800;
          const isMobile = window.matchMedia
            ? window.matchMedia("(max-width: 640px)").matches
            : window.innerWidth <= 640;

          const multipliers = isMobile
            ? { kiron: 0.2, today: 1.2, chat: 1.1, suggestion: 1.4 }
            : { kiron: 1.3, today: 0.9, chat: 1.2, suggestion: 1.7 };

          const distances = {
            kiron: vh * multipliers.kiron,
            today: vh * multipliers.today,
            chat: vh * multipliers.chat,
            suggestion: vh * multipliers.suggestion,
          };

          const startY = vh * (isMobile ? 1.0 : 1.7); // start off-screen below

          const rotations = {
            today: { from: 15, to: -10 },
            chat: { from: -15, to: 10 },
            suggestion: { from: 10, to: -12 },
          };

          const createAnim = (
            el: HTMLElement | null,
            distance: number,
            rotFrom = 0,
            rotTo = 0
          ) => {
            if (!el) return;
            gsap.fromTo(
              el,
              { y: startY, rotation: rotFrom },
              {
                y: -distance,
                rotation: rotTo,
                ease: "none",
                scrollTrigger: {
                  trigger: introRef.current,
                  start: "top bottom",
                  end: () => `+=${vh * 2}`,
                  scrub: true,
                },
              }
            );
          };

          createAnim(kironRef.current, distances.kiron, 0, 0);
          createAnim(
            todayRef.current,
            distances.today,
            rotations.today.from,
            rotations.today.to
          );
          createAnim(
            chatRef.current,
            distances.chat,
            rotations.chat.from,
            rotations.chat.to
          );
          createAnim(
            suggestionRef.current,
            distances.suggestion,
            rotations.suggestion.from,
            rotations.suggestion.to
          );
        } catch (e) {
          console.error("Error setting up scroll animations:", e);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  const onClick = () =>
    window.open(
      "https://chromewebstore.google.com/detail/kironx-%E2%80%93-organic-growth-i/iighilamljdlogkncpanefijgbhnbdaf?hl=en-GB&utm_source=ext_sidebar",
      "_blank",
      "noopener,noreferrer"
    );

  return (
    <div className={"relative w-full bg-stone-300" + className}>
      <div
        className="h-screen sticky top-0 z-10 bg-linear-to-b from-[#c4c2c0] to-stone-300"
        ref={introRef}
      >
        <h1
          className="tracking-tighter font-extrabold text-stone-300  select-none"
          style={{
            position: "absolute",
            top: "-14vh",
            bottom: "auto",
            left: "50%",
            transform: "translateX(-52%) translateZ(0)",
            height: "60%",
            overflow: "hidden",
            fontSize: "30vw",
            lineHeight: "32vw",
            color: "#d6d3d1",
            textShadow: `-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000`,
          }}
        >
          KIRONX
        </h1>

        <div
          ref={kironRef}
          style={{ top: "-10%", left: "50%", transform: "translateX(-50%)" }}
          className="bg-[#d9d9d9] w-60 h-60 rounded-full flex items-center justify-center mb-8 relative overflow-hidden border-8 border-stone-50"
        >
          <Image
            src="/kironx.png"
            alt="KironX logo"
            width={523}
            height={523}
            className="w-28 h-auto"
            priority
          />
        </div>

        <div
          ref={todayRef}
          className="absolute"
          style={{
            bottom: "-20%",
            left: "60%",
            background: "#f9f9f9",
            borderRadius: "22px",
            padding: "10px",
            border: "0.5px solid black",
            transform: "rotate(15deg) translateX(-50%)",
            boxShadow: "2px 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <div className={uniformBoxClasses}>
            <Image
              src="/today.png"
              alt="KironX: Today's plan"
              width={919}
              height={1863}
              className="w-full h-full object-contain block"
              loading="lazy"
              quality={70}
            />
          </div>
        </div>
        <div
          ref={chatRef}
          className="absolute"
          style={{
            bottom: "-20%",
            left: "30%",
            background: "#f9f9f9",
            borderRadius: "22px",
            padding: "10px",
            border: "0.5px solid black",
            transform: "rotate(-15deg) translateX(-50%)",
            boxShadow: "2px 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <div className={uniformBoxClasses}>
            <Image
              src="/chatidea.png"
              alt="KironX: Chat ideas"
              width={934}
              height={1859}
              className="w-full h-full object-contain block"
              loading="lazy"
              quality={70}
            />
          </div>
        </div>
        <div
          ref={suggestionRef}
          className="absolute z-20"
          style={{
            bottom: "-20%",
            background: "#f9f9f9",
            borderRadius: "22px",
            padding: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            border: "0.5px solid black",
            transformOrigin: "center",
            boxShadow: "2px 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <div className={uniformBoxClasses}>
            <Image
              src="/suggestion.png"
              alt="KironX: Suggestions"
              width={927}
              height={1864}
              className="w-full h-full object-contain block"
              loading="lazy"
              quality={70}
            />
          </div>
        </div>
      </div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
        <InstallButton onClick={onClick} />
      </div>
    </div>
  );
}
