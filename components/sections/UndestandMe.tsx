"use client";
import Image from "next/image";
import {useTranslations} from 'next-intl';

const UnderstandMe = () => {
  const t = useTranslations();
  return (
    <div className="-top-10 min-h-150 relative bg-linear-to-t from-stone-200 to-stone-300 p-8 grid grid-cols-1 md:grid-cols-2 gap-6 z-20 border-t border-stone-900/50 overflow-hidden">
      <div className="flex flex-col justify-around max-w-96">
        <h2 className="text-6xl md:text-7xl font-semibold text-stone-800">
          {t('title_how_it_works')}
        </h2>
        <div className="text-sm mt-10">
          <p className="text-stone-700 m-0">
            {t('step_1_how_it_works')}
            <br />
            {t('step_2_how_it_works')}
          </p>
          <p className="text-stone-700 m-0 mt-4">
            {t('step_3_how_it_works')}
          </p>

          <p className="text-stone-800 m-0 mt-4">
            {t('step_4_how_it_works')}
          </p>
        </div>
      </div>

      <div className="p-2 border bg-stone-200 border-stone-950 rounded-xl w-fit h-fit shadow-md">
        <Image
          src="/SCANPROFILE.gif"
          alt="Scan profile demo"
          width={1396}
          height={720}
          className="aspect-video max-w-max rounded-lg object-cover w-screen"
          loading="lazy"
          unoptimized
        />
      </div>
    </div>
  );
};

export default UnderstandMe;
