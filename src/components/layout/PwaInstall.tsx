'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Close, Download, Share } from '@/components/Icons';

interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const dismissalKey = 'leeo-pwa-install-dismissed-until';
const snooze = 7 * 24 * 60 * 60 * 1000;
const primary = 'rounded-xl bg-[#a33e3c] px-4 py-2 text-sm font-bold text-white hover:bg-[#853332]';
const standaloneQuery = '(display-mode: standalone)';

function subscribeToDisplayMode(onChange: () => void) {
  const media = window.matchMedia(standaloneQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function canOfferInstallation() {
  return window.isSecureContext && !window.matchMedia(standaloneQuery).matches &&
    (navigator as Navigator & { standalone?: boolean }).standalone !== true;
}

const serverInstallationState = () => false;

function wasDismissed() {
  try { return Number(localStorage.getItem(dismissalKey)) > Date.now(); }
  catch { return false; }
}

export default function PwaInstall() {
  const pathname = usePathname();
  const guide = useRef<HTMLDialogElement>(null);
  const available = useSyncExternalStore(subscribeToDisplayMode, canOfferInstallation, serverInstallationState);
  const [installed, setInstalled] = useState(false);
  const [offer, setOffer] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [prompt, setPrompt] = useState<InstallPromptEvent>();
  const showOffer = available && !installed && offer && !pathname?.startsWith('/checkout') && !pathname?.startsWith('/cart') && !pathname?.startsWith('/dashboard');

  useEffect(() => {
    if (!window.isSecureContext) return;
    const capturePrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPrompt(undefined);
      guide.current?.close();
    };
    window.addEventListener('beforeinstallprompt', capturePrompt);
    window.addEventListener('appinstalled', onInstalled);
    const timer = window.setTimeout(() => setOffer(!wasDismissed()), 3500);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', capturePrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  function dismiss() {
    setOffer(false);
    try { localStorage.setItem(dismissalKey, String(Date.now() + snooze)); }
    catch { /* The banner is still dismissed for this visit. */ }
  }

  async function install() {
    if (!prompt) {
      guide.current?.showModal();
      return;
    }
    guide.current?.close();
    setInstalling(true);
    setPrompt(undefined);
    try {
      const { outcome } = await prompt.prompt();
      if (outcome === 'accepted') setInstalled(true);
      else dismiss();
    } catch {
      guide.current?.showModal();
    } finally {
      setInstalling(false);
    }
  }

  if (!available || installed) return null;

  return <li>
    <button type="button" className="inline-flex items-center gap-1 text-gray-600 hover:text-[#a33e3c]"
      onClick={() => guide.current?.showModal()}>
      <Download className="size-4" aria-hidden="true" /> راهنمای نصب فروشگاه لیو
    </button>
    {showOffer && <aside aria-label="پیشنهاد نصب فروشگاه لیو" className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 rounded-2xl border border-[#f1dbdc] bg-white p-4 text-gray-800 shadow-xl sm:start-auto sm:w-[23rem] md:bottom-5 md:end-5">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fbefef] text-[#a33e3c]"><Download className="size-5" aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-black">می‌خوای فروشگاه لیو رو نصب کنی؟</h2>
          <p className="mt-1 text-xs leading-5 text-gray-600">فروشگاه رو از آیکون لیو روی صفحهٔ اصلی دستگاهت باز کن.</p>
        </div>
        <button type="button" aria-label="بستن پیشنهاد نصب" onClick={dismiss} className="grid size-8 shrink-0 place-items-center rounded-lg text-gray-600 hover:bg-gray-100"><Close className="size-4" /></button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" disabled={installing} onClick={() => void install()} className={primary}>{prompt || installing ? 'نصب فروشگاه' : 'راهنمای نصب'}</button>
        {prompt && <button type="button" onClick={() => guide.current?.showModal()} className="text-xs font-bold text-[#a33e3c] underline">راهنمای نصب</button>}
      </div>
    </aside>}
    <dialog ref={guide} aria-labelledby="leeo-install-guide-title" className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl bg-white p-5 text-gray-800 shadow-xl backdrop:bg-black/40 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="leeo-install-guide-title" className="text-lg font-black">راهنمای نصب فروشگاه لیو</h2>
        <button type="button" aria-label="بستن راهنمای نصب" onClick={() => guide.current?.close()} className="grid size-9 place-items-center rounded-lg text-gray-600 hover:bg-gray-100"><Close className="size-5" /></button>
      </div>
      <div className="space-y-3 text-sm leading-6">
        <section className="rounded-xl bg-[#fbefef] p-3">
          <h3 className="flex items-center gap-2 font-bold"><Share className="size-4 text-[#a33e3c]" aria-hidden="true" /> آیفون و آیپد</h3>
          <ol className="list-decimal space-y-1 ps-5 text-gray-700">
            <li>فروشگاه را در Safari باز کنید و «اشتراک‌گذاری» را بزنید.</li>
            <li>«Add to Home Screen» را انتخاب کنید. اگر «Open as Web App» را دیدید، آن را روشن کنید.</li>
            <li>«Add» را بزنید و فروشگاه را از آیکون لیو باز کنید.</li>
          </ol>
        </section>
        <section className="rounded-xl bg-gray-50 p-3">
          <h3 className="font-bold">اندروید</h3>
          <ol className="list-decimal space-y-1 ps-5 text-gray-700">
            <li>فروشگاه را در Chrome باز کنید و منوی سه‌نقطه را بزنید.</li>
            <li>«Install app» یا «Add to Home screen» را انتخاب و نصب را تأیید کنید.</li>
          </ol>
        </section>
        <section className="rounded-xl bg-gray-50 p-3">
          <h3 className="font-bold">رایانه</h3>
          <p className="text-gray-700">در Chrome یا Edge از آیکون نصب کنار نوار آدرس یا گزینهٔ نصب در منوی مرورگر استفاده کنید. در Safari مک، «File → Add to Dock» را انتخاب کنید.</p>
        </section>
        <p className="text-xs text-gray-600">اگر گزینهٔ نصب را نمی‌بینید، این صفحه را مستقیماً در یکی از مرورگرهای بالا باز کنید.</p>
        {prompt && <button type="button" onClick={() => void install()} className={primary}>نصب فروشگاه</button>}
      </div>
    </dialog>
  </li>;
}
