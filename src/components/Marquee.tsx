import { ClawLogo } from './ClawLogo';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

const ROW_KEYS: TranslationKey[] = [
  'marquee.unleash',
  'marquee.caffeine',
  'marquee.est',
  'marquee.every',
  'marquee.corona',
  'marquee.volume',
  'marquee.brakes',
];

export function Marquee() {
  const { t, lang } = useLanguage();
  const row = ROW_KEYS.map((k) => t(k));

  return (
    <section id="athletes" className="relative py-20 lg:py-28 overflow-hidden bg-ink">
      {/* Top row: large venom — re-keyed on language change so the loop restarts cleanly */}
      <div className="relative border-y border-venom/40 bg-venom/5">
        <div key={`top-${lang}`} className="flex animate-marquee whitespace-nowrap py-4">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {row.map((tValue, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="font-display text-[clamp(3rem,9vw,8rem)] tracking-tight px-10 text-venom drop-glow-venom flex items-center gap-10"
                >
                  {tValue}
                  <ClawLogo className="w-10 h-12 inline-block" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row: outlined text reverse */}
      <div className="relative border-b border-bone/15">
        <div key={`bot-${lang}`} className="flex animate-marquee-reverse whitespace-nowrap py-4">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {row.map((tValue, i) => (
                <span
                  key={`${dup}-${i}`}
                  className="font-display text-[clamp(2.5rem,7vw,6rem)] tracking-tight px-10 text-stroke-bone flex items-center gap-8"
                >
                  {tValue}
                  <span className="text-venom">●</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
