"use client";

import React, { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  ariaLabel?: string;
};

export default function SvgRightModal({ isOpen, onClose, children, ariaLabel }: Props) {
  const [isClosing, setIsClosing] = useState(false);

  const pathRef = useRef<SVGPathElement>(null);
  const animationRef = useRef<number>(0);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  // same path morph as SvgModal.tsx; we rotate the SVG to make it reveal from the right
  const start = "M 0 100 V 50 Q 50 0 100 50 V 100 z";
  const end = "M 0 100 V 0 Q 50 0 100 0 V 100 z";
  const initial = "M 0 100 V 100 Q 50 100 100 100 V 100 z";


  useEffect(() => {
    if (!pathRef.current) return;

    const path = pathRef.current;
    let progress = 0;
    const duration = 800;
    let startTime: number | undefined;

    const easeInQuad = (t: number): number => t * t;
    const easeOutQuad = (t: number): number => t * (2 - t);

    const interpolatePath = (path1: string, path2: string, t: number): string => {
      const parse = (d: string) => {
        const match = d.match(
          /M 0 100 V ([\d.]+) Q 50 ([\d.]+) 100 ([\d.]+) V 100 z/
        );
        return match
          ? [parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3])]
          : [100, 100, 100];
      };

      const [v1, q1, v2] = parse(path1);
      const [v1b, q1b, v2b] = parse(path2);

      const v1i = v1 + (v1b - v1) * t;
      const q1i = q1 + (q1b - q1) * t;
      const v2i = v2 + (v2b - v2) * t;

      return `M 0 100 V ${v1i} Q 50 ${q1i} 100 ${v2i} V 100 z`;
    };

    const animate = (timestamp: number) => {
      if (startTime === undefined) startTime = timestamp;
      const elapsed = timestamp - startTime;
      progress = Math.min(elapsed / duration, 1);

      if (isOpen && !isClosing) {
        if (progress <= 0.5) {
          const t = progress * 2;
          path.setAttribute("d", interpolatePath(initial, start, easeInQuad(t)));
        } else {
          const t = (progress - 0.5) * 2;
          path.setAttribute("d", interpolatePath(start, end, easeOutQuad(t)));
        }
      } else if (isClosing) {
        if (progress <= 0.5) {
          const t = progress * 2;
          path.setAttribute("d", interpolatePath(end, start, easeInQuad(t)));
        } else {
          const t = (progress - 0.5) * 2;
          path.setAttribute("d", interpolatePath(start, initial, easeOutQuad(t)));
        }
      }

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else if (isClosing) {
        setIsClosing(false);
        onClose();
      }
    };

    if (isOpen || isClosing) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isOpen, isClosing, onClose]);

  const requestClose = useCallback(() => {
    if (isOpen && !isClosing) setIsClosing(true);
  }, [isOpen, isClosing]);

  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusFirst = () => {
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;
      focusable[0].focus();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }

      if (e.key !== "Tab") return;
      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || active === modalRef.current) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const t = window.setTimeout(focusFirst, 50);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      lastFocusedRef.current?.focus?.();
    };
  }, [isOpen, requestClose]);

  if (!isOpen && !isClosing) return null;

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel ?? "Dialog"}
      ref={modalRef}
      className="fixed inset-0 z-999 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
      tabIndex={-1}
    >
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute left-0 top-0 bottom-0 right-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMin slice"
          style={{ transform: "rotate(-90deg) scale(1.8)", transformOrigin: "50% 50%" }}
        >
          <defs>
            <linearGradient
              id="gradRight"
              x1="0"
              y1="0"
              x2="99"
              y2="99"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" style={{ stopColor: "#78716c" }} />
              <stop offset="0.2" style={{ stopColor: "#a8a29e" }} />
              <stop offset="0.4" style={{ stopColor: "#d6d3d1" }} />
              <stop offset="0.6" style={{ stopColor: "#e7e5e4" }} />
              <stop offset="0.8" style={{ stopColor: "#fafaf9" }} />
              <stop offset="1" style={{ stopColor: "#ffffff" }} />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            stroke="url(#gradRight)"
            fill="url(#gradRight)"
            strokeWidth="2px"
            vectorEffect="non-scaling-stroke"
            d={initial}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl w-full mx-6">
        <div className={`bg-transparent ${isClosing ? "animate-fade-out" : "animate-fade-in"}`}>
          <div className="relative">
            <button
              onClick={requestClose}
              className="absolute -top-16 -right-5 text-stone-50 hover:scale-110 hover:rotate-90 transition-all duration-200 w-10 h-10 flex items-center justify-center bg-transparent border-2 border-stone-50 rounded-lg cursor-pointer z-50"
              aria-label="Close dialog"
              type="button"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div onClick={(e) => e.stopPropagation()}>{children}</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes fade-out {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
          animation-delay: 0.55s;
          opacity: 0;
        }
        .animate-fade-out {
          animation: fade-out 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );

  return createPortal(modal, document.body);
}
