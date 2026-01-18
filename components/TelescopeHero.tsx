"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imagesLoaded from "imagesloaded";
import styles from "./TelescopeHero.module.css";
import "../app/globals.css";
import SVGTransition from "./SvgModal";
import PrincingContent from "./sections/PrincingContent";
import {useTranslations} from 'next-intl';

type TelescopeHeroProps = {
  titleLeft?: string;
  titleRight?: string;
  subtitle?: string;
  ctaLabel?: string;
};

const FRONT_IMAGES: { src: string; className: string }[] = [
  { src: "images/1.png", className: `${styles.front1}` },
  { src: "images/2.png", className: `${styles.front2}` },
  { src: "images/3.png", className: `${styles.front3}` },
  { src: "images/4.png", className: `${styles.front4}` },
  { src: "images/5.png", className: `${styles.front5}` },
  { src: "images/6.png", className: `${styles.front6}` },
];

const SMALL_IMAGES: string[] = [
  "images/1.png",
  "images/2.png",
  "images/3.png",
  "images/4.png",
  "images/5.png",
  "images/6.png",
  "images/7.png",
  "images/3.png",
  "images/4.png",
  "images/6.png",
];

const IMAGE_SIZES: Record<string, { width: number; height: number }> = {
  "/images/1.png": { width: 1196, height: 656 },
  "/images/2.png": { width: 1212, height: 524 },
  "/images/3.png": { width: 1196, height: 656 },
  "/images/4.png": { width: 1196, height: 656 },
  "/images/5.png": { width: 1212, height: 392 },
  "/images/6.png": { width: 1212, height: 272 },
  "/images/7.png": { width: 1196, height: 1282 },
};

export default function TelescopeHero({
  ctaLabel = "Install extension",
}: TelescopeHeroProps) {
  const t = useTranslations();
  const heroTitle = t('hero_title');
  // Simple split for visual balance
  const words = heroTitle.split('-');
  const midPoint = Math.ceil(words.length / 2);
  const derivedTitleLeft = words.slice(0, midPoint).join(' ');
  const derivedTitleRight = words.slice(midPoint).join(' ');
  
  const derivedSubtitle = t('hero_subtitle').split(' - ');
  const derivedPill = t('hero_pill');

  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const btnRef = useRef<HTMLDivElement | null>(null);
  const btnLinkRef = useRef<HTMLButtonElement | null>(null);
  const btnPricingRef = useRef<HTMLButtonElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const maskStyle = useMemo(() => {
    const x = `${pos.x}px`;
    const y = `${pos.y}px`;

    // A tight inner hotspot, with a soft edge.
    const gradient = `radial-gradient(400px 400px at ${x} ${y}, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 70%)`;

    return {
      WebkitMaskImage: isActive ? gradient : "none",
      maskImage: isActive ? gradient : "none",
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      opacity: "1",
    } as const;
  }, [isActive, pos.x, pos.y]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setPos({ x, y });
    };

    el.addEventListener("pointermove", handlePointerMove);
    return () => el.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const frontImages = Array.from(
        sectionEl.querySelectorAll<HTMLElement>(
          `.${styles.sectionCircleBackCircle}`
        )
      );
      const smallImages = Array.from(
        sectionEl.querySelectorAll<HTMLImageElement>(
          `.${styles.sectionImages} img`
        )
      );
      const subtitleHero = sectionEl.querySelector(`.${styles.heroSubtitle}`);
      const buttonHero = sectionEl.querySelector(`.${styles.heroButton}`);
      const backgroundCircle = sectionEl.querySelector(
        `.${styles.heroGlowCircle}`
      );
      const pillDiv = pillRef.current;
      if (pillDiv) {
        gsap.set(pillDiv, { opacity: 0 });
      }
      gsap.set([...smallImages, ...frontImages, backgroundCircle], {
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        force3D: true,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "+=300%",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const easedProgress = gsap.parseEase("power1.inOut")(self.progress);
            sectionEl.style.setProperty("--progress", easedProgress.toString());
          },
        },
      });

      tl.to(smallImages, {
        z: "100vh",
        duration: 1,
        ease: "power1.inOut",
        stagger: {
          amount: 0.2,
          from: "center",
        },
      });

      tl.to(
        frontImages,
        {
          scale: 1.5,
          duration: 1,
          ease: "power1.inOut",
          delay: 0.1,
        },
        0.6
      );

      tl.to(
        buttonHero,
        {
          opacity: 0.0,
          duration: 1,
          ease: "power1.inOut",
        },
        0.6
      );

      tl.to(
        subtitleHero,
        {
          opacity: 0.0,
          duration: 1,
          ease: "elastic.inOut",
        },
        1.4
      );

      tl.to(
        pillDiv,
        {
          opacity: 0.0,
          duration: 0.5,
          ease: "power1.inOut",
        },
        0.8
      );
      
      tl.to(
        frontImages,
        {
          duration: 1,
          ease: "power1.inOut",
          delay: 0.4,
          stagger: {
            amount: 0.2,
            from: "end",
          },
        },
        0.6
      );

      tl.to(frontImages, {
        transformOrigin: "50% 50%",
        x: "0%",
        y: "120vh",
        scale: 0,
      });

      tl.to(
        backgroundCircle,
        {
          transformOrigin: "50% 50%",
          x: "0%",
          y: "150vh",
          opacity: 0,
          duration: 0.5,
        },
        "-=0.5"
      );
      // subtle cloud-like sway for the small background images

      const titleEl = titleRef.current;
      const subEl = subRef.current;
      const btnLink = btnLinkRef.current;
      const btnPricing = btnPricingRef.current;
      const pillEl = pillRef.current;

      if (titleEl && subEl && btnLink && btnPricing && pillEl) {
        gsap
          .timeline({ defaults: { ease: "power2.out" } })
          .fromTo(titleEl, { y: 20, opacity: 0 }, { y: 0, opacity: 1 })
          .fromTo(subEl, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, 0.2)
          .fromTo(smallImages, { opacity: 0 }, { opacity: 0.9 }, 0.2)
          .fromTo(btnLink, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, 0.4)
          .fromTo(btnPricing, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, 0.4)
          .fromTo(pillEl, { opacity: 0 }, { opacity: 1 }, 0.6);
      }
    }, sectionEl);

    const loader = imagesLoaded(sectionEl, { background: true });
    const handleLoad = () => ScrollTrigger.refresh();
    loader.on("always", handleLoad);

    return () => {
      loader.off("always", handleLoad);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <section
        className={`${styles.section} bg-stone-950`}
        ref={sectionRef}
        onPointerEnter={() => setIsActive(true)}
        onPointerLeave={() => setIsActive(false)}
      >
        <div className={styles.overlay}>
          <div className={styles.heroGlow} aria-hidden="true">
            <svg viewBox="0 0 800 800" className={styles.heroGlowSvg}>
              <circle
                cx="400"
                cy="400"
                r="150"
                fill="#D6D3D1"
                className={styles.heroGlowCircle}
              />
            </svg>
          </div>

          <div className={styles.heroContent}>
            <div
              ref={pillRef}
              className="mx-auto opacity-0 mb-4 w-fit rounded-full border border-stone-200/15 bg-stone-950/40 px-3 py-1 text-xs text-stone-200/80 backdrop-blur"
            >
              {derivedPill}
            </div>
            <h1 ref={titleRef} className={styles.heroTitle}>
              <span className={styles.heroLeft}>{derivedTitleLeft}</span>
              <span className={styles.heroRight}>{derivedTitleRight}</span>
            </h1>

            <p ref={subRef} className={styles.heroSubtitle}>
              {derivedSubtitle[0]}
              <br />
              {derivedSubtitle[1]}
            </p>
            <div
              ref={btnRef}
              className={`flex gap-4 justify-center mt-6 ${styles.heroButton}`}
            >
              <button
                ref={btnLinkRef}
                className={`${styles.heroButtonCTA} hover:bg-stone-950 hover:text-stone-200 border border-stone-900 bg-stone-200 text-stone-900`}
                type="button"
                onClick={() =>
                  window.open(
                    "https://chromewebstore.google.com/detail/kironx-%E2%80%93-organic-growth-i/iighilamljdlogkncpanefijgbhnbdaf?hl=en-GB&utm_source=ext_sidebar",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                {ctaLabel}
              </button>
              <button
                ref={btnPricingRef}
                className={`${styles.heroButtonCTA} hover:bg-stone-950 hover:text-stone-200 border border-stone-900 bg-stone-200 text-stone-900`}
                type="button"
              >
                <SVGTransition
                  component={<PrincingContent />}
                  triggerElement={<div>Pricing</div>}
                />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.sectionMedia} aria-hidden="true">
          <div className={styles.sectionMediaBack}>
            <svg viewBox="0 0 800 800" className={styles.sectionCircleBack}>
              <circle
                cx="400"
                cy="400"
                r="150"
                fill="#D6D3D1"
                className={`${styles.sectionCircleBackCircle} animate-pulse`}
              />
            </svg>
          </div>

          {FRONT_IMAGES.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              className={`${styles.sectionMediaFront} ${image.className} animation-sway`}
            >
              <Image
                src={`/${image.src}`}
                alt=""
                aria-hidden="true"
                width={IMAGE_SIZES[`/${image.src}`]?.width ?? 1196}
                height={IMAGE_SIZES[`/${image.src}`]?.height ?? 656}
                className="h-auto w-auto"
                sizes="(max-width: 768px) 60vw, 30vw"
                loading="lazy"
                quality={70}
              />
            </div>
          ))}
        </div>

        <div
          className={`${styles.sectionImages}`}
          aria-hidden="true"
          style={maskStyle}
        >
          {SMALL_IMAGES.map((src, index) => (
            <Image
              key={`${src}-${index}`}
              src={`/${src}`}
              alt=""
              aria-hidden="true"
              width={IMAGE_SIZES[`/${src}`]?.width ?? 1196}
              height={IMAGE_SIZES[`/${src}`]?.height ?? 656}
              className={`animation-sway mask-radial-[100%_100%] mask-radial-from-75% mask-radial-at-left pointer-events-none`}
              sizes="(max-width: 768px) 40vw, 18vw"
              loading="lazy"
              quality={65}
            />
          ))}
        </div>
      </section>
    </>
  );
}
