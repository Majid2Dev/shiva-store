'use client';

import { Close, User } from '@/components/Icons';
import { OtpForm } from './OtpForm';

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative bg-gradient-to-l from-[#e06d69] to-[#c94459] px-6 pb-8 pt-6 text-white">
          <button
            onClick={onClose}
            className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
            aria-label="بستن"
          >
            <Close className="h-4 w-4" />
          </button>
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
            <User className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-black">خوش برگشتی!</h3>
          <p className="mt-1 text-[11px] text-white/80">
            برای ادامه، شماره موبایلت را وارد کن.
          </p>
        </div>

        <div className="p-6"><OtpForm onClose={onClose} /></div>
      </div>
    </div>
  );
}
