"use client";
import {useTranslations} from 'next-intl';

const PrincingContent: React.FC = () => {
  const t = useTranslations();
  
  const includedRaw = t('pricing_what_included_content');
  const included = includedRaw.split(' - ').filter(Boolean); // Split by " - "

  const notIncludedRaw = t('pricing_donot_include_content');
  const notIncluded = notIncludedRaw.split(' - ').filter(Boolean);

  return (
    <div
        >
      <header className="flex justify-between items-start mb-6">
        <div>
          <h2 className="m-0 text-3xl font-bold text-stone-900">{t('pricing_title')}</h2>
          <p className="m-0 mt-2 text-stone-700 max-w-xl">
            {t('pricing_subtitle')}
          </p>
        </div>

        <div className="text-right">
          <div className="text-[26px] font-semibold text-stone-900">$9.99</div>
          <div className="text-xs text-stone-600">{t('pricing_recurring')}</div>
          <div className="text-[11px] text-stone-500 mt-1">
            {t('pricing_when_billed')}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 max-w-3xl rotate-1 justify-center mx-auto">
        <article className="border border-stone-900/30 rounded-2xl p-5 bg-stone-200/60">
          <div className="flex items-center justify-between">
        <h3 className="m-0 text-xl font-semibold text-stone-900">{t('pricing_what_included_title')}</h3>
        <span className="text-xs px-3 py-1 rounded-full border border-stone-900/30 bg-stone-100 text-stone-700">
          {t('pricing_pill')}
        </span>
          </div>

          <ul className="pl-5 mt-4 space-y-2 text-stone-800">
        {included.map((f: string) => (
          <li key={f} className="leading-snug">
            {f}
          </li>
        ))}
          </ul>

          <div className="mt-5 border-t border-stone-900/15 pt-4">
        <p className="m-0 text-sm font-semibold text-stone-900">{t('pricing_best_for_title')}</p>
        <p className="m-0 mt-1 text-stone-700">
          {t('pricing_best_for_content')}
        </p>
          </div>

          <div className="mt-5 border-t border-stone-900/15 pt-4">
        <p className="m-0 text-sm font-semibold text-stone-900">{t('pricing_donot_include_title')}</p>
        <ul className="pl-5 mt-2 space-y-2 text-stone-700">
          {notIncluded.map((f: string) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
          </div>

          <p className="mt-5 text-xs text-stone-600">
           Install first. Upgrade anytime.
          </p>
        </article>
      </div>
    </div>
  );
};

export default PrincingContent;
