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
  const [sourceUrl, setSourceUrl] = useState(
    'https://raw.githubusercontent.com/Codift05/web4DWpenny/main/public/altstore.json',
  );

  useEffect(() => {
    setSourceUrl(`${window.location.origin}/altstore.json`);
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
              width={30}
              height={30}
              className="brand-icon"
            />
            <span className="brand-name">Penny</span>
            <span className="brand-ver">v{PENNY_RELEASE.version}</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi">
            <a href="#unduh">Panduan</a>
            <a href="#dukung">Dukung</a>
            <a href={PENNY_RELEASE.links.repo} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </nav>

          <a href="#unduh" className="nav-mobile-link">
            Panduan
          </a>

          <a href="#unduh" className="btn btn-dark btn-sm nav-desktop-cta">
            Unduh
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-meta-line">
                <span className="live-stat num" aria-live="polite">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4v11" />
                    <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
                    <path d="M5 20h14" />
                  </svg>
                  {stats === null ? 'Memuat...' : `${fmt(stats.total)} unduhan`}
                </span>
              </div>

              <h1>
                Catat jajan 5 detik.
                <br />
                Tanpa ribet, tanpa login.
              </h1>

              <p className="hero-sub">Keuangan pribadi 100% offline di HP kamu.</p>

              <div className="hero-actions">
                <a
                  href={PENNY_RELEASE.android.url}
                  onClick={() => onDownloadClick('android')}
                  className="btn btn-lime"
                >
                  <span>Android</span>
                  <span className="btn-meta">.apk</span>
                </a>

                <a
                  href={PENNY_RELEASE.ios.url}
                  onClick={() => onDownloadClick('ios')}
                  className="btn btn-dark"
                >
                  <span>iOS</span>
                  <span className="btn-meta">.ipa</span>
                </a>
              </div>
            </div>

            <div className="mockup-stage" aria-label="Pratinjau aplikasi Penny di iPhone">
              <img
                src="/assets/desain%20mockup/mockup-beranda.png"
                alt="Layar Beranda Penny"
                className="mockup-phone mockup-primary"
                width={450}
                height={1133}
              />
              <img
                src="/assets/desain%20mockup/mockup-analitik.png"
                alt="Layar Analitik Penny"
                className="mockup-phone mockup-secondary"
                width={663}
                height={972}
              />
            </div>
          </div>
        </section>

        {/* 3 Poin Inti */}
        <section className="points-section" aria-label="Ringkasan fitur">
          <div className="container points-grid">
            <div className="point-item">
              <h2>Jatah harian otomatis</h2>
              <p>Anggaran dibagi sisa hari, segar otomatis tiap pukul 00.00.</p>
            </div>

            <div className="point-item">
              <h2>88+ logo &amp; analitik</h2>
              <p>Numpad cepat, grafik 7 hari interaktif, dan rekap bulanan.</p>
            </div>

            <div className="point-item">
              <h2>100% lokal di SQLite</h2>
              <p>Tanpa akun atau server. Export PDF, CSV, dan JSON kapan saja.</p>
            </div>
          </div>
        </section>

        {/* Bagian Unduh & Panduan Pasang */}
        <section className="download-section" id="unduh">
          <div className="container">
            <div className="section-bar">
              <h2>Unduh &amp; Pasang</h2>
              <p>Mulai bersih dari Rp 0.</p>
            </div>

            <div className="download-split">
              {/* Android */}
              <article className="dl-panel">
                <div className="dl-top">
                  <div>
                    <div className="dl-platform">
                      <span className="dl-os">Android</span>
                      {stats !== null && (
                        <span className="dl-count num">{fmt(stats.android)} unduhan</span>
                      )}
                    </div>
                    <h3>{PENNY_RELEASE.android.fileName}</h3>
                  </div>
                  {detectedOs === 'android' && <span className="dl-detected">Perangkatmu</span>}
                </div>

                <div className="dl-specs">
                  <span>v{PENNY_RELEASE.build}</span>
                  <span>{PENNY_RELEASE.android.size}</span>
                  <span>{PENNY_RELEASE.android.arch}</span>
                </div>

                <a
                  href={PENNY_RELEASE.android.url}
                  onClick={() => onDownloadClick('android')}
                  className="btn btn-lime btn-block"
                >
                  Unduh APK Android
                </a>

                <div className="code-line">
                  <span className="code-tag">SHA-256</span>
                  <code>{PENNY_RELEASE.android.sha256}</code>
                  <button
                    type="button"
                    className={`btn-copy ${copiedKey === 'sha' ? 'is-copied' : ''}`}
                    onClick={() => copyText('sha', PENNY_RELEASE.android.sha256)}
                  >
                    {copiedKey === 'sha' ? 'Tersalin' : 'Salin'}
                  </button>
                </div>

                <ol className="install-steps">
                  <li>Unduh dan buka berkas APK.</li>
                  <li>
                    Aktifkan <em>Izinkan dari sumber ini</em> bila diminta.
                  </li>
                  <li>
                    Ketuk <strong>Instal</strong>.
                  </li>
                </ol>
              </article>

              {/* iOS */}
              <article className="dl-panel">
                <div className="dl-top">
                  <div>
                    <div className="dl-platform">
                      <span className="dl-os">iOS (iPhone)</span>
                      {stats !== null && (
                        <span className="dl-count num">{fmt(stats.ios)} unduhan</span>
                      )}
                    </div>
                    <h3>{PENNY_RELEASE.ios.fileName}</h3>
                  </div>
                  {detectedOs === 'ios' && <span className="dl-detected">Perangkatmu</span>}
                </div>

                <div className="dl-specs">
                  <span>v{PENNY_RELEASE.build}</span>
                  <span>{PENNY_RELEASE.ios.size}</span>
                  <span>Sideload</span>
                </div>

                <a
                  href={PENNY_RELEASE.ios.url}
                  onClick={() => onDownloadClick('ios')}
                  className="btn btn-dark btn-block"
                >
                  Unduh IPA iOS
                </a>

                <div className="ios-quick-row">
                  <a
                    href={`altstore://source?url=${encodeURIComponent(sourceUrl)}`}
                    className="btn btn-soft btn-sm"
                  >
                    + AltStore
                  </a>
                  <a
                    href={`sidestore://source?url=${encodeURIComponent(sourceUrl)}`}
                    className="btn btn-soft btn-sm"
                  >
                    + SideStore
                  </a>
                </div>

                <div className="code-line">
                  <span className="code-tag">CLI</span>
                  <code>{PENNY_RELEASE.ios.installCmd}</code>
                  <button
                    type="button"
                    className={`btn-copy ${copiedKey === 'xtool' ? 'is-copied' : ''}`}
                    onClick={() => copyText('xtool', PENNY_RELEASE.ios.installCmd)}
                  >
                    {copiedKey === 'xtool' ? 'Tersalin' : 'Salin'}
                  </button>
                </div>

                <ol className="install-steps">
                  <li>
                    Paling cepat: ketuk <strong>+ AltStore</strong> atau <strong>+ SideStore</strong>{' '}
                    langsung dari iPhone.
                  </li>
                  <li>
                    Tanpa AltStore: unduh <code>.ipa</code> lalu pasang via <strong>Sideloadly</strong>{' '}
                    atau <code>xtool</code> di laptop.
                  </li>
                  <li>
                    Buka <strong>Pengaturan → Umum → Manajemen Perangkat</strong> lalu ketuk{' '}
                    <strong>Percayai</strong>.
                  </li>
                </ol>
              </article>
            </div>
          </div>
        </section>

        {/* Strip Dukung Developer */}
        <section className="support-section" id="dukung">
          <div className="container">
            <div className="support-bar">
              <div className="support-copy">
                <h2>Bantu Penny masuk Play Store &amp; App Store</h2>
                <p>
                  Dibuat gratis &amp; tanpa iklan oleh{' '}
                  <a
                    href={PENNY_RELEASE.links.developer}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @Codift05
                  </a>
                  . Dukunganmu membantu biaya publikasi Play Store &amp; App Store agar nanti bisa
                  langsung install 1 klik.
                </p>
              </div>
              <div className="support-actions">
                <a
                  href={PENNY_RELEASE.links.saweria}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lime btn-sm"
                >
                  Saweria
                </a>
                <a
                  href={PENNY_RELEASE.links.kofi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-dark btn-sm"
                >
                  Ko-fi
                </a>
                <a
                  href={PENNY_RELEASE.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-dark btn-sm"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer 1 Baris */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <img
              src="/assets/icon/penny_icon_rounded.png"
              alt=""
              width={20}
              height={20}
              className="brand-icon"
            />
            <span>
              <strong>Penny</strong> · MIT License
            </span>
          </div>
          <div className="footer-right">
            <a href={PENNY_RELEASE.links.releasePage} target="_blank" rel="noopener noreferrer">
              v{PENNY_RELEASE.version}
            </a>
            <a href={PENNY_RELEASE.links.repo} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
