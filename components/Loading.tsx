"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type Props = {
  duration?: number; // milliseconds to show the loader
  onFinish?: () => void;
  sizeClass?: string; // optional Tailwind size classes for the SVG
  exitDelay?: number; // milliseconds to wait after blur before unmount
  onExit?: () => void; // optional callback when exit animation starts
};

export default function Loading({
  duration = 0,
  onFinish,
  sizeClass = "w-full h-screen",
  exitDelay = 250,
  onExit,
}: Props) {
  const [visible, setVisible] = useState(true);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const [mounted, setMounted] = useState(true);
  const startTimer = useRef<number | null>(null);
  const exitTimer = useRef<number | null>(null);
  const loadingElementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // start -> show visible; after `duration` trigger blur state (visible=false)
    startTimer.current = window.setTimeout(() => {
      setVisible(false);

      // after blur animation + exitDelay, unmount overlay and call onFinish
      exitTimer.current = window.setTimeout(() => {
        setMounted(false);
        if (onFinish) onFinish();
        if (loadingElementRef.current && exitDelay === exitTimer.current && mounted === false) {
          loadingElementRef!.current.style.display = "none";
        }
      }, exitDelay);
    }, duration);

    return () => {
      if (startTimer.current) clearTimeout(startTimer.current);
      if (exitTimer.current) clearTimeout(exitTimer.current);
    };
  }, [duration, exitDelay, mounted, onFinish]);
  // animate the circle: pulse while visible, blur and settle when not
  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;

    gsap.killTweensOf(el);

    if (visible) {
      // fade-in and grow at start, and ensure no blur
      gsap.set(el, { filter: "blur(0px)", opacity: 0, scale: 0.01, transformOrigin: "50% 50%" });
      gsap.to(el, { opacity: 1, scale: 0.5, duration: 1.5, ease: "power2.out" });
    } else {
      // animate to a blurred, softened state when hidden
      gsap.to(el, {
        scale: 1.5,
        filter: "blur(100px)",
        opacity: 0.7,
        duration: 0.6,
        ease: "power1.out",
        onComplete: () => {
          // stay in blurred state
          loadingElementRef.current?.style.setProperty("transition", "ease-out 0.5s");
          loadingElementRef.current?.style.setProperty("opacity", "0");
          loadingElementRef.current?.style.setProperty("display", "none");
          if (onExit) onExit();
        },
      });
    }

    return () => gsap.killTweensOf(el);
  }, [onExit, visible]);

//   if (!mounted) return null;

  if (!visible) {
    return (
      <div className="loadingElement fixed inset-0 bg-stone-950 flex items-center justify-center -z-1" ref={loadingElementRef}>
        <svg
          className={sizeClass}
          viewBox="0 0 800 800"
          xmlns="https://www.w3.org/2000/svg"
          role="img"
          preserveAspectRatio="xMidYMid meet"
          aria-label="Loading"
          fill="none"
        >
          <circle
            ref={circleRef}
            cx="400"
            cy="400"
            r="150"
            fill="#D6D3D1"
            className="drop-shadow-[0_0_75px_rgba(168,162,158,0.9)]"
          />
        </svg>
      </div>
    );
    }

    return (
      <div className="loadingElement fixed inset-0 bg-stone-950 flex items-center justify-center z-50" ref={loadingElementRef}>
        <svg
          className={sizeClass}
          viewBox="0 0 800 800"
          xmlns="https://www.w3.org/2000/svg"
          role="img"
          preserveAspectRatio="xMidYMid meet"
          aria-label="Loading"
          fill="none"
        >
          <circle
            ref={circleRef}
            cx="400"
            cy="400"
            r="200"
            fill="#D6D3D1"
            className="drop-shadow-[0_0_75px_rgba(168,162,158,0.8)] animate-pulse"
          />
        </svg>
      </div>
    );
}
