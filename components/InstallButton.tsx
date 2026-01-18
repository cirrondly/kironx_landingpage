"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface InstallButtonProps {
    onClick?: () => void;
    className?: string;
}

export const InstallButton: React.FC<InstallButtonProps> = ({ onClick, className = '' }) => {
    const containerRef = useRef<HTMLButtonElement>(null);
    const textRef = useRef<SVGSVGElement>(null);
    const tweenRef = useRef<gsap.core.Tween | null>(null);

    useGSAP(() => {
        if (!textRef.current) return;

        tweenRef.current = gsap.to(textRef.current, {
            rotation: 360,
            duration: 12, 
            repeat: -1,
            ease: 'none',
        });
    }, { scope: containerRef });

    const handleMouseEnter = () => {
        tweenRef.current?.pause(); // Stop net
    };

    const handleMouseLeave = () => {
        tweenRef.current?.play();
    };

    return (
        <button
            ref={containerRef}
            onClick={onClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={`relative group flex items-center justify-center w-32 h-32 rounded-full focus:outline-none focus:scale-95 transition-transform duration-300 ${className}`}
            aria-label="Install KironX"
        >
            <svg
                ref={textRef}
                className="absolute inset-0 w-full h-full text-stone-50 pointer-events-none"
                viewBox="0 0 100 100"
            >
                <defs>
                    <path
                        id="circlePath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                </defs>
                <text className="text-[11px] uppercase font-bold tracking-[0.15em] fill-current">
                    <textPath href="#circlePath" startOffset="0%">
                        Install KironX • Install KironX •
                    </textPath>
                </text>
            </svg>

            <div className="relative flex items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-stone-950 opacity-75 animate-ping group-hover:animate-none transition-all"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-stone-800 shadow-[0_0_10px_rgba(41,37,36,0.6)] group-hover:scale-[5] transition-transform duration-300"></span>
            </div>
        </button>
    );
};