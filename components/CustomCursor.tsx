"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        const onMouseMove = (e: MouseEvent) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1, // Little lag for smoothness
                ease: "power2.out",
            });
        };

        window.addEventListener("mousemove", onMouseMove);

        // Scale up on hover links
        const links = document.querySelectorAll("a, .link, .cards-cta, button");
        const onEnter = () => cursor.classList.add("scale-[5]"); // using tailwind arbitrary scale or class if defined
        const onLeave = () => cursor.classList.remove("scale-[5]");

        links.forEach((link) => {
            link.addEventListener("mouseenter", onEnter);
            link.addEventListener("mouseleave", onLeave);
        });

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            links.forEach((link) => {
                link.removeEventListener("mouseenter", onEnter);
                link.removeEventListener("mouseleave", onLeave);
            });
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-5 h-5 rounded-full bg-white mix-blend-difference pointer-events-none z-9999 transition-transform duration-300 ease-out -translate-x-1/2 -translate-y-1/2"
            style={{ transform: "translate(-50%, -50%)" }}
        ></div>
    );
}
