const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;

export const SITE_CONFIG = {
  name: 'RajYouTubeBox',
  title: 'RajYouTubeBox — YouTube Creator Tools & Resources',
  tagline: 'Create Smarter. Optimize Better. Grow Your Channel.',
  networkName: 'RajToolBox Network',
  parentNetworkUrl: 'https://www.rajtoolbox.com/',
  founder: 'Raj Singh Sengar',
  founderEducation: 'B.Sc. Physics',
  founderRole: 'Founder of RajToolBox Network',
  founderPhoto: '/assets/aistudio/1798105788942_f4e31304.jpg',
  founderCredit: 'Founded by Raj Singh Sengar · B.Sc. Physics.',
  domain: 'rajyoutubebox.online',
  url: viteEnv?.VITE_SITE_URL || 'https://rajyoutubebox.online',
  contactEmail: viteEnv?.VITE_CONTACT_EMAIL || 'rajdailytools@gmail.com',
  defaultDescription:
    'RajYouTubeBox provides free browser-based YouTube creator tools, calculators, SEO generators, thumbnail checkers, and practical creator guides. Part of the RajToolBox Network.',
} as const;

export function buildCanonicalUrl(pathname: string): string {
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleanPath === '/' ? `${base}/` : `${base}${cleanPath}`;
}
