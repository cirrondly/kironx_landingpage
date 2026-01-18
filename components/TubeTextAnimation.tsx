import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TubeTextAnimation: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const textWrapperRef = useRef<HTMLUListElement>(null);
  const [items] = useState([
    'FOR X', 'INTELLIGENCE', 'GROWTH', 'ORGANIC',
     'FOR X', 'INTELLIGENCE', 'GROWTH', 'ORGANIC',
  ]);

  useEffect(() => {
    const calculatePositions = () => {
      if (!textWrapperRef.current) return;

      const itemElements = textWrapperRef.current.querySelectorAll('li');
      let offset = 0.3;
      if (window.innerWidth > 768) {
          offset = 0.4;
          }

      const radius = Math.min(window.innerWidth, window.innerHeight) * offset;
      const spacing = 360 / items.length;

      itemElements.forEach((item, index) => {
        const angle = (index * spacing * Math.PI) / 180;
        const x = Math.sin(angle) * radius;
        const y = 0;
        const z = Math.cos(angle) * radius;
        const rotationY = index * spacing;

        (item as HTMLElement).style.transform = 
          `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotationY}deg)`;
      });
    };

    calculatePositions();

    const scrollTrigger = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        if (textWrapperRef.current) {
          const rotation = self.progress * 360;
          textWrapperRef.current.style.transform = 
            `rotateZ(-15deg) rotateY(${rotation}deg)`;
        }
      },
    });

    const handleResize = () => {
      calculatePositions();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      scrollTrigger.kill();
      window.removeEventListener('resize', handleResize);
    };
  }, [items.length]);

  return (
    <div className="min-h-screen bg-transparent text-stone-100 font-sans overflow-hidden  bg-linear-to-b from-[#adaaa8] to-stone-300">
    
      {/* Tube Animation Section */}
      <div
        ref={wrapperRef}
        className="relative w-full h-screen overflow-hidden"
        style={{ perspective: '1000px' }}
      >
        <ul
          ref={textWrapperRef}
          className="relative w-full h-[50vh] list-none p-0 m-0 text-center font-semibold uppercase"
          style={{
            fontSize: 'clamp(1rem, 6vw, 3.5rem)',
            transformStyle: 'preserve-3d',
            transformOrigin: 'center center',
          }}
        >
          {items.map((item, index) => (
            <li
              key={index}
              className="absolute top-1/2 w-full"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TubeTextAnimation;