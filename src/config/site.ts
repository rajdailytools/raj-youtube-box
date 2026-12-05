export const SITE_CONFIG = {
  name: 'RajYouTubeBox',
  tagline: 'Smart YouTube Tools. Made Simple.',
  networkName: 'RajToolBox Network',
  founder: 'Raj Singh',
  founderCredit: 'Made with ❤️ in India by Raj Singh.',
  domain: 'rajyoutubebox.online',
  url: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://rajyoutubebox.online',
  /**
   * Optional configurable contact email.
   * Set VITE_CONTACT_EMAIL in your environment to enable direct mailto links
   * without hardcoding an unverified email address.
   */
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '',
  defaultDescription:
    'Explore free YouTube creator tools for earnings estimates, watch time, monetization progress, thumbnail checks, video duration, upload planning, and growth calculations.',
} as const;

export function buildCanonicalUrl(pathname: string): string {
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleanPath === '/' ? `${base}/` : `${base}${cleanPath}`;
}
