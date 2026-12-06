'use client';

import { useEffect, useState } from 'react';

export function useOfferExpiry(deadline?: number) {
  const [expiredDeadline, setExpiredDeadline] = useState<number>();
  useEffect(() => {
    if (deadline === undefined) return;
    const end = deadline;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function check() {
      const remaining = end - Date.now();
      if (remaining <= 0) setExpiredDeadline(end);
      else timer = setTimeout(check, Math.min(remaining, 2_147_483_647));
    }
    check();
    return () => clearTimeout(timer);
  }, [deadline]);
  return deadline !== undefined && expiredDeadline === deadline;
}
