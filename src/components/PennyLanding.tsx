'use client';

import { useEffect, useState } from 'react';
import { PENNY_RELEASE } from '@/config/downloads';

interface DownloadStats {
  total: number;
  android: number;
  ios: number;
  live: boolean;
}

export function PennyLanding() {
  const [stats, setStats] = useState<DownloadStats | null>(null);
  const [copiedKey, setCopiedKey] = useState<'sha' | 'xtool' | null>(null);
  const [detectedOs, setDetectedOs] = useState<'android' | 'ios' | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) setDetectedOs('android');
    else if (/iPhone|iPad|iPod/i.test(ua)) setDetectedOs('ios');

    let active = true;
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/downloads', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as DownloadStats;
        if (active) setStats(data);
      } catch {
        // Diamkan bila offline; angka akan coba muat lagi pada interval berikut.
      }
    };

    fetchStats();
    const timer = window.setInterval(fetchStats, 30_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

