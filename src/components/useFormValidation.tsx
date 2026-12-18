'use client';

import { useId, useState, type FormEvent } from 'react';
import { normalizeDigits } from '@/lib/normalize-digits';

type Field = HTMLInputElement | HTMLTextAreaElement;

function fieldError(field: Field, label: string) {
  const value = normalizeDigits(field.value.trim());
  if (field instanceof HTMLInputElement && field.type === 'checkbox') {
    return field.required && !field.checked ? 'برای ارسال پیام، اجازهٔ تماس را تأیید کنید.' : '';
  }
  if (!value) return field.required ? `لطفاً ${label} را وارد کنید.` : '';
  if (field.name === 'emergencyPhone' && !/^0[0-9]{10}$/.test(value))
    return 'شماره اضطراری را در ۱۱ رقم، همراه با پیش‌شماره وارد کنید.';
  if (field.name === 'fullName' && field.autocomplete === 'name' && !/^\S+\s+\S+/.test(value))
    return 'نام و نام خانوادگی گیرنده را کامل وارد کنید.';
  if (field.name === 'phoneNumber' && !/^09[0-9]{9}$/.test(value))
    return 'شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.';
  if (field.name === 'zipCode' && !/^[0-9]{10}$/.test(value))
    return 'کد پستی را با ۱۰ رقم و بدون خط تیره وارد کنید.';
  if (field.name === 'nationalCode' && !/^[0-9]{10}$/.test(value))
    return 'کد ملی باید ۱۰ رقم باشد.';
  if (field.type === 'email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)))
    return 'ایمیل را به شکل name@example.com وارد کنید.';
  return '';
}

export function useFormValidation() {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(event: FormEvent<HTMLFormElement>) {
    const next: Record<string, string> = {};
    let first: Field | undefined;
    for (const field of Array.from(event.currentTarget.elements)) {
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || field.disabled) continue;
      const message = fieldError(field, field.dataset.label || 'این قسمت');
      if (message) {
        next[field.name] = message;
        first ??= field;
      }
    }
    setErrors(next);
    first?.focus();
    return !first;
  }

  function field(name: string, label: string) {
    return {
      name, 'data-label': label,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? id + name : undefined,
      onInput(event: FormEvent<Field>) {
        if (!errors[name]) return;
        const message = fieldError(event.currentTarget, label);
        setErrors(current => ({ ...current, [name]: message }));
      },
    };
  }

  function error(name: string) {
    return errors[name] && <span id={id + name} role="alert" dir="rtl"
      className="mt-1 block text-right text-xs font-normal leading-5 text-red-700">{errors[name]}</span>;
  }

  return { validate, field, error };
}
