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
              height={32}
              className="brand-icon"
            />
            <span className="brand-name">Penny</span>
            <span className="brand-ver">v{PENNY_RELEASE.version}</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi">
            <a href="#unduh">Unduh</a>
            <a href="#dukung">Dukung</a>
            <a href={PENNY_RELEASE.links.repo} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </nav>

          <a href="#unduh" className="btn btn-lime btn-sm">
            Unduh Gratis
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="hero-meta-line">
                <span className="live-stat num" aria-live="polite">
                  <span className="live-dot" aria-hidden="true" />
                  {stats === null ? 'Memuat unduhan...' : `${fmt(stats.total)} unduhan`}
                </span>
                <span aria-hidden="true">·</span>
                <span>100% Offline</span>
                <span aria-hidden="true">·</span>
                <span>MIT</span>
              </div>

              <h1>
                Catat jajan 5 detik.
                <br />
                Tanpa ribet, tanpa login.
              </h1>

              <p className="hero-sub">
                Pencatat keuangan pribadi 100% lokal di perangkatmu. Atur siklus gajian, pantau
                jatah harian otomatis, dan lihat ke mana uangmu pergi tanpa server dan tanpa iklan.
              </p>

              <div className="hero-actions">
                <a
                  href={PENNY_RELEASE.android.url}
                  onClick={() => onDownloadClick('android')}
                  className="btn btn-lime"
                >
                  <span>Unduh Android (.apk)</span>
                  <span className="btn-meta">{PENNY_RELEASE.android.size}</span>
                </a>

                <a
                  href={PENNY_RELEASE.ios.url}
                  onClick={() => onDownloadClick('ios')}
                  className="btn btn-dark"
                >
                  <span>Unduh iOS (.ipa)</span>
                  <span className="btn-meta">{PENNY_RELEASE.ios.size}</span>
                </a>
              </div>

              <div className="hero-links">
                <a href="#unduh">Panduan pasang &amp; SHA-256</a>
                <span aria-hidden="true">·</span>
                <span>Mulai dari Rp 0 bersih</span>
              </div>
            </div>

            <div className="mockup-stage" aria-label="Pratinjau aplikasi Penny di iPhone">
              <img
                src="/assets/desain%20mockup/mockup-beranda.png"
                alt="Layar Beranda Penny menampilkan sisa jatah harian dan tumpukan kartu dompet"
                className="mockup-phone mockup-primary"
                width={450}
                height={1133}
              />
              <img
                src="/assets/desain%20mockup/mockup-analitik.png"
                alt="Layar Analitik Penny menampilkan grafik 7 hari dan kategori pengeluaran"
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
              <p>
                Target anggaran siklusmu dibagi sisa hari tersisa. Segar otomatis setiap berganti
                hari pada pukul 00.00 maupun saat aplikasi dibuka kembali.
              </p>
            </div>

            <div className="point-item">
              <h2>88+ logo merchant &amp; analitik</h2>
              <p>
                Numpad cepat bertitik ribuan, grafik 7 hari yang bisa diketuk, rasio QRIS dan
                keinginan, serta rincian pengeluaran per bulan dan per hari.
              </p>
            </div>

            <div className="point-item">
              <h2>100% lokal di perangkat</h2>
              <p>
                Tanpa akun, tanpa server, tanpa pelacak. Data disimpan di SQLite perangkat dan bisa
                di-export ke PDF, CSV, atau cadangan JSON kapan saja.
              </p>
            </div>
          </div>
        </section>

        {/* Bagian Unduh & Panduan Pasang */}
        <section className="download-section" id="unduh">
          <div className="container">
            <div className="section-bar">
              <div>
                <h2>Unduh &amp; Pasang</h2>
                <p>Pilih berkas sesuai perangkat. Instalasi baru selalu dimulai bersih dari Rp 0.</p>
              </div>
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
                  <span>{PENNY_RELEASE.packageId}</span>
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
                  <li>Unduh berkas APK ke HP Android kamu.</li>
                  <li>
                    Buka berkasnya; jika diminta, aktifkan <em>Izinkan dari sumber ini</em>.
                  </li>
                  <li>
                    Ketuk <strong>Instal</strong> dan langsung mulai dari saldo kosong.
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
                  <span>Tanpa jailbreak</span>
                </div>

                <a
                  href={PENNY_RELEASE.ios.url}
                  onClick={() => onDownloadClick('ios')}
                  className="btn btn-dark btn-block"
                >
                  Unduh IPA iOS
                </a>

                <div className="code-line">
                  <span className="code-tag">xtool</span>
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
                  <li>Unduh berkas IPA ke komputer atau iPhone kamu.</li>
                  <li>
                    Pasang lewat <code>xtool</code>, AltStore, atau SideStore.
                  </li>
                  <li>
                    Buka <strong>Pengaturan → Umum → VPN &amp; Manajemen Perangkat</strong> lalu
                    ketuk <strong>Percayai</strong>.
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
                <h2>Gratis, sumber terbuka, dan tanpa iklan.</h2>
                <p>
                  Dikembangkan oleh{' '}
                  <a
                    href={PENNY_RELEASE.links.developer}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @Codift05
                  </a>
                  . Dukung pengembangan berikutnya jika Penny membantumu.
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
              width={22}
              height={22}
              className="brand-icon"
            />
            <span>
              <strong>Penny</strong> · 100% lokal di perangkat · Tanpa akun
            </span>
          </div>
          <div className="footer-right">
            <a href={PENNY_RELEASE.links.releasePage} target="_blank" rel="noopener noreferrer">
              Rilis v{PENNY_RELEASE.version}
            </a>
            <a href={PENNY_RELEASE.links.license} target="_blank" rel="noopener noreferrer">
              MIT License
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
