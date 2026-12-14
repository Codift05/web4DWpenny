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

  function onDownloadClick(platform: 'android' | 'ios') {
    setStats((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        total: prev.total + 1,
        android: platform === 'android' ? prev.android + 1 : prev.android,
        ios: platform === 'ios' ? prev.ios + 1 : prev.ios,
      };
    });
  }

  async function copyText(key: 'sha' | 'xtool', text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 1600);
  }

  const fmt = (n: number) => n.toLocaleString('id-ID');

  return (
    <>
      {/* Topbar Minimalis */}
      <header className="topbar" id="top">
        <div className="container topbar-inner">
          <a className="brand" href="#top" aria-label="Penny">
            <img
              src="/assets/icon/penny_icon_rounded.png"
              alt=""
              width={32}
