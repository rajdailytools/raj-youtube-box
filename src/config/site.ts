const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;

export const SITE_CONFIG = {
  name: 'RajYouTubeBox',
  tagline: 'Smart YouTube Tools. Made Simple.',
  networkName: 'RajToolBox Network',
  founder: 'Raj Singh Sengar',
  founderCredit: 'Made with ❤️ in India by Raj Singh Sengar.',
  domain: 'rajyoutubebox.online',
  url: viteEnv?.VITE_SITE_URL || 'https://rajyoutubebox.online',
  /**
   * Optional configurable contact email.
   * Set VITE_CONTACT_EMAIL in your environment to enable direct mailto links
   * without hardcoding an unverified email address.
   */
  contactEmail: viteEnv?.VITE_CONTACT_EMAIL || '',
  defaultDescription:
    'Explore free YouTube creator tools for earnings estimates, watch time, monetization progress, thumbnail checks, video duration, upload planning, and growth calculations.',
} as const;

export function buildCanonicalUrl(pathname: string): string {
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleanPath === '/' ? `${base}/` : `${base}${cleanPath}`;
}
