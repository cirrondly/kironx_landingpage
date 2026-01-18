"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Lenis from "lenis";
import { X as XIcon } from "lucide-react";
import TubeTextAnimation from "./TubeTextAnimation";
import {useTranslations} from 'next-intl';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export function ScrollJourney() {
  const t = useTranslations();
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<SVGCircleElement>(null);
  const ballWrapperRef = useRef<SVGGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const step4Ref = useRef<HTMLDivElement>(null);
  const helixScrollRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const lenis = new Lenis({
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      const path = pathRef.current;
      const ball = ballRef.current;
      const ballWrapper = ballWrapperRef.current;
      const wrapper = wrapperRef.current;
      const group = groupRef.current;
      const step4 = step4Ref.current;

      if (!path || !ball || !ballWrapper || !wrapper || !group) return;

      const svgWidth = 1886;
      const topOffsetPx = 100;

      const updateCameraFollow = () => {
        const ballY = gsap.getProperty(ballWrapper, "y") as number;
        const scale = window.innerWidth / svgWidth;
        const naturalScreenY = ballY * scale;

        const ballRadius = Number(ball.getAttribute("r") ?? 0);
        const radiusPx = ballRadius * scale;
        const minScreenY = topOffsetPx + radiusPx;
        const viewportCenter = window.innerHeight / 2;

        let targetScreenY = naturalScreenY;
        if (naturalScreenY < minScreenY) {
          targetScreenY = minScreenY;
        } else if (naturalScreenY > viewportCenter) {
          targetScreenY = viewportCenter;
        }

        const targetGroupY = targetScreenY / scale - ballY;
        gsap.set(group, { y: targetGroupY });
      };

      gsap.set(ballWrapper, {
        motionPath: {
          path: path,
          align: path,
          alignOrigin: [0.5, 0.5],
          start: 0,
          end: 0,
        },
      });
      updateCameraFollow();

      let isMouseInteractionEnabled = true;
      const xTo = gsap.quickTo(ball, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(ball, "y", { duration: 0.5, ease: "power3" });

      const handleMouseMove = (e: MouseEvent) => {
        if (!isMouseInteractionEnabled) return;
        if (!pathRef.current || !ballWrapper) return;

        const svg = pathRef.current.ownerSVGElement;
        if (!svg) return;

        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;

        const wrapperCTM = ballWrapper.getScreenCTM();
        if (!wrapperCTM) return;

        const pt = svg.createSVGPoint();
        pt.x = 0;
        pt.y = 0;
        const wrapperScreenPos = pt.matrixTransform(wrapperCTM);
        const wrapperScreenX = wrapperScreenPos.x;
        const wrapperScreenY = wrapperScreenPos.y;

        let screenDx, screenDy;

        const sections = document.querySelectorAll(".story-section");
        let activeSection = null;

        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          const sectionCenterX = rect.left + rect.width / 2;
          const sectionCenterY = rect.top + rect.height / 2;

          const dist = Math.hypot(
            e.clientX - sectionCenterX,
            e.clientY - sectionCenterY
          );

          if (dist < 200) {
            activeSection = { x: sectionCenterX, y: sectionCenterY };
            break;
          }
        }

        if (activeSection) {
          screenDx = activeSection.x - wrapperScreenX;
          screenDy = activeSection.y - wrapperScreenY;
        } else {
          screenDx = (e.clientX - cx) * 0.3;
          screenDy = (e.clientY - cy) * 0.3;
        }

        const svgCTM = svg.getScreenCTM();
        if (svgCTM) {
          const inverseCtm = svgCTM.inverse();
          const svgDx = screenDx * inverseCtm.a + screenDy * inverseCtm.c;
          const svgDy = screenDx * inverseCtm.b + screenDy * inverseCtm.d;

          xTo(svgDx);
          yTo(svgDy);
        }
      };

      window.addEventListener("mousemove", handleMouseMove);

      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      tl.to(
        path,
        {
          strokeDashoffset: 0,
          ease: "none",
          duration: 1,
        },
        0
      );

      tl.to(
        path,
        {
          attr: { "stroke-width": 500 },
          duration: 0.15,
          ease: "power2.out",
        },
        0
      );

      tl.to(
        ball,
        {
          attr: { r: 200 },
          duration: 0.05,
          ease: "power2.out",
        },
        0
      );

      tl.to(
        ballWrapper,
        {
          motionPath: {
            path: path,
            align: path,
            alignOrigin: [0.5, 0.5],
            start: 0,
            end: 1,
          },
          ease: "none",
          duration: 1,
          onUpdate: updateCameraFollow,
        },
        0
      );
      const sections = gsap.utils.toArray(".story-section") as HTMLElement[];

      const growStartOffsetPx = -0;
      const growDurationPx = 100;
      const growArcPath = "M0 0 Q 160 160 0 360";
      const growTrigger = step4 ?? wrapper;

      gsap
        .timeline({
          scrollTrigger: {
            trigger: growTrigger,
            start: `bottom+=${growStartOffsetPx} top`,
            end: `+=${growDurationPx}`,
            scrub: 0.8,
          },
          onStart: () => {
            gsap.set(ball, { x: 0, y: 0 });
            sections.forEach((section: HTMLElement) => {
              gsap.to(section, {
                opacity: 0,
                ease: "power2.out",
              });
            });
            ball.classList.remove("animate-pulse");
            isMouseInteractionEnabled = false;
            gsap.to(helixScrollRef.current, {
              opacity: 1,
              duration: 0.3,
              delay: 0.2,
            });
          },
          onComplete: () => {},
          onReverseComplete: () => {
            [...sections].reverse().forEach((section: HTMLElement) => {
              gsap.to(section, {
                opacity: 1,
                ease: "power2.out",
              });
            });
            ball.classList.add("animate-pulse");
            isMouseInteractionEnabled = true;
            gsap.to(helixScrollRef.current, {
              opacity: 0,
              duration: 0.1,
            });
          },
        })
        .to(
          ball,
          {
            attr: { r: 10000 },
            duration: 1,
            ease: "power1.inOut",
            overwrite: "auto",
          },
          0
        )
        .to(
          ball,
          {
            motionPath: {
              path: growArcPath,
              autoRotate: false,
            },
            duration: 1,
            ease: "power1.inOut",
            overwrite: "auto",
          },
          0
        );

      ScrollTrigger.create({
        trigger: "#solution-container",
        start: "center center",
        endTrigger: wrapper,
        end: "bottom bottom",
        pin: true,
        pinSpacing: false,
      });

      sections.forEach((section: HTMLElement) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom top",
              toggleActions: "play none none reverse",
              scrub: false,
            },
          }
        );
      });

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);


  const pathData = `
  M 943 100 C 943 100, 
  1600 800,
  400 1500 S 1600 2200, 
  943 2800 S 200 3500, 
  1200 4000 S 600 4500, 
  943 5000 L 943 15000`;

  return (
    <div
      ref={containerRef}
      className="bg-stone-950 text-white selection:bg-[#1E9DF1] selection:text-white"
    >
      <div ref={wrapperRef} className="relative w-full h-[300vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <svg
            className="opacity-80 flex h-full w-full items-center justify-center"
            viewBox="0 0 1886 15000"
            preserveAspectRatio="xMidYMin slice"
            fill="none"
          >
            <defs>
              <linearGradient
                id="pathGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#292524" />
                <stop offset="40%" stopColor="#44403B" />
                <stop offset="70%" stopColor="#A6A09B" />
                <stop offset="100%" stopColor="#D6D3D1" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <g ref={groupRef}>
              <path
                ref={pathRef}
                d={pathData}
                stroke="url(#pathGradient)"
                strokeWidth="50"
                strokeLinecap="round"
                fill="none"
              />

              <g ref={ballWrapperRef} className="translate-y-1">
                <circle
                  ref={ballRef}
                  r="100"
                  fill="#D6D3D1"
                  filter="url(#glow)"
                  className="drop-shadow-[0_0_100px_rgba(168, 162, 158, 0.9)] animate-pulse"
                />
              </g>
            </g>
          </svg>
        </div>

        <div className="relative z-10 w-full h-[200vh]">

          <div className="absolute top-[-10%] left-0 w-full px-6 text-center story-section">
            <h1 className="text-5xl font-extrabold tracking-tight text-stone-50 md:text-7xl">
              {t('title_journey')}
            </h1>
            <p className="mt-4 text-xl text-stone-400">
              {t('subtitle_journey')}
            </p>
          </div>

          <div className="absolute top-[10%] right-[10%] max-w-sm p-6 rounded-xl border border-stone-100/10 bg-stone-950/60 backdrop-blur-md story-section">
            <div className="flex items-center gap-3 mb-2 text-stone-100">
              <XIcon size={24} />
              <h3 className="font-bold">{t('pain_1_title')}</h3>
            </div>
            <p className="text-lg text-stone-300">
              <span className="block mt-2 text-sm text-stone-400">
                {t('pain_1_description')}
              </span>
            </p>
          </div>

          <div
            ref={step4Ref}
            className="absolute top-[30%] left-[10%] max-w-sm p-6 rounded-xl border border-stone-100/10 bg-stone-950/60 backdrop-blur-md story-section"
          >
            <div className="flex items-center gap-3 mb-2 text-stone-100">
              <h3 className="font-bold">{t('pain_2_title')}</h3>
            </div>
            <p className="text-lg text-stone-300">
              <span className="block mt-2 text-sm text-stone-400">
                {t('pain_2_description')}
              </span>
            </p>
          </div>

          <div className="absolute top-[50%] right-[10%] max-w-sm p-6 rounded-xl border border-stone-100/10 bg-stone-950/60 backdrop-blur-md story-section">
            <div className="flex items-center gap-3 mb-2 text-stone-100">
              <h3 className="font-bold">{t('pain_3_title')}</h3>
            </div>
            <p className="text-lg text-stone-300">
              <span className="block mt-2 text-sm text-stone-500">
                {t('pain_3_description')}
              </span>
            </p>
          </div>

          

          <div
            className="absolute top-[70%] right-[0%] left-0"
            ref={helixScrollRef}
          >
            <div className="relative overflow-hidden overflow-x-hidden">
              <TubeTextAnimation />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
