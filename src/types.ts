import type { LocalizedString } from './i18n/LanguageContext';

export type Category = 'ORIGINAL' | 'ULTRA' | 'JUICE' | 'JAVA' | 'RESERVE';

export interface Monster {
  id: string;
  name: string;
  category: Category;
  tagline: LocalizedString;
  description: LocalizedString;
  flavor: LocalizedString;
  /** Dominant can color (vertical gradient anchor). */
  primaryColor: string;
  /** Secondary highlight color used for the centre of the can. */
  secondaryColor: string;
  /** Brand accent — colour of the claw mark printed on the can. */
  accentColor: string;
  /** Colour used for the wordmark on the can. */
  textColor: string;
  caffeine: number;
  sugar: number;
  calories: number;
  taurine: number;
  year: number;
}
