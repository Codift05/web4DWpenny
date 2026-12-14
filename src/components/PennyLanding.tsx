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
