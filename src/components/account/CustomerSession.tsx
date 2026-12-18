'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';
const sessionUrl = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/customer-profile/';
const Session = createContext<{
  phoneNumber?: string;
  fullName: string;
  signedIn: boolean | undefined;
  setSignedIn: (value: boolean) => void;
}>({ fullName: '', signedIn: false, setSignedIn: () => {} });

export function CustomerSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<{ signedIn: boolean | undefined; phoneNumber?: string; fullName: string }>({
    signedIn: preview ? false : undefined, fullName: '',
  });
  const [revision, setRevision] = useState(0);

  function setSignedIn(value: boolean) {
    setSession(current => ({ signedIn: value, phoneNumber: value ? current.phoneNumber : undefined, fullName: value ? current.fullName : '' }));
    setRevision(n => n + 1);
  }

  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();
    fetch(sessionUrl, { signal: controller.signal, cache: 'no-store' }).then(async response => {
      if (!response.ok) throw new Error('Profile unavailable');
      const data = await response.json();
      const signedIn = data.signedIn === true;
      if (!controller.signal.aborted) setSession({
        signedIn, phoneNumber: signedIn ? data.phoneNumber : undefined, fullName: signedIn && typeof data.fullName === 'string' ? data.fullName : '',
      });
    }).catch(() => {
      if (!controller.signal.aborted) setSession(current => current.signedIn === undefined
        ? { signedIn: false, fullName: '' } : current);
    });
    return () => controller.abort();
  }, [revision]);

  return <Session.Provider value={{ ...session, setSignedIn }}>{children}</Session.Provider>;
}

export function useCustomerSession() {
  return useContext(Session);
}

export function useAccountLink() {
  const { signedIn, fullName } = useCustomerSession();
  return {
    loading: signedIn === undefined,
    href: signedIn ? '/dashboard/' : '/authentication/?next=%2Fdashboard%2F',
    label: signedIn ? fullName || 'حساب من' : 'ورود / عضویت',
  };
}
