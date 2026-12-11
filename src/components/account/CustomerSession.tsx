'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';
const sessionUrl = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/customer-profile/';
const Session = createContext<{
  signedIn: boolean | undefined;
  setSignedIn: (value: boolean) => void;
}>({ signedIn: false, setSignedIn: () => {} });

export function CustomerSessionProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState<boolean | undefined>(preview ? false : undefined);

  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();
    fetch(sessionUrl, { signal: controller.signal }).then(async response => {
      const active = response.ok && (await response.json()).signedIn === true;
      if (!controller.signal.aborted) setSignedIn(current => current ?? active);
    }).catch(() => {
      if (!controller.signal.aborted) setSignedIn(current => current ?? false);
    });
    return () => controller.abort();
  }, []);

  return <Session.Provider value={{ signedIn, setSignedIn }}>{children}</Session.Provider>;
}

export function useCustomerSession() {
  return useContext(Session);
}

export function useAccountLink() {
  const { signedIn } = useCustomerSession();
  return {
    loading: signedIn === undefined,
    href: signedIn ? '/dashboard/' : '/authentication/?next=%2Fdashboard%2F',
    label: signedIn ? 'پروفایل' : 'ورود / عضویت',
  };
}
