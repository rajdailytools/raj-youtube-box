import { useEffect } from 'react';
import { buildCanonicalUrl, SITE_CONFIG } from '../config/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SEOOptions {
  title: string;
  rawTitle?: boolean;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  robots?: string;
  breadcrumbs?: BreadcrumbItem[];
  softwareApplication?: {
    name: string;
    description: string;
    category: string;
  };
  faqs?: Array<{ question: string; answer: string }>;
  extraSchemas?: Array<{ id: string; data: object }>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaTag(attr: 'name' | 'property', key: string) {
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function setCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id: string, data: object | null) {
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = (existing as HTMLScriptElement | null) || document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.setAttribute('data-route-schema', 'true');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function useSEO({
  title,
  rawTitle = false,
  description,
  path,
  type = 'website',
  image,
  robots = 'index, follow',
  breadcrumbs,
  softwareApplication,
  faqs,
  extraSchemas,
}: SEOOptions) {
  useEffect(() => {
    const fullTitle = rawTitle
      ? title
      : title.includes(SITE_CONFIG.name)
        ? title
        : `${title} | ${SITE_CONFIG.name}`;
    const canonicalUrl = buildCanonicalUrl(path);
    const resolvedImage = image
      ? image.startsWith('http')
        ? image
        : buildCanonicalUrl(image)
      : undefined;

    document.title = fullTitle;
    setCanonical(canonicalUrl);

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', robots);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', SITE_CONFIG.name);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);

    if (resolvedImage) {
      setMetaTag('property', 'og:image', resolvedImage);
      setMetaTag('name', 'twitter:image', resolvedImage);
    } else {
      removeMetaTag('property', 'og:image');
      removeMetaTag('name', 'twitter:image');
    }

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);

    if (breadcrumbs && breadcrumbs.length > 0) {
      setJsonLd('route-breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: buildCanonicalUrl(item.path),
        })),
      });
    } else {
      setJsonLd('route-breadcrumb-schema', null);
    }

    if (softwareApplication) {
      setJsonLd('route-software-schema', {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: softwareApplication.name,
        description: softwareApplication.description,
        url: canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: softwareApplication.category,
        operatingSystem: 'Web Browser',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.networkName,
          url: SITE_CONFIG.parentNetworkUrl,
        },
      });
    } else {
      setJsonLd('route-software-schema', null);
    }

    if (faqs && faqs.length > 0) {
      setJsonLd('route-faq-schema', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    } else {
      setJsonLd('route-faq-schema', null);
    }

    // Clear previous extra route schemas before adding new ones
    document.querySelectorAll('script[data-extra-schema="true"]').forEach((el) => el.remove());
    if (extraSchemas && extraSchemas.length > 0) {
      extraSchemas.forEach(({ id, data }) => {
        const script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        script.setAttribute('data-extra-schema', 'true');
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.querySelectorAll('script[data-extra-schema="true"]').forEach((el) => el.remove());
    };
  }, [title, rawTitle, description, path, type, image, robots, breadcrumbs, softwareApplication, faqs, extraSchemas]);
}
