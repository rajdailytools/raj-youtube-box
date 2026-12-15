export type AdsterraBannerSlot = '160x300' | '160x600' | '300x250' | '320x50';

export interface AdsterraBannerConfig {
  slot: AdsterraBannerSlot;
  key: string;
  format: 'iframe';
  width: number;
  height: number;
  scriptSrc: string;
  params: Record<string, never>;
}

/**
 * Exact Adsterra ad unit configurations for RajYouTubeBox.online.
 * Keys, dimensions, script URLs, and container IDs are preserved verbatim.
 */
export const ADSTERRA_BANNERS: Record<AdsterraBannerSlot, AdsterraBannerConfig> = {
  '160x300': {
    slot: '160x300',
    key: '16ad75d2e7f076d82b00fced0c261b55',
    format: 'iframe',
    width: 160,
    height: 300,
    scriptSrc: 'https://bicea.org/22/16ad75d2e7f076d82b00fced0c261b55',
    params: {},
  },
  '160x600': {
    slot: '160x600',
    key: '6928ccc5f1ac513b46c991be7b15f6ac',
    format: 'iframe',
    width: 160,
    height: 600,
    scriptSrc: 'https://bicea.org/22/6928ccc5f1ac513b46c991be7b15f6ac',
    params: {},
  },
  '300x250': {
    slot: '300x250',
    key: 'f6f0e04864542c8973c5cf97a0394e01',
    format: 'iframe',
    width: 300,
    height: 250,
    scriptSrc: 'https://bicea.org/22/f6f0e04864542c8973c5cf97a0394e01',
    params: {},
  },
  '320x50': {
    slot: '320x50',
    key: 'd67b1b348d0e17ac1baf6dda7065b3fe',
    format: 'iframe',
    width: 320,
    height: 50,
    scriptSrc: 'https://bicea.org/22/d67b1b348d0e17ac1baf6dda7065b3fe',
    params: {},
  },
} as const;

export const ADSTERRA_NATIVE = {
  scriptSrc: 'https://bicea.org/21/f2b94abe4fe41a164bc97d431977f1d5',
  containerId: 'container-f2b94abe4fe41a164bc97d431977f1d5',
} as const;
