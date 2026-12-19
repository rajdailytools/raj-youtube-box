import { useEffect, useState } from 'react';
import { getCountryBySlug } from '../data/countries';

const STORAGE_KEY = 'rytb-preferred-country';
const REMEMBER_KEY = 'rytb-remember-country';

export function getSavedCountryPreference(): { country: string; remember: boolean } {
  if (typeof window === 'undefined') {
    return { country: 'all', remember: false };
  }
  try {
    const remember = window.localStorage.getItem(REMEMBER_KEY) === 'true';
    const stored = window.localStorage.getItem(STORAGE_KEY) || 'all';
    if (remember && stored !== 'all' && getCountryBySlug(stored)) {
      return { country: stored, remember: true };
    }
    return { country: 'all', remember };
  } catch {
    return { country: 'all', remember: false };
  }
}

export function useCountryPreference() {
  const [remember, setRememberState] = useState<boolean>(
    () => getSavedCountryPreference().remember
  );
  const [preferredCountry, setPreferredCountryState] = useState<string>(
    () => getSavedCountryPreference().country
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(REMEMBER_KEY, remember ? 'true' : 'false');
      if (remember && preferredCountry !== 'all') {
        window.localStorage.setItem(STORAGE_KEY, preferredCountry);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [remember, preferredCountry]);

  const setPreferredCountry = (slug: string) => {
    setPreferredCountryState(slug);
    try {
      if (remember) {
        if (slug === 'all') {
          window.localStorage.removeItem(STORAGE_KEY);
        } else {
          window.localStorage.setItem(STORAGE_KEY, slug);
        }
      }
    } catch {
      // Ignore storage errors
    }
  };

  const toggleRemember = (nextValue?: boolean) => {
    setRememberState((prev) => (typeof nextValue === 'boolean' ? nextValue : !prev));
  };

  const clearPreference = () => {
    setPreferredCountryState('all');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return {
    preferredCountry,
    remember,
    setPreferredCountry,
    toggleRemember,
    clearPreference,
  };
}
