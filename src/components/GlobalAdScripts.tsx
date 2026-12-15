import React, { useEffect } from 'react';
import { HILLTOPADS_SCRIPT, MONETAG_SCRIPTS } from '../config/ads';

type HilltopScriptElement = HTMLScriptElement & {
  settings?: Record<string, unknown>;
};

let globalAdScriptsInitialized = false;

function injectMonetagTag(id: string, zone: string, src: string): void {
  try {
    if (
      document.querySelector(`script[data-rytb-ad="${id}"]`) ||
      document.querySelector(`script[data-zone="${zone}"]`)
    ) {
      return;
    }

    const host = [document.documentElement, document.body].filter(Boolean).pop();
    if (!host) return;

    const script = document.createElement('script');
    script.setAttribute('data-rytb-ad', id);
    script.dataset.zone = zone;
    script.src = src;
    script.async = true;
    script.onerror = () => {
      // Fail silently so ad-blockers or network errors never impact site stability
    };

    host.appendChild(script);
  } catch {
    // Isolate any third-party script initialization error
  }
}

function injectHilltopAdsTag(): void {
  try {
    if (
      document.querySelector(`script[data-rytb-ad="${HILLTOPADS_SCRIPT.id}"]`) ||
      document.querySelector(`script[src*="puzzled-society.com/bjXvV.sBdHGxlv0rYqWZci"]`)
    ) {
      return;
    }

    const d = document;
    const s = d.createElement('script') as HilltopScriptElement;
    const l = d.currentScript || d.scripts[d.scripts.length - 1];

    s.setAttribute('data-rytb-ad', HILLTOPADS_SCRIPT.id);
    s.settings = {};
    s.src = HILLTOPADS_SCRIPT.src;
    s.async = true;
    s.referrerPolicy = HILLTOPADS_SCRIPT.referrerPolicy;
    s.onerror = () => {
      // Fail silently so ad-blockers or network errors never impact site stability
    };

    if (l && l.parentNode) {
      l.parentNode.insertBefore(s, l);
    } else if (d.body) {
      d.body.appendChild(s);
    } else {
      d.documentElement.appendChild(s);
    }
  } catch {
    // Isolate any third-party script initialization error
  }
}

/**
 * Initializes global Monetag (In-Page Push + Vignette) and HilltopAds scripts
 * exactly once across the entire React SPA session, after initial UI mount.
 */
export const GlobalAdScripts: React.FC = () => {
  useEffect(() => {
    if (globalAdScriptsInitialized || typeof document === 'undefined') {
      return;
    }
    globalAdScriptsInitialized = true;

    injectMonetagTag(
      MONETAG_SCRIPTS.inPagePush.id,
      MONETAG_SCRIPTS.inPagePush.zone,
      MONETAG_SCRIPTS.inPagePush.src
    );

    injectMonetagTag(
      MONETAG_SCRIPTS.vignette.id,
      MONETAG_SCRIPTS.vignette.zone,
      MONETAG_SCRIPTS.vignette.src
    );

    injectHilltopAdsTag();
  }, []);

  return null;
};
