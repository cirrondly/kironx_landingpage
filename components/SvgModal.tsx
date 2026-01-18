import React, { useState, useRef, useEffect, ReactNode, useCallback } from 'react';
import { createPortal } from 'react-dom';

type Props = {
  component: ReactNode;
  triggerElement: ReactNode;
};

const SVGTransition: React.FC<Props> = ({ component, triggerElement }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const pathRef = useRef<SVGPathElement>(null);
  const animationRef = useRef<number>(0);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const start = "M 0 100 V 50 Q 50 0 100 50 V 100 z";
  const end = "M 0 100 V 0 Q 50 0 100 0 V 100 z";
  const initial = "M 0 100 V 100 Q 50 100 100 100 V 100 z";

  const easeInQuad = (t: number): number => t * t;
  const easeOutQuad = (t: number): number => t * (2 - t);

  const interpolatePath = (path1: string, path2: string, t: number): string => {
    const parse = (path: string) => {
      const match = path.match(/M 0 100 V ([\d.]+) Q 50 ([\d.]+) 100 ([\d.]+) V 100 z/);
      return match ? [parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3])] : [100, 100, 100];
    };

    const [v1, q1, v2] = parse(path1);
    const [v1b, q1b, v2b] = parse(path2);

    const v1i = v1 + (v1b - v1) * t;
    const q1i = q1 + (q1b - q1) * t;
    const v2i = v2 + (v2b - v2) * t;

    return `M 0 100 V ${v1i} Q 50 ${q1i} 100 ${v2i} V 100 z`;
  };

  useEffect(() => {
    if (!pathRef.current) return;

    const path = pathRef.current;
    let progress = 0;
    const duration = 800;
    let startTime: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      progress = Math.min(elapsed / duration, 1);

      if (isOpen && !isClosing) {
        if (progress <= 0.5) {
          const t = progress * 2;
          path.setAttribute('d', interpolatePath(initial, start, easeInQuad(t)));
        } else {
          const t = (progress - 0.5) * 2;
          path.setAttribute('d', interpolatePath(start, end, easeOutQuad(t)));
        }
      } else if (isClosing) {
        if (progress <= 0.5) {
          const t = progress * 2;
          path.setAttribute('d', interpolatePath(end, start, easeInQuad(t)));
        } else {
          const t = (progress - 0.5) * 2;
          path.setAttribute('d', interpolatePath(start, initial, easeOutQuad(t)));
        }
      }

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else if (isClosing) {
        setIsOpen(false);
        setIsClosing(false);
      }
    };

    if (isOpen || isClosing) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isOpen, isClosing]);



  const handleOpen = () => {
    setIsOpen(true);
    setIsClosing(false);
  };

  const handleClose = useCallback(() => {
    if (isOpen && !isClosing) {
      setIsClosing(true);
    }
  }, [isOpen, isClosing]);

  useEffect(() => {
    if (isOpen) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';

      setTimeout(() => {
        const focusable = modalRef.current?.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        focusable?.focus();
      }, 100);

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') handleClose();
      };
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus();
      }
    }
  }, [handleClose, isOpen]);

  const modalContent = isOpen && (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-999 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {/* SVG Transition */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute left-0 top-0 bottom-0 right-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMin slice"
        >
          <defs>
            <linearGradient
              id="grad"
              x1="0"
              y1="0"
              x2="99"
              y2="99"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" style={{ stopColor: '#78716c' }} />
              <stop offset="0.2" style={{ stopColor: '#a8a29e' }} />
              <stop offset="0.4" style={{ stopColor: '#d6d3d1' }} />
              <stop offset="0.6" style={{ stopColor: '#e7e5e4' }} />
              <stop offset="0.8" style={{ stopColor: '#fafaf9' }} />
              <stop offset="1" style={{ stopColor: '#ffffff' }} />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            stroke="url(#grad)"
            fill="url(#grad)"
            strokeWidth="2px"
            vectorEffect="non-scaling-stroke"
            d={initial}
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl w-full mx-6">
        <div className={`bg-transparent ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`}>
          <div className="relative">
            <button
              onClick={handleClose}
              className="absolute -top-16 -right-5 text-stone-50 hover:scale-110 hover:rotate-90 transition-all duration-200 w-10 h-10 flex items-center justify-center bg-transparent border-2 border-stone-50 rounded-lg cursor-pointer z-50"
              aria-label="Close dialog"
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
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div onClick={(e) => e.stopPropagation()}>
              {component}
            </div>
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

  return (
    <>
      {/* Trigger */}
      <div onClick={handleOpen} className="inline-block">
        {triggerElement}
      </div>

      {/* Portal pour le modal */}
      {modalContent && createPortal(modalContent, document.body)}
    </>
  );
};

export default SVGTransition;