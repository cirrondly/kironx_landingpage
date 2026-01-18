"use client";
import Image from "next/image";
import {useTranslations} from 'next-intl';

export default function FeedScan() {
  const t = useTranslations();
  return (
    <div className="-top-10 min-h-150 relative bg-linear-to-t from-stone-100 to-stone-200 p-8 grid grid-cols-1 md:grid-cols-1 gap-6 z-20 border-t border-stone-900/50 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 justify-around">
        <h2 className="text-7xl font-semibold text-stone-800 ">
         {t('title_different')}
        </h2>
        <div className="text-sm flex flex-col justify-end mt-10">
          <p className="text-stone-700 m-0">
            {t('step_1_different')}
          </p>

          <p className="text-stone-800 m-0">
            {t('step_2_different')}
            <br />
            <span  className="whitespace-pre-line">{t('step_3_different')}</span>
          </p>

          <p className="text-stone-800 m-0">
            {t('step_4_different')}
          </p>
          
           <p className="text-stone-800 m-0 font-bold">
            {t('step_5_different')}
          </p>

          <p className="text-stone-800 m-0">
            {t('step_6_different')}
          </p>
        </div>
      </div>

      <div className="p-2 border bg-stone-200 border-stone-950 rounded-xl w-fit shadow-md">
        <Image
          src="/feedSuggestions.gif"
          alt="Feed suggestions demo"
          width={1388}
          height={720}
          className="aspect-video"
          loading="lazy"
          unoptimized
        />
      </div>
    </div>
  );
}
