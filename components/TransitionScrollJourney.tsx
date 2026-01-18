"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type TransitionScrollJourneyProps = {
  /** CSS selector for the wrapper whose background/text color transitions. */
  wrapperSelector?: string;
  /** Element id for the journey section. */
  id?: string;
};

export function TransitionScrollJourney({
  wrapperSelector = "#landing-wrapper",
  id = "journey",
}: TransitionScrollJourneyProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<SVGCircleElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const ball = ballRef.current;
    const wrapper = document.querySelector(wrapperSelector) as HTMLElement | null;

    if (!section || !ball || !wrapper) return;

    const ctx = gsap.context(() => {
      // Ensure initial state (use inline styles so GSAP can tween cleanly).
      gsap.set(wrapper, { backgroundColor: "#000000", color: "#FFFFFF" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Background and inherited text color transition.
      tl.to(
        wrapper,
        {
          backgroundColor: "#F1F1F1",
          color: "#0B0B0B",
          ease: "none",
        },
        0
      );

      // Ball grows from indicator-sized to big "clarity" reveal.
      tl.fromTo(
        ball,
        { attr: { r: 6 } },
        {
          attr: { r: 200 },
          ease: "none",
        },
        0
      );

      // Optional: soften the line as we approach light mode.
      tl.to(
        "#journey-line",
        {
          opacity: 0.7,
          ease: "none",
        },
        0
      );
    }, section);

    return () => ctx.revert();
  }, [wrapperSelector]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative w-full"
      aria-label="From darkness to clarity journey"
    >
      {/* This section is intentionally tall to give the ScrollTrigger room */}
      <div className="relative mx-auto w-full max-w-6xl px-6" style={{ height: "220vh" }}>
        {/* Sticky stage */}
        <div className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden">
          <div className="relative w-full">
            {/* SVG spine */}
            <div className="absolute left-1/2 top-0 h-full -translate-x-1/2">
              <svg
                className="h-svh w-55"
                viewBox="0 0 220 1200"
                fill="none"
                aria-hidden
              >
                <defs>
                  <linearGradient id="journeyStroke" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="currentColor" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.5" />
                  </linearGradient>
                  <filter id="journeyGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Line */}
                <path
                  id="journey-line"
                  d="M110 0 L110 1200"
                  stroke="url(#journeyStroke)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  opacity="0.9"
                />

                {/* Ball at top, grows with scroll */}
                <circle
                  ref={ballRef}
                  cx="110"
                  cy="120"
                  r="6"
                  fill="currentColor"
                  filter="url(#journeyGlow)"
                  opacity="0.95"
                />
              </svg>
            </div>

            {/* Steps */}
            <div className="relative mx-auto grid max-w-5xl grid-rows-3 gap-10 py-16 md:py-24">
              <div className="story-step row-start-1 flex w-full items-start justify-center">
                <div className="max-w-xl rounded-2xl border border-white/10 bg-black/30 p-7 backdrop-blur-md">
                  <p className="text-xs font-semibold tracking-wide text-white/70">Step 01</p>
                  <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                    Lost in the noise.
                  </h2>
                  <p className="mt-4 text-pretty text-white/75">
                    You post, refresh, and hope. The algorithm changes again. Your time disappears.
                  </p>
                </div>
              </div>

              <div className="story-step row-start-2 flex w-full items-center justify-center">
                <div className="max-w-xl rounded-2xl border border-black/10 bg-white/10 p-7 backdrop-blur-md">
                  <p className="text-xs font-semibold tracking-wide opacity-70">Step 02</p>
                  <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-current md:text-5xl">
                    The Burnout.
                  </h2>
                  <p className="mt-4 text-pretty opacity-80">
                    Endless drafts. Forced consistency. Engagement that never compounds.
                  </p>
                </div>
              </div>

              <div className="story-step row-start-3 flex w-full items-end justify-center pb-10">
                <div className="max-w-xl rounded-2xl border border-black/10 bg-white/70 p-7 text-black shadow-sm">
                  <p className="text-xs font-semibold tracking-wide text-black/60">Step 03</p>
                  <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-black md:text-5xl">
                    KironX brings clarity.
                  </h2>
                  <p className="mt-4 text-pretty text-black/70">
                    Know who to engage with, what to say, and when to show up—without posting more.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider to make the connection feel continuous */}
      <div className="h-px w-full bg-transparent" />
    </section>
  );
}
