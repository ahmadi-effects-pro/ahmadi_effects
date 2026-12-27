import { en } from './en';
import { fr } from './fr';
import { ar } from './ar';

export type Lang = 'en' | 'fr' | 'ar';
export type Copy = typeof en;

export const languages: Record<Lang, { label: string; short: string; dir: 'ltr' | 'rtl'; path: string; og: string }> = {
  en: { label: 'English', short: 'EN', dir: 'ltr', path: '/', og: 'en_US' },
  fr: { label: 'Français', short: 'FR', dir: 'ltr', path: '/fr/', og: 'fr_FR' },
  ar: { label: 'العربية', short: 'ع', dir: 'rtl', path: '/ar/', og: 'ar_MA' },
};

export const copy: Record<Lang, Copy> = { en, fr, ar };
