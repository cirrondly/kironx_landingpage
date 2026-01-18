"use client";
import React, { useState } from "react";
import Image from "next/image";
import {useTranslations} from 'next-intl';

const WhatIsKironx: React.FC = () => {
  const t = useTranslations();
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);

  const hotspots = [
    {
      top: "15%",
      left: "20%",
      title: "Profile summary",
      desc: "After analysing your profile KironX display a summary that describe you, your goals and how do you interact with the platform",
    },
    {
      top: "40%",
      left: "60%",
      title: "Scan your feed and found a new opportunity",
      desc: "You can quickly identify new opportunities by scanning your feed with KironX, it's take all post in you feed, filtrer by engagement and return the top 3 next to you profile",
    },
    {
      top: "60%",
      left: "30%",
      title: "Check your suggestion and start growing",
      desc: "KironX give you 3 suggestions post to reply, with why, and a model of answer based in your profile",
    },
    ];

  return (
    <div className="-top-5 relative bg-linear-to-t from-stone-200 to-stone-300 p-8 grid grid-cols-1 md:grid-cols-2 gap-6 rounded-t-3xl z-20 border-t border-stone-900/50 ">
      <div className="flex flex-col justify-around max-w-96">
        <h2 className="text-7xl font-semibold text-stone-800 ">
          {t('title_what_is')}
        </h2>
        <div className="text-sm mt-10">
          <p className="text-stone-700 m-0">
            {t('step_1_what_is')}
          </p>

          <p className="text-stone-800 m-0">
            {t('step_2_what_is')}
          </p>

          <p className="font-semibold text-stone-900 m-0">
            {t.rich('step_3_what_is', {
              underline: (chunks) => <span className="underline">{chunks}</span>
            })}
          </p>
        </div>
      </div>

      <div className="flex justify-center relative">
        <div className="absolute left-3.75 top-0 p-4 border bg-[#f9f9f9] border-stone-950 rounded-[22px] w-full md:w-80 flex items-center justify-center -z-10 -rotate-1">
          <Image
            src="/chatidea.png"
            alt="KironX chat ideas"
            width={934}
            height={1859}
            className="w-full h-auto rounded-lg object-cover"
            loading="lazy"
            quality={70}
          />
        </div>

        <div className="relative p-4 border bg-[#f9f9f9] border-stone-950 rounded-[22px] w-full md:w-80 flex items-center justify-center">
          <Image
            src="/suggestion.png"
            alt="KironX suggestions"
            width={927}
            height={1864}
            className="w-full h-auto rounded-lg object-cover"
            loading="lazy"
            quality={70}
          />

          {hotspots.map((spot, idx) => (
            <button
              key={idx}
              className={`absolute h-3 w-3 rounded-full bg-stone-700 border-2 border-stone-900 shadow-lg hover:scale-125 transition-transform cursor-pointer ${
                activeTooltip === idx ? "" : "animate-pulse"
              }`}
              style={{ top: spot.top, left: spot.left }}
              onClick={() =>
                setActiveTooltip(activeTooltip === idx ? null : idx)
              }
              aria-label={spot.title}
            >
              {activeTooltip === idx && (
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 bg-white border-[0.5px] border-stone-900 rounded-lg p-2 shadow-xl z-50">
                  <p className="text-[0.6rem] font-semibold text-stone-900 m-0">
                    {spot.title}
                  </p>
                  <p className="text-[0.6rem] text-stone-700 m-0 mt-1">
                    {spot.desc}
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="absolute right-3.75 top-0 p-4 border bg-[#f9f9f9] border-stone-950 rounded-[22px] w-full md:w-80 flex items-center justify-center -z-10 rotate-1">
          <Image
            src="/today.png"
            alt="KironX daily plan"
            width={919}
            height={1863}
            className="w-full h-auto rounded-lg object-cover"
            loading="lazy"
            quality={70}
          />
        </div>
      </div>
    </div>
  );
};

export default WhatIsKironx;
