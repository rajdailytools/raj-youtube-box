import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ADSTERRA_BANNERS,
  ADSTERRA_NATIVE,
  type AdsterraBannerConfig,
  type AdsterraBannerSlot,
} from '../config/ads';

/**
 * Subscribes to a CSS media query so device-specific ads (e.g. mobile 320x50 or
 * desktop 160x300/160x600 sidebars) only initialize when their viewport matches.
 * Prevents hidden duplicate script loads and protects performance.
 */
function useMediaQuery(query: string | undefined): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (!query) return true;
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!query || typeof window === 'undefined' || !window.matchMedia) {
      setMatches(true);
      return;
    }
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, [query]);

  return matches;
}

/**
 * Builds an isolated HTML document for an Adsterra iframe banner.
 * Each unit runs inside its own iframe window context so `atOptions` can NEVER
 * be overwritten by another Adsterra unit mounted on the same page, and any
 * third-party network failure is safely isolated from the React app.
 */
function buildBannerSrcDoc(config: AdsterraBannerConfig): string {
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center;width:100%;height:100%;}</style>',
    '</head>',
    '<body>',
    '<script>',
    `  atOptions = {`,
    `    'key' : '${config.key}',`,
    `    'format' : '${config.format}',`,
    `    'height' : ${config.height},`,
    `    'width' : ${config.width},`,
    `    'params' : {}`,
    '  };',
    '</script>',
    `<script data-cfasync="false" src="${config.scriptSrc}"></script>`,
    '</body>',
    '</html>',
  ].join('\n');
}

interface AdsterraBannerProps {
  slot: AdsterraBannerSlot;
  /** Optional media query controlling when this ad mounts (e.g. "(min-width: 1280px)") */
  mediaQuery?: string;
  className?: string;
  label?: string;
}

export const AdsterraBanner: React.FC<AdsterraBannerProps> = ({
  slot,
  mediaQuery,
  className = '',
  label = 'Advertisement',
}) => {
  const config = ADSTERRA_BANNERS[slot];
  const isVisibleViewport = useMediaQuery(mediaQuery);
  const srcDoc = useMemo(() => buildBannerSrcDoc(config), [config]);

  if (!isVisibleViewport) {
    return null;
  }

  return (
    <aside
      aria-label={`${label} ${config.width}x${config.height}`}
      data-ad-network="adsterra"
      data-ad-slot={config.slot}
      className={`w-full max-w-full flex flex-col items-center justify-center ${className}`}
    >
      <span className="mb-1.5 text-[10px] font-medium tracking-wide text-[#69717C]/80 dark:text-[#9BA3B0]/70 select-none">
        {label}
      </span>
      <div
        className="overflow-x-auto overflow-y-hidden rounded-xl border border-[#E9EAEE] dark:border-[#242A36] bg-[#F8F9FB] dark:bg-[#141820] flex items-center justify-center shrink-0 max-w-full"
        style={{
          width: `min(100%, ${config.width}px)`,
          height: `${config.height}px`,
          minHeight: `${config.height}px`,
        }}
      >
        <iframe
          title={`Adsterra ${config.width}x${config.height} Banner`}
          srcDoc={srcDoc}
          width={config.width}
          height={config.height}
          scrolling="no"
          frameBorder={0}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          className="block border-0 bg-transparent"
          style={{ width: `${config.width}px`, height: `${config.height}px` }}
        />
      </div>
    </aside>
  );
};

interface AdsterraNativeBannerProps {
  className?: string;
  label?: string;
}

/**
 * Adsterra Native Banner with exact container ID preservation.
 * Prevents duplicate script injection across React StrictMode / SPA navigation
 * and isolates network load failures gracefully.
 */
export const AdsterraNativeBanner: React.FC<AdsterraNativeBannerProps> = ({
  className = '',
  label = 'Sponsored Content',
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = wrapperRef.current;
    if (!host) return;

    let cancelled = false;
    setFailed(false);

    try {
      // Remove any stale native script inside this wrapper before re-initializing
      const existingScripts = host.querySelectorAll('script[data-adsterra-native="true"]');
      existingScripts.forEach((node) => node.remove());

      const targetContainer = host.querySelector(`#${ADSTERRA_NATIVE.containerId}`);
      if (targetContainer) {
        targetContainer.innerHTML = '';
      }

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute('data-adsterra-native', 'true');
      script.src = ADSTERRA_NATIVE.scriptSrc;
      script.onerror = () => {
        if (!cancelled) {
          setFailed(true);
        }
      };

      host.insertBefore(script, host.firstChild);
    } catch {
      if (!cancelled) {
        setFailed(true);
      }
    }

    return () => {
      cancelled = true;
      try {
        if (host) {
          const injected = host.querySelectorAll('script[data-adsterra-native="true"]');
          injected.forEach((node) => node.remove());
          const targetContainer = host.querySelector(`#${ADSTERRA_NATIVE.containerId}`);
          if (targetContainer) {
            targetContainer.innerHTML = '';
          }
        }
      } catch {
        // Ignore cleanup errors on route transitions
      }
    };
  }, []);

  if (failed) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      data-ad-network="adsterra"
      data-ad-slot="native-banner"
      className={`w-full rounded-2xl border border-[#E9EAEE] dark:border-[#242A36] bg-[#F8F9FB]/70 dark:bg-[#141820]/70 p-4 sm:p-5 ${className}`}
    >
      <p className="mb-2 text-[10px] font-medium tracking-wide text-[#69717C]/80 dark:text-[#9BA3B0]/70 select-none">
        {label}
      </p>
      <div ref={wrapperRef} className="min-h-[96px] w-full overflow-hidden">
        <div id={ADSTERRA_NATIVE.containerId} />
      </div>
    </aside>
  );
};
