export interface CountryInfo {
  id: string;
  slug: string;
  path: string;
  name: string;
  shortName: string;
  flag: string;
  code: string;
  currency: string;
  currencySymbol: string;
  language: string;
  timezone: string;
  locale: string;
  description: string;
  localizationNote: string;
  seoTitle: string;
  seoDescription: string;
}

/**
 * 10 Supported International Creator Markets on RajYouTubeBox.online.
 * YouTube tools operate worldwide; country pages provide honest localization
 * for currency, language, time zone, and regional tool presets without
 * inventing artificial country-specific differences.
 */
export const COUNTRIES: CountryInfo[] = [
  {
    id: 'india',
    slug: 'india',
    path: '/country/india',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    code: 'IN',
    currency: 'INR',
    currencySymbol: '₹',
    language: 'English / Hindi',
    timezone: 'IST (UTC+5:30)',
    locale: 'en-IN',
    description:
      'Localized YouTube creator calculators and planning utilities configured for INR (₹) and IST time zone workflows.',
    localizationNote:
      'Revenue calculators pre-select Indian Rupee (INR) formatting. All tools work identically for Hindi, English, and regional-language channels.',
    seoTitle: 'YouTube Creator Tools for India (INR) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for creators in India. Estimate earnings in INR (₹), check thumbnails, plan IST upload schedules, and optimize video SEO.',
  },
  {
    id: 'usa',
    slug: 'usa',
    path: '/country/usa',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    code: 'US',
    currency: 'USD',
    currencySymbol: '$',
    language: 'English (US)',
    timezone: 'EST / PST (UTC-5 to -8)',
    locale: 'en-US',
    description:
      'YouTube creator calculators, SEO generators, and planning tools configured for USD ($) and US publishing workflows.',
    localizationNote:
      'Revenue calculators pre-select US Dollar (USD) formatting. Use your own YouTube Studio RPM and audience data for realistic estimates.',
    seoTitle: 'YouTube Creator Tools for USA (USD) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for US creators. Estimate ad revenue in USD ($), plan video titles and tags, inspect thumbnails, and track channel growth.',
  },
  {
    id: 'uk',
    slug: 'uk',
    path: '/country/uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    code: 'GB',
    currency: 'GBP',
    currencySymbol: '£',
    language: 'English (UK)',
    timezone: 'GMT / BST (UTC+0 / +1)',
    locale: 'en-GB',
    description:
      'YouTube creator tools and analytics calculators configured for GBP (£) and UK time zone scheduling.',
    localizationNote:
      'Revenue calculators pre-select British Pound (GBP) formatting. All metadata, thumbnail, and upload planning tools follow worldwide YouTube specs.',
    seoTitle: 'YouTube Creator Tools for United Kingdom (GBP) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for UK creators. Calculate estimated revenue in GBP (£), build upload schedules, and generate YouTube SEO metadata.',
  },
  {
    id: 'canada',
    slug: 'canada',
    path: '/country/canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    code: 'CA',
    currency: 'CAD',
    currencySymbol: 'CA$',
    language: 'English / French',
    timezone: 'EST / PST (UTC-5 to -8)',
    locale: 'en-CA',
    description:
      'YouTube creator utilities and calculators configured for CAD (CA$) and bilingual Canadian creator workflows.',
    localizationNote:
      'Revenue calculators pre-select Canadian Dollar (CAD) formatting. Enter RPM values directly in CAD from your YouTube Studio dashboard.',
    seoTitle: 'YouTube Creator Tools for Canada (CAD) — RajYouTubeBox',
    seoDescription:
      'Free YouTube creator tools localized for Canada. Estimate earnings in CAD (CA$), verify thumbnails, calculate watch hours, and optimize video SEO.',
  },
  {
    id: 'australia',
    slug: 'australia',
    path: '/country/australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    code: 'AU',
    currency: 'AUD',
    currencySymbol: 'A$',
    language: 'English (AU)',
    timezone: 'AEST (UTC+10)',
    locale: 'en-AU',
    description:
      'YouTube creator tools and revenue estimators configured for AUD (A$) and Australian Eastern time zone planning.',
    localizationNote:
      'Revenue calculators pre-select Australian Dollar (AUD) formatting. All tools run locally in your browser with no account access required.',
    seoTitle: 'YouTube Creator Tools for Australia (AUD) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for Australian creators. Calculate estimates in AUD (A$), plan consistent upload calendars, and optimize titles & tags.',
  },
  {
    id: 'germany',
    slug: 'germany',
    path: '/country/germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    code: 'DE',
    currency: 'EUR',
    currencySymbol: '€',
    language: 'German / English',
    timezone: 'CET / CEST (UTC+1 / +2)',
    locale: 'de-DE',
    description:
      'YouTube creator utilities and analytics calculators configured for EUR (€) and Central European scheduling.',
    localizationNote:
      'Revenue calculators pre-select Euro (EUR) formatting. SEO and title generators accept German or English topic inputs.',
    seoTitle: 'YouTube Creator Tools for Germany (EUR) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for creators in Germany. Estimate revenue in EUR (€), check thumbnail specs, plan video uploads, and track channel growth.',
  },
  {
    id: 'france',
    slug: 'france',
    path: '/country/france',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    code: 'FR',
    currency: 'EUR',
    currencySymbol: '€',
    language: 'French / English',
    timezone: 'CET / CEST (UTC+1 / +2)',
    locale: 'fr-FR',
    description:
      'YouTube creator calculators and planning utilities configured for EUR (€) and French/European time zone workflows.',
    localizationNote:
      'Revenue calculators pre-select Euro (EUR) formatting. Generators support both French and English keywords for titles, tags, and descriptions.',
    seoTitle: 'YouTube Creator Tools for France (EUR) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for creators in France. Estimate earnings in EUR (€), inspect thumbnails locally, and streamline video production planning.',
  },
  {
    id: 'uae',
    slug: 'uae',
    path: '/country/uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    code: 'AE',
    currency: 'AED',
    currencySymbol: 'AED ',
    language: 'Arabic / English',
    timezone: 'GST (UTC+4)',
    locale: 'en-AE',
    description:
      'YouTube creator tools and calculators configured for AED and Gulf Standard Time publishing schedules.',
    localizationNote:
      'Revenue calculators pre-select UAE Dirham (AED) formatting. Use these browser utilities for English, Arabic, or multilingual channels.',
    seoTitle: 'YouTube Creator Tools for UAE (AED) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for creators in the UAE. Estimate ad revenue in AED, plan GST upload schedules, and optimize YouTube metadata.',
  },
  {
    id: 'singapore',
    slug: 'singapore',
    path: '/country/singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    code: 'SG',
    currency: 'SGD',
    currencySymbol: 'S$',
    language: 'English / Multilingual',
    timezone: 'SGT (UTC+8)',
    locale: 'en-SG',
    description:
      'YouTube creator calculators and content tools configured for SGD (S$) and Singapore Time scheduling.',
    localizationNote:
      'Revenue calculators pre-select Singapore Dollar (SGD) formatting. All tools work smoothly for regional Southeast Asian and global audiences.',
    seoTitle: 'YouTube Creator Tools for Singapore (SGD) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for creators in Singapore. Calculate estimates in SGD (S$), verify thumbnails, and plan video publishing calendars.',
  },
  {
    id: 'japan',
    slug: 'japan',
    path: '/country/japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    code: 'JP',
    currency: 'JPY',
    currencySymbol: '¥',
    language: 'Japanese / English',
    timezone: 'JST (UTC+9)',
    locale: 'ja-JP',
    description:
      'YouTube creator utilities and analytics calculators configured for JPY (¥) and Japan Standard Time workflows.',
    localizationNote:
      'Revenue calculators pre-select Japanese Yen (JPY) formatting without decimals. Enter your RPM directly in JPY based on your channel analytics.',
    seoTitle: 'YouTube Creator Tools for Japan (JPY) — RajYouTubeBox',
    seoDescription:
      'Free YouTube tools localized for creators in Japan. Estimate earnings in JPY (¥), plan JST upload schedules, and check video file sizes and thumbnails.',
  },
];

export function getCountryBySlug(slug: string): CountryInfo | undefined {
  const clean = slug.toLowerCase().replace(/^\/+|\/+$/g, '');
  return COUNTRIES.find((c) => c.slug === clean || c.id === clean);
}
