'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle, Phone } from '@/components/Icons';
import { PendingLabel } from '@/components/Skeleton';
import { useCustomerSession } from './CustomerSession';
import { toFa } from '@/lib/format';
import { normalizeDigits } from '@/lib/normalize-digits';

const inputClass = 'w-full rounded-xl border border-gray-200 bg-[#f7f7f8] py-3 text-sm outline-none focus:border-[#e06d69] focus:bg-white focus:ring-4 focus:ring-[#e06d69]/10';
const codeLength = 6;
const emptyCode = () => Array<string>(codeLength).fill('');
const hintClass = 'text-[11px] text-gray-500';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function OtpForm({ onClose, returnTo }: { onClose?: () => void; returnTo?: string }) {
  const { setSignedIn } = useCustomerSession();
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [digits, setDigits] = useState(emptyCode);
  const codeInputs = useRef<Array<HTMLInputElement | null>>([]);
  const submitting = useRef(false);
  const [stage, setStage] = useState<'phone' | 'code' | 'done'>('phone');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const preview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';

  useEffect(() => {
    if (stage === 'code') codeInputs.current[0]?.focus();
  }, [stage]);

  async function submit(action: 'request' | 'verify', code = digits.join('')) {
    if (submitting.current || preview) return;
    setMessage('');
    if (!/^09[0-9]{9}$/.test(phone) || (action === 'verify' && !/^[0-9]{6}$/.test(code))) {
      setMessage(action === 'request' ? 'شماره موبایل را با ۰۹ و در ۱۱ رقم وارد کنید.' : 'کد تأیید باید شش رقم باشد.');
      return;
    }
    submitting.current = true;
    setPending(true);
    try {
      const response = await fetch(basePath + '/api/auth/otp/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, phoneNumber: phone, ...(action === 'verify' ? { code } : {}) }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        if (action === 'verify') {
          setDigits(emptyCode());
          codeInputs.current[0]?.focus();
        }
        const resendFailed = stage === 'code' && action === 'request' && response.status === 400;
        setMessage(resendFailed
          ? 'کد جدید ارسال نشد. اگر کد قبلی هنوز معتبر است، آن را وارد کنید یا کمی بعد دوباره تلاش کنید.'
          : result.message ?? 'انجام درخواست ممکن نشد.');
        return;
      }
      if (action === 'verify') {
        setSignedIn(true);
        if (returnTo) {
          router.replace(returnTo);
          router.refresh();
        }
      }
      setStage(action === 'request' ? 'code' : 'done');
      setDigits(emptyCode());
    } catch {
      setMessage('ارتباط با سرویس ورود برقرار نشد.');
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  function updateCode(index: number, value: string) {
    if (submitting.current) return;
    const incoming = normalizeDigits(value).replace(/[^0-9]/g, '').slice(0, codeLength);
    const start = incoming.length === codeLength ? 0 : index;
    const updated = [...digits];
    if (!incoming) updated[index] = '';
    else Array.from(incoming).slice(0, codeLength - start).forEach((digit, offset) => {
      updated[start + offset] = digit;
    });

    setMessage('');
    setDigits(updated);
    if (incoming && updated.every(Boolean)) {
      void submit('verify', updated.join(''));
    } else if (incoming) {
      codeInputs.current[Math.min(start + incoming.length, codeLength - 1)]?.focus();
    }
  }

  if (stage === 'done') return (
    <div className="py-8 text-center" role="status">
      <CheckCircle className="mx-auto h-12 w-12 text-emerald-500" />
      <p className="mt-3 text-sm font-bold text-gray-800">با موفقیت وارد شدی!</p>
      <Link href={returnTo ?? "/dashboard"} onClick={onClose} className="mt-4 inline-block rounded-xl bg-[#e06d69] px-5 py-2.5 text-[11px] font-bold text-white">{returnTo ? 'ادامهٔ خرید' : 'رفتن به داشبورد'}</Link>
    </div>
  );

  return (
    <form className="space-y-4" onSubmit={event => {
      event.preventDefault();
      void submit(stage === 'phone' ? 'request' : 'verify');
    }}>
      {stage === 'phone' ? <label className="block">
        <span className="mb-1.5 block text-[11px] font-bold text-gray-600">شماره موبایل *</span>
        <span className="relative block">
          <Phone className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input value={phone} onChange={event => setPhone(normalizeDigits(event.target.value).replace(/[^0-9]/g, '').slice(0, 11))}
            autoComplete="tel-national" inputMode="tel" placeholder="۰۹xxxxxxxxx" className={inputClass + ' pl-4 pr-10'} disabled={pending} />
        </span>
      </label> : <fieldset>
        <legend className={hintClass}>کد تأیید شش‌رقمی شماره {toFa(phone)} را وارد کنید.</legend>
        <div className="mt-2 flex justify-between gap-2" dir="ltr">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={input => { codeInputs.current[index] = input; }}
              value={digit}
              onChange={event => updateCode(index, event.target.value)}
              onPaste={event => {
                event.preventDefault();
                const value = event.clipboardData.getData('text');
                if (/[0-9۰-۹٠-٩]/.test(value)) updateCode(index, value);
              }}
              onFocus={event => event.currentTarget.select()}
              onKeyDown={event => {
                if (event.key === 'Backspace' && !digit && index > 0) {
                  event.preventDefault();
                  updateCode(index - 1, '');
                  codeInputs.current[index - 1]?.focus();
                }
              }}
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              inputMode="numeric"
              aria-label={'رقم ' + toFa(String(index + 1))}
              disabled={pending}
              className="h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-[#f7f7f8] text-center text-lg font-black outline-none focus:border-[#e06d69] focus:ring-4 focus:ring-[#e06d69]/10"
            />
          ))}
        </div>
      </fieldset>}
      {preview && <p className={hintClass}>ورود در پیش‌نمایش استاتیک در دسترس نیست.</p>}
      {message && <p role="alert" className="text-[11px] leading-5 text-red-700">{message}</p>}
      <button type="submit" disabled={pending || preview} aria-busy={pending}
        className="w-full rounded-xl bg-[#e06d69] py-3 text-sm font-bold text-white shadow-lg shadow-[#e06d69]/25 transition-colors hover:bg-[#d45853] disabled:opacity-60">
        <PendingLabel pending={pending} label="در حال بررسی">{stage === 'phone' ? 'دریافت کد ورود' : 'تأیید و ورود'}</PendingLabel>
      </button>
      {stage === 'code' && <div className="flex justify-between gap-2 text-[11px]">
        <button type="button" disabled={pending} className="text-gray-500" onClick={() => { setStage('phone'); setDigits(emptyCode()); setMessage(''); }}>ویرایش شماره</button>
        <button type="button" disabled={pending} className="font-bold text-[#e06d69]" onClick={() => void submit('request')}>ارسال مجدد کد</button>
      </div>}
      <p className="pt-1 text-center text-[10px] leading-5 text-gray-400">
        با ورود، <Link href="/policies" className="text-[#e06d69]">قوانین و حریم خصوصی</Link> فروشگاه لیو را می‌پذیری.
      </p>
    </form>
  );
}
