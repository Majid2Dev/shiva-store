'use client';

import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { Pin } from '@/components/Icons';
import type { Location } from './DeliveryMap';

export function AlternateMap({ initial, onChange }: { initial?: Location; onChange: (value?: Location) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<import('leaflet').Map | null>(null);
  const [picked, setPicked] = useState(!!initial);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let disposed = false;
    let observer: ResizeObserver | undefined;
    import('leaflet').then(L => {
      if (disposed || !host.current) return;
      const view = L.map(host.current).setView(initial ? [initial.latitude, initial.longitude] : [35.6892, 51.389], initial ? 17 : 12);
      map.current = view;
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).on('tileload', () => { setLoaded(true); setError(''); })
        .on('tileerror', () => setError('بخشی از نقشه دریافت نشد. اتصال اینترنت را بررسی کنید.')).addTo(view);
      view.on('click', event => { setPicked(true); view.setView(event.latlng, Math.max(view.getZoom(), 16), { animate: false }); });
      view.on('dragstart', () => setPicked(true));
      view.on('movestart', () => onChange());
      observer = new ResizeObserver(() => view.invalidateSize({ pan: false }));
      observer.observe(host.current);
    }).catch(() => setError('نقشه بارگذاری نشد. صفحه را دوباره باز کنید.'));
    return () => { disposed = true; observer?.disconnect(); map.current?.remove(); map.current = null; };
  }, [initial, onChange]);

  return <div className="space-y-3 sm:col-span-2">
    <p className="text-xs leading-6">روی محل تحویل بزنید یا نقشه را زیر پین جابه‌جا کنید. پس از تأیید، نشانی دقیق را بنویسید.</p>
    <div className="relative isolate overflow-hidden rounded-xl">
      <div ref={host} dir="ltr" className="h-64 w-full" />
      <Pin className="pointer-events-none absolute left-1/2 top-1/2 z-[500] size-9 -translate-x-1/2 -translate-y-full fill-white text-red-600" />
    </div>
    {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
    <button type="button" className="rounded-xl bg-[#a33e3c] px-4 py-2 text-xs font-bold text-white disabled:opacity-50"
      disabled={!picked || !loaded} onClick={() => {
        const point = map.current?.getCenter();
        if (point) onChange({ latitude: point.lat, longitude: point.lng, city: '', provice: '', fullAddress: '' });
      }}>تأیید موقعیت روی نقشه</button>
  </div>;
}
