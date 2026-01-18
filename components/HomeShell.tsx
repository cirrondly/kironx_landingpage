"use client";

import React, { useEffect, useState } from "react";
import Loading from "./Loading";
import { gsap } from 'gsap';
import { ScrollJourney } from "./ScrollJourney";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import TelescopeHero from "./TelescopeHero";
import Transition from "./Transition";
import FooterMiniSupport from "./FooterMiniSupport";
import SectionDisplayed from "./SectionDisplayed";
import WhatIsKironx from "./sections/WhatIsKironx";
import UnderstandMe from "./sections/UndestandMe";
import FeedScan from "./sections/FeedScan";
import Pricing from "./sections/Princing";
import CustomCursor from "./CustomCursor";
import StickyHowItWorks from "./StickyHowItWorks";

type Props = {
  duration?: number;
};
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}


export default function HomeShell({ duration = 2000 }: Props) {
  const [loading, setLoading] = useState(true);
  const [loadingVisible, setLoadingVisible] = useState(true);

  useEffect(() => {
    if (!loading) {
      // delay unmounting the loading component to allow exit animation
      const timer = setTimeout(() => {
        setLoadingVisible(false);
      }, 1000); // match exitDelay in Loading component

      return () => clearTimeout(timer);
    }
  }, [loading]);

  return (
    <>
     <CustomCursor />
     {loadingVisible && <Loading duration={duration} onFinish={() => { setLoading(false); }} onExit={() => { setLoadingVisible(false); }} />}
      {!loading && (
        <>
            <TelescopeHero />
            <StickyHowItWorks />
            <ScrollJourney />   
            <Transition />
            <SectionDisplayed component={<WhatIsKironx />} />
            <SectionDisplayed component={<UnderstandMe />} />
            <SectionDisplayed component={<FeedScan />} className="bg-stone-50 -translate-z-8" />
             <Transition className=" z-20" />
             <SectionDisplayed component={<Pricing />} />
            <FooterMiniSupport />
        </>
      )}
    </>
  );
}
