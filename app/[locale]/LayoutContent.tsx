"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from 'gsap'
import { ReactLenis } from 'lenis/react'
import type { LenisRef } from 'lenis/react';

export function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const lenisRef = useRef<LenisRef>(null)

  const normalizePath = (path: string) => {
    const cleanPath = path.replace(/^\/en-US/, "");
    return cleanPath === "" ? "/" : cleanPath;
  };
  
  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
  
    gsap.ticker.add(update)
  
    return () => gsap.ticker.remove(update)
  }, [])

  const currentPath = normalizePath(pathname);

  return (
    <div className={currentPath !== "/" ? "pb-20 md:pb-0" : ""}>
       <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
      {children}
    </div>
  );
}

