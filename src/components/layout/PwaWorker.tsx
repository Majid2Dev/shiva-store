'use client';

import { useEffect } from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function PwaWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !window.isSecureContext || !('serviceWorker' in navigator)) return;
    void navigator.serviceWorker.register(basePath + '/sw.js', {
      scope: basePath + '/',
      updateViaCache: 'none',
    }).catch(error => console.warn('Leeo service worker registration failed', error));
  }, []);

  return null;
}
