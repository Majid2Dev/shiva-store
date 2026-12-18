'use client';

import { useEffect, useRef, useState } from 'react';
import '@neshan-maps-platform/mapbox-gl/dist/NeshanMapboxGl.css';
import { AlternateMap } from './AlternateMap';
import { Pin } from '@/components/Icons';

export type Location = { latitude: number; longitude: number; city: string; provice: string; fullAddress: string };
const endpoint = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/api/neshan/';
type MapInstance = InstanceType<typeof import('@neshan-maps-platform/mapbox-gl').Map>;

export function DeliveryMap({ initial, onChange }: { initial?: Location; onChange: (value?: Location) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<MapInstance | null>(null);
  const request = useRef<AbortController | null>(null);
  const [status, setStatus] = useState('در حال دریافت نقشه…');
  const [alternate, setAlternate] = useState(false);
  const [positioned, setPositioned] = useState(!!initial);
  const [ready, setReady] = useState(false);
  const [retry, setRetry] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (alternate) return;
    const controller = new AbortController();
    let loaded = false;
    const timeout = window.setTimeout(() => {
      if (!loaded) {
        controller.abort();
        setFailed(true);
        setStatus('بارگذاری نقشه طول کشید. اتصال اینترنت را بررسی کنید.');
      }
    }, 20000);
    async function start() {
      const response = await fetch(endpoint, { signal: controller.signal });
      if (!response.ok) throw new Error();
      const { mapKey } = await response.json();
      const sdk = (await import('@neshan-maps-platform/mapbox-gl')).default;
      if (!host.current || controller.signal.aborted) return;
      const instance = new sdk.Map({ container: host.current, mapKey, mapType: sdk.Map.mapTypes.neshanVector,
        center: initial ? [initial.longitude, initial.latitude] : [51.389, 35.6892], zoom: initial ? 17 : 12, pitch: 0 });
      map.current = instance;
      instance.on('load', () => { loaded = true; setReady(true); setStatus('نقشه را جابه‌جا کنید تا پین روی محل تحویل قرار بگیرد.'); });
      instance.on('click', event => {
        setPositioned(true);
        instance.easeTo({ center: event.lngLat, zoom: Math.max(instance.getZoom(), 16) });
      });
      instance.on('dragstart', () => setPositioned(true));
      instance.on('movestart', () => {
        if (!loaded) return;
        request.current?.abort();
        onChange();
        setStatus('پس از انتخاب محل، دکمهٔ تأیید موقعیت را بزنید.');
      });
      let width = host.current.clientWidth;
      const resize = new ResizeObserver(() => {
        if (host.current && host.current.clientWidth !== width) {
          width = host.current.clientWidth;
          instance.resize();
        }
      });
      resize.observe(host.current);
      controller.signal.addEventListener('abort', () => { resize.disconnect(); instance.remove(); map.current = null; });
    }
    start().catch(() => {
      if (!controller.signal.aborted) { window.clearTimeout(timeout); setFailed(true); setStatus('نقشهٔ نشان در دسترس نیست. دوباره تلاش کنید.'); }
    });
    return () => { window.clearTimeout(timeout); controller.abort(); request.current?.abort(); };
  }, [retry, onChange, initial, alternate]);

  function locate() {
    if (!navigator.geolocation) { setStatus('موقعیت خود را روی نقشه مشخص کنید.'); return; }
    setStatus('در حال پیدا کردن موقعیت شما…');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (!map.current) return;
      setPositioned(true);
      map.current.easeTo({ center: [coords.longitude, coords.latitude], zoom: 17 });
    }, () => setStatus('موقعیت دستگاه در دسترس نیست. محل تحویل را روی نقشه انتخاب کنید.'),
    { enableHighAccuracy: true, timeout: 10000 });
  }

  async function resolve() {
    if (!positioned) { setStatus('ابتدا روی نقشه بزنید یا آن را جابه‌جا کنید.'); return; }
    if (!map.current || map.current.isMoving()) return;
    const { lat, lng } = map.current.getCenter();
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setStatus('در حال دریافت نشانی از نشان…');
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latitude: lat, longitude: lng }), signal: controller.signal });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (!controller.signal.aborted) { onChange(data); setStatus('موقعیت تأیید شد. نشانی را بررسی کنید.'); }
    } catch {
      if (!controller.signal.aborted) setStatus('نشانی پیدا نشد. پین را نزدیک‌تر به خیابان بگذارید و دوباره تلاش کنید.');
    }
  }

  if (alternate) return <AlternateMap initial={initial} onChange={onChange} />;
  return <div className="space-y-2 sm:col-span-2">
    <strong className="text-sm">محل تحویل روی نقشهٔ نشان</strong>
    <div className={failed ? 'hidden' : 'relative overflow-hidden rounded-xl bg-gray-100'}>
      <div ref={host} dir="ltr" className="h-56 w-full" />
      {ready && <Pin className="pointer-events-none absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-full fill-white text-red-600" />}
    </div>
    <p role="status" className="text-xs leading-5">{status}</p>
    {failed && <button type="button" className="ml-3 rounded-xl bg-[#a33e3c] px-3 py-2 text-xs font-bold text-white"
      onClick={() => setAlternate(true)}>انتخاب روی نقشهٔ OpenStreetMap</button>}
    {ready && <button type="button" onClick={locate} className="ml-3 py-2 text-xs font-bold text-[#a33e3c]">موقعیت من</button>}
    <button type="button" className="rounded-lg border border-coral px-4 py-2 text-xs font-bold text-[#a33e3c]"
      disabled={!ready && !failed} onClick={failed ? () => { setFailed(false); setRetry(n => n + 1); } : resolve}>
      {failed ? 'تلاش دوباره' : 'تأیید موقعیت و دریافت نشانی'}
    </button>
  </div>;
}
