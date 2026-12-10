'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { Bag, Bell, ChevronLeft, Heart, Home, Phone, Pin, User, Wallet } from '@/components/Icons';
import { AccountLogout } from './AccountTools';

const sections = [
  { key: 'overview', label: 'داشبورد', Icon: Home },
  { key: 'orders', label: 'سفارش‌های من', Icon: Bag },
  { key: 'transactions', label: 'تراکنش‌ها', Icon: Wallet },
  { key: 'addresses', label: 'آدرس‌ها', Icon: Pin },
  { key: 'wishlist', label: 'علاقه‌مندی‌ها', Icon: Heart },
  { key: 'support', label: 'پشتیبانی', Icon: Phone },
  { key: 'updates', label: 'اعلان‌ها', Icon: Bell },
  { key: 'profile', label: 'پروفایل', Icon: User },
] as const;
export type DashboardSection = typeof sections[number]['key'];
const Navigation = createContext<((section: DashboardSection) => void) | null>(null);

export function DashboardButton({ section, children, className }: { section: DashboardSection; children: ReactNode; className?: string }) {
  const change = useContext(Navigation);
  return <button type="button" className={className} onClick={() => change?.(section)}>{children}</button>;
}

export function DashboardTabs({ identity, panels }: { identity: ReactNode; panels: Record<DashboardSection, ReactNode> }) {
  const [active, setActive] = useState<DashboardSection>('overview');
  return <Navigation.Provider value={setActive}>
    <div className="grid items-start gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="space-y-3">
        {identity}
        <nav aria-label="منوی حساب مشتری" className="grid grid-cols-2 gap-1 rounded-2xl bg-white p-2 sm:grid-cols-4 lg:grid-cols-1">
          {sections.map(({ key, label, Icon }) => <button key={key} type="button" aria-pressed={key === active}
            aria-controls="dashboard-panel" onClick={() => setActive(key)}
            className={`flex items-center gap-2 rounded-xl px-2.5 py-2.5 text-right text-xs font-bold ${key === active ? 'bg-[#e06d69] text-white shadow-sm shadow-[#e06d69]/30' : 'text-gray-700 hover:bg-[#fbefef]'}`}>
            <Icon className="size-4" aria-hidden="true" />{label}<ChevronLeft className="ms-auto size-3" aria-hidden="true" />
          </button>)}
          <AccountLogout />
        </nav>
      </aside>

      <div id="dashboard-panel" role="region" aria-label={sections.find(section => section.key === active)?.label} className="min-w-0">
        {panels[active]}
      </div>
    </div>
  </Navigation.Provider>;
}
