import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  FolderKanban,
  Layers,
  Menu,
  Radar,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';

export function LandingPage() {
  const { navigateTo, isAuthenticated } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activePreviewTab, setActivePreviewTab] = useState<'campaigns' | 'calendar' | 'competitors'>('campaigns');

  const { scrollY } = useScroll();
  const ringParallax = useTransform(scrollY, [0, 600], [0, 48]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePrimaryStart = () => {
    if (isAuthenticated) {
      navigateTo('dashboard');
    } else {
      navigateTo('login');
    }
  };

  const scrollToSection = (id: string) => {
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="beranda" className="min-h-screen bg-white text-[#141544]">
      {/* Section 1 — Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-[#141544]/10 shadow-xs'
            : 'bg-white/75 backdrop-blur-xs border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#beranda"
            className="flex items-center whitespace-nowrap shrink-0"
            aria-label="SEGMA.AI Beranda"
          >
            <Logo size="sm" />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#141544]/75">
            <button
              type="button"
              onClick={() => scrollToSection('beranda')}
              className="hover:text-[#141544] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fitur')}
              className="hover:text-[#141544] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fitur
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cara-kerja')}
              className="hover:text-[#141544] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cara Kerja
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tentang')}
              className="hover:text-[#141544] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tentang Kami
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo(isAuthenticated ? 'dashboard' : 'login')}
              className="px-3.5 py-2 text-sm font-semibold text-[#141544] hover:text-[#141544]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAuthenticated ? 'Masuk Dashboard' : 'Login'}
            </button>
            <Button
              variant="lime"
              size="sm"
              onClick={handlePrimaryStart}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Get Started
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle navigasi"
            className="md:hidden p-2 rounded-xl text-[#141544] hover:bg-[#FDF7E6] cursor-pointer"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileNavOpen && (
          <div className="md:hidden bg-white border-t border-[#141544]/10 px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => scrollToSection('beranda')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#FDF7E6]"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fitur')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#FDF7E6]"
            >
              Fitur
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cara-kerja')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#FDF7E6]"
            >
              Cara Kerja
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tentang')}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#FDF7E6]"
            >
              Tentang Kami
            </button>
            <div className="pt-2 flex flex-col gap-2">
              <Button
                variant="outline"
                fullWidth
                onClick={() => {
                  setMobileNavOpen(false);
                  navigateTo('login');
                }}
              >
                Login
              </Button>
              <Button
                variant="lime"
                fullWidth
                onClick={() => {
                  setMobileNavOpen(false);
                  handlePrimaryStart();
                }}
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Section 2 — Hero Section */}
      <section className="relative overflow-hidden pt-10 sm:pt-16 pb-16 sm:pb-24">
        {/* Subtle SEGMA.AI circular network inspired backdrop */}
        <motion.div
          style={{ y: ringParallax }}
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute -top-24 right-[-120px] w-[520px] h-[520px] rounded-full border border-[#141544]/[0.06]"
        >
          <div className="absolute inset-12 rounded-full border border-dashed border-[#141544]/[0.07]" />
          <div className="absolute top-16 left-10 w-3 h-3 rounded-full bg-[#E9F960]" />
          <div className="absolute bottom-20 left-24 w-2.5 h-2.5 rounded-full bg-[#141544]/20" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs sm:text-sm font-semibold text-[#141544]/65 tracking-wide mb-4">
              Workspace Perencanaan & Manajemen Campaign Digital
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-[#141544] tracking-tight leading-[1.08]">
              Plan{' '}
              <span className="bg-[#E9F960] px-2.5 py-0.5 rounded-xl inline-block">
                Smarter.
              </span>{' '}
              Manage Better. Grow Your{' '}
              <span className="underline decoration-[#E9F960] decoration-4 underline-offset-8">
                Campaign.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#141544]/75 max-w-2xl mx-auto leading-relaxed">
              Kelola seluruh perjalanan campaign digitalmu dalam satu workspace yang lebih terstruktur, strategis, dan terukur.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button
                variant="navy"
                size="lg"
                onClick={handlePrimaryStart}
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Mulai Sekarang
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('fitur')}
                className="w-full sm:w-auto"
              >
                Pelajari Fitur
              </Button>
            </div>
          </div>

          {/* Floating Interactive Dashboard Preview */}
          <div className="mt-14 sm:mt-16 relative max-w-5xl mx-auto">
            {/* Floating card left (desktop) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden lg:block absolute -left-8 top-12 z-20 w-56 rounded-2xl bg-white/95 backdrop-blur-md border border-[#141544]/12 p-4 shadow-lg"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#141544]/65">
                <span>Performa Campaign</span>
                <TrendingUp className="w-4 h-4 text-[#141544]" />
              </div>
              <p className="mt-2 text-2xl font-bold text-[#141544] tabular-nums">4,2x ROAS</p>
              <p className="mt-1 text-xs text-[#141544]/60">
                Engagement Rate rata-rata 4,75%
              </p>
            </motion.div>

            {/* Floating card right (desktop) */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden lg:block absolute -right-6 bottom-10 z-20 w-60 rounded-2xl bg-[#141544] text-white p-4 shadow-lg"
            >
              <div className="flex items-center justify-between text-xs text-white/75">
                <span>Riset Kompetitor</span>
                <Radar className="w-4 h-4 text-[#E9F960]" />
              </div>
              <p className="mt-2 text-sm font-bold leading-snug">
                3 Profil Brand Dibandingkan
              </p>
              <p className="mt-1.5 text-xs text-[#E9F960]">
                Matriks Positioning & SWOT siap pakai
              </p>
            </motion.div>

            {/* Main Dashboard Preview Shell */}
            <div className="rounded-3xl bg-[#FDF7E6]/70 border border-[#141544]/12 p-3 sm:p-5 shadow-md">
              <div className="rounded-2xl bg-white border border-[#141544]/10 overflow-hidden">
                {/* Mock Workspace Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#141544]/10 bg-[#FDF7E6]/35">
                  <div className="flex items-center gap-3">
                    <Logo size="sm" />
                    <span className="text-xs text-[#141544]/55 hidden sm:inline">
                      Workspace · Pratinjau Interaktif
                    </span>
                  </div>
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FDF7E6] border border-[#141544]/10">
                    <button
                      type="button"
                      onClick={() => setActivePreviewTab('campaigns')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        activePreviewTab === 'campaigns'
                          ? 'bg-[#141544] text-white'
                          : 'text-[#141544]/70 hover:text-[#141544]'
                      }`}
                    >
                      Campaign Aktif
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePreviewTab('calendar')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        activePreviewTab === 'calendar'
                          ? 'bg-[#141544] text-white'
                          : 'text-[#141544]/70 hover:text-[#141544]'
                      }`}
                    >
                      Kalender Konten
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePreviewTab('competitors')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        activePreviewTab === 'competitors'
                          ? 'bg-[#141544] text-white'
                          : 'text-[#141544]/70 hover:text-[#141544]'
                      }`}
                    >
                      Strategi & Riset
                    </button>
                  </div>
                </div>

                {/* Preview Body */}
                <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activePreviewTab === 'campaigns' && (
                    <>
                      <div className="md:col-span-2 space-y-3">
                        {[
                          {
                            title: 'Peluncuran Koleksi Linen Nusantara',
                            meta: 'Karsa Living · Product Launch · Berjalan',
                            progress: 72,
                          },
                          {
                            title: 'Cerita Seduh Pagi: Kopi Tanpa Ribet',
                            meta: 'Senja Roastery · Brand Awareness · Berjalan',
                            progress: 54,
                          },
                          {
                            title: 'Tukar Tambah Perangkat Kerja',
                            meta: 'TeraTech Store · Sales Conversion · Review',
                            progress: 85,
                          },
                        ].map((item) => (
                          <div
                            key={item.title}
                            className="p-4 rounded-2xl border border-[#141544]/10 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-sm font-bold text-[#141544]">{item.title}</p>
                              <p className="text-xs text-[#141544]/60 mt-0.5">{item.meta}</p>
                            </div>
                            <div className="w-full sm:w-36 shrink-0">
                              <div className="flex justify-between text-[11px] font-semibold mb-1 tabular-nums">
                                <span>Progres</span>
                                <span>{item.progress}%</span>
                              </div>
                              <div className="h-2 rounded-full bg-[#FDF7E6] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#141544]"
                                  style={{ width: `${item.progress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-2xl bg-[#FDF7E6]/75 border border-[#141544]/10 p-4 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-semibold text-[#141544]/65">
                            Ringkasan Strategi Studio
                          </p>
                          <p className="mt-1.5 text-base font-bold text-[#141544]">
                            Template Product Launch
                          </p>
                          <ul className="mt-3 space-y-2 text-xs text-[#141544]/80">
                            <li className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#141544]" />
                              <span>4 Content Pillars Terstruktur</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#141544]" />
                              <span>Prioritas Instagram & TikTok</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#141544]" />
                              <span>Alokasi Budget & KPI Otomatis</span>
                            </li>
                          </ul>
                        </div>
                        <button
                          type="button"
                          onClick={handlePrimaryStart}
                          className="mt-4 w-full py-2.5 rounded-xl bg-[#E9F960] text-[#141544] text-xs font-bold hover:bg-[#dff24b] transition-colors cursor-pointer"
                        >
                          Buka Strategy Studio
                        </button>
                      </div>
                    </>
                  )}

                  {activePreviewTab === 'calendar' && (
                    <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        {
                          week: 'Minggu 1 · Persiapan',
                          channel: 'Instagram & Website',
                          item: 'Finalisasi brief room makeover & halaman katalog promo',
                        },
                        {
                          week: 'Minggu 2 · Distribusi',
                          channel: 'TikTok & Reels',
                          item: 'Publikasi 4 video pendek edukasi bahan linen tropis',
                        },
                        {
                          week: 'Minggu 3 · Evaluasi',
                          channel: 'Email & Analytics',
                          item: 'Ukur CTR, Engagement Rate, dan optimasi set iklan',
                        },
                      ].map((slot) => (
                        <div
                          key={slot.week}
                          className="p-4 rounded-2xl border border-[#141544]/10 bg-[#FDF7E6]/45"
                        >
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#141544]/65">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{slot.week}</span>
                          </div>
                          <p className="mt-2 text-sm font-bold text-[#141544]">{slot.item}</p>
                          <p className="mt-2 text-xs text-[#141544]/60">{slot.channel}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activePreviewTab === 'competitors' && (
                    <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl border border-[#141544]/10">
                        <p className="text-xs font-semibold text-[#141544]/60">
                          Kompetitor: RuangTeduh Home
                        </p>
                        <p className="mt-1 text-sm font-bold text-[#141544]">
                          Positioning Japandi Minimalis
                        </p>
                        <p className="mt-2 text-xs text-[#141544]/70 leading-relaxed">
                          Kuat pada konsistensi visual Instagram, namun peluang diferensiasi terbuka di konten edukasi video pendek TikTok.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl border border-[#141544]/10 bg-[#141544] text-white">
                        <p className="text-xs text-[#E9F960] font-semibold">
                          Keunggulan Strategi Anda
                        </p>
                        <p className="mt-1 text-sm font-bold">
                          Pendekatan Material Linen Lokal & Garansi Jahitan
                        </p>
                        <p className="mt-2 text-xs text-white/75 leading-relaxed">
                          Fokus pada bukti uji sejuk kain dan perbandingan langsung untuk memenangkan kepercayaan pembeli awal.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Trusted Workflow / Value Proposition */}
      <section className="py-16 sm:py-24 bg-[#FDF7E6]/55 border-y border-[#141544]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#141544] tracking-tight">
              Semua Kebutuhan Campaign, dalam Satu Workspace.
            </h2>
            <p className="mt-3 text-base text-[#141544]/70 leading-relaxed">
              Sederhanakan alur kerja tim pemasaran dan agensi tanpa harus berpindah antara dokumen, spreadsheet, dan catatan terpisah.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                title: 'Plan Campaigns',
                desc: 'Susun brief, persona audiens, pilihan channel, dan template strategi secara terarah dalam hitungan menit.',
                icon: <Compass className="w-5 h-5" />,
              },
              {
                num: '02',
                title: 'Manage Campaigns',
                desc: 'Pantau jadwal, tugas tim, progres harian, dan status eksekusi lewat tampilan Grid, List, maupun Kanban.',
                icon: <FolderKanban className="w-5 h-5" />,
              },
              {
                num: '03',
                title: 'Research Competitors',
                desc: 'Dokumentasikan profil kompetitor, analisis SWOT, dan bandingkan pendekatan komunikasi secara berdampingan.',
                icon: <Radar className="w-5 h-5" />,
              },
              {
                num: '04',
                title: 'Evaluate Performance',
                desc: 'Hitung otomatis Engagement Rate, CTR, CPC, ROAS, dan ROI dengan ringkasan evaluasi berbasis tolok ukur jelas.',
                icon: <BarChart3 className="w-5 h-5" />,
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl bg-white border border-[#141544]/10 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#141544]/25"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#FDF7E6] border border-[#141544]/10 flex items-center justify-center text-[#141544] group-hover:bg-[#E9F960] transition-colors">
                    {card.icon}
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#141544]/40 tabular-nums">
                    {card.num}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#141544]">{card.title}</h3>
                <p className="mt-2 text-sm text-[#141544]/70 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Main Features (Alternating Layout) */}
      <section id="fitur" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
          {/* Feature A */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#141544]/60 mb-2">
                01. Campaign Strategy Studio
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#141544] tracking-tight">
                Strategi Campaign Dimulai dari Perencanaan yang Tepat.
              </h2>
              <p className="mt-4 text-base text-[#141544]/70 leading-relaxed">
                Susun campaign brief, tentukan target audiens, pilih channel komunikasi, dan rancang strategi konten melalui satu alur kerja terstruktur.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#141544]/80">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>Wizard 6 langkah dengan template siap pakai</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>12 bagian dokumen strategi dapat diedit & diunduh ke PDF</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#FDF7E6] border border-[#141544]/10 p-5 sm:p-7">
                <div className="bg-white rounded-2xl border border-[#141544]/10 p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#141544]/10 pb-3">
                    <span className="text-sm font-bold">Langkah 5 · Pemilihan Template</span>
                    <span className="text-xs text-[#141544]/60 tabular-nums">6 / 6 Modul</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#141544] text-white">
                      <p className="text-xs text-[#E9F960] font-semibold">Template Terpilih</p>
                      <p className="mt-1 text-sm font-bold">Product Launch Campaign</p>
                      <p className="mt-1 text-xs text-white/75">
                        Teaser · Demo Produk · Early Adopter · Promo Launch
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl border border-[#141544]/12 bg-[#FDF7E6]/40">
                      <p className="text-xs text-[#141544]/60 font-semibold">Prioritas Channel</p>
                      <p className="mt-1 text-sm font-bold text-[#141544]">
                        1. Instagram · 2. TikTok · 3. Website
                      </p>
                      <p className="mt-1 text-xs text-[#141544]/65">
                        Alokasi budget & target KPI terhitung otomatis
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature B */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="rounded-3xl bg-[#141544] p-5 sm:p-7 text-white">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { col: 'To Do', task: 'Tracking UTM Kreator', owner: 'Raka P.' },
                    { col: 'In Progress', task: '6 Carousel Fitur Linen', owner: 'Raka P.' },
                    { col: 'Review', task: 'Copy Landing Page', owner: 'Sinta D.' },
                  ].map((k) => (
                    <div
                      key={k.col}
                      className="rounded-2xl bg-white/10 border border-white/15 p-3.5"
                    >
                      <p className="text-[11px] font-semibold text-[#E9F960]">{k.col}</p>
                      <p className="mt-2 text-xs sm:text-sm font-semibold leading-snug">
                        {k.task}
                      </p>
                      <p className="mt-3 text-[11px] text-white/65">PIC: {k.owner}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <p className="text-xs font-semibold text-[#141544]/60 mb-2">
                02. Campaign Management
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#141544] tracking-tight">
                Pantau Semua Campaign Tanpa Kehilangan Arah.
              </h2>
              <p className="mt-4 text-base text-[#141544]/70 leading-relaxed">
                Kelola aktivitas, deadline, progres pekerjaan, dan status campaign melalui dashboard yang terorganisasi.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#141544]/80">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>Tampilan Grid, Tabel List, dan Papan Kanban interaktif</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>Filter berdasarkan status, tujuan, brand, dan anggota tim</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature C */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#141544]/60 mb-2">
                03. Competitor Research
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#141544] tracking-tight">
                Kenali Kompetitor Sebelum Menentukan Strategi.
              </h2>
              <p className="mt-4 text-base text-[#141544]/70 leading-relaxed">
                Dokumentasikan informasi kompetitor, bandingkan pendekatan komunikasi, dan temukan peluang diferensiasi brand.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#141544]/80">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>Tabel perbandingan berdampingan untuk positioning & konten</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>Kartu analisis SWOT yang dapat ditambah dan disunting</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#FDF7E6] border border-[#141544]/10 p-5 sm:p-7">
                <div className="bg-white rounded-2xl border border-[#141544]/10 overflow-hidden">
                  <div className="grid grid-cols-3 text-xs font-bold bg-[#141544] text-white px-4 py-3">
                    <span>Aspek</span>
                    <span>RuangTeduh Home</span>
                    <span>Kasa & Kayu</span>
                  </div>
                  <div className="divide-y divide-[#141544]/10 text-xs">
                    <div className="grid grid-cols-3 px-4 py-3 gap-2">
                      <span className="font-semibold text-[#141544]/70">Tone</span>
                      <span>Hangat & Tenang</span>
                      <span>Naratif Budaya</span>
                    </div>
                    <div className="grid grid-cols-3 px-4 py-3 gap-2">
                      <span className="font-semibold text-[#141544]/70">Kanal Utama</span>
                      <span>Instagram, TikTok</span>
                      <span>Instagram, YouTube</span>
                    </div>
                    <div className="grid grid-cols-3 px-4 py-3 gap-2">
                      <span className="font-semibold text-[#141544]/70">Peluang Celah</span>
                      <span className="col-span-2 font-medium text-[#141544]">
                        Edukasi komparasi bahan untuk iklim tropis dalam format video pendek
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature D */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="rounded-3xl bg-white border border-[#141544]/12 p-5 sm:p-7 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { k: 'Engagement Rate', v: '4,75%' },
                    { k: 'CTR', v: '2,00%' },
                    { k: 'ROAS', v: '4,20x' },
                    { k: 'ROI', v: '320,0%' },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="p-3.5 rounded-2xl bg-[#FDF7E6]/75 border border-[#141544]/10"
                    >
                      <p className="text-[11px] text-[#141544]/60 font-medium">{m.k}</p>
                      <p className="mt-1 text-xl font-bold text-[#141544] tabular-nums">
                        {m.v}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 rounded-2xl bg-[#141544] text-white flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#E9F960] font-semibold">
                      Ringkasan Evaluasi Terukur
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-white/85">
                      ROAS melampaui batas sehat (3,0x). Siap diekspor ke laporan PDF resmi.
                    </p>
                  </div>
                  <Layers className="w-6 h-6 text-[#E9F960] shrink-0" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <p className="text-xs font-semibold text-[#141544]/60 mb-2">
                04. Campaign Performance Evaluation
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#141544] tracking-tight">
                Ukur Performa, Temukan Peluang Berikutnya.
              </h2>
              <p className="mt-4 text-base text-[#141544]/70 leading-relaxed">
                Evaluasi hasil campaign berdasarkan metrik yang relevan untuk memahami efektivitas strategi yang dijalankan.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#141544]/80">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>Perhitungan deterministik CPC, CPM, CTR, ER, ROAS & ROI</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0" />
                  <span>Perbandingan antar-campaign & ekspor laporan PDF</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — How It Works (Cara Kerja) */}
      <section id="cara-kerja" className="py-16 sm:py-24 bg-[#FDF7E6]/55 border-y border-[#141544]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#141544] tracking-tight">
              Cara Kerja SEGMA.AI
            </h2>
            <p className="mt-3 text-base text-[#141544]/70">
              Empat tahapan sederhana dari ide awal hingga laporan performa akhir.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
            {[
              {
                step: '01',
                title: 'Buat Project',
                desc: 'Tentukan brand, tujuan campaign, durasi, dan alokasi anggaran awal dalam workspace Anda.',
              },
              {
                step: '02',
                title: 'Rancang Strategi',
                desc: 'Lengkapi audiens, arah pesan, prioritas channel, dan pilih template strategi yang paling relevan.',
              },
              {
                step: '03',
                title: 'Jalankan Campaign',
                desc: 'Pecah rencana menjadi tugas tim di papan Kanban, pantau progres, dan catat aktivitas kompetitor.',
              },
              {
                step: '04',
                title: 'Evaluasi Hasil',
                desc: 'Masukkan angka pencapaian aktual untuk memperoleh metrik terhitung dan rekomendasi perbaikan.',
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className="relative flex lg:block gap-4 bg-white rounded-2xl border border-[#141544]/10 p-6"
              >
                <div className="flex flex-col items-center lg:flex-row lg:justify-between shrink-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#141544] text-[#E9F960] font-bold text-sm flex items-center justify-center tabular-nums">
                    {item.step}
                  </div>
                  {index < 3 && (
                    <div className="lg:hidden w-px flex-1 bg-[#141544]/15 my-2" />
                  )}
                </div>
                <div className="lg:mt-5">
                  <h3 className="text-lg font-bold text-[#141544]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#141544]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5B — About Section (Tentang Kami) */}
      <section id="tentang" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#141544]/10 bg-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#141544]/60 mb-2">
                Tentang SEGMA.AI
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#141544] tracking-tight">
                Dibangun untuk Agensi, Pemilik Brand, dan Tim Pemasaran Modern.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#141544]/75 leading-relaxed">
                SEGMA.AI menyatukan proses berpikir strategis dan eksekusi harian yang sering terpecah di berbagai alat. Dengan struktur template yang jelas, papan manajemen campaign, catatan kompetitor, dan kalkulator evaluasi performa, setiap tim dapat mengambil keputusan pemasaran yang lebih konsisten dan transparan.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FDF7E6] border border-[#141544]/10">
                <Users className="w-5 h-5 text-[#141544]" />
                <p className="mt-3 text-xl font-bold text-[#141544]">7+ Peran</p>
                <p className="mt-1 text-xs text-[#141544]/65">
                  Dari agensi sosial media hingga brand owner
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#141544] text-white">
                <Compass className="w-5 h-5 text-[#E9F960]" />
                <p className="mt-3 text-xl font-bold">4 Modul Inti</p>
                <p className="mt-1 text-xs text-white/75">
                  Strategi, Manajemen, Riset, dan Evaluasi
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Call to Action */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#141544] text-white px-6 py-14 sm:px-12 sm:py-20 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Campaign yang Lebih Terarah Dimulai dari Sini.
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Satukan proses perencanaan, riset, manajemen, dan evaluasi campaign dalam satu workspace.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                variant="lime"
                size="lg"
                onClick={handlePrimaryStart}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Mulai Gunakan SEGMA.AI
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Minimalist Footer */}
      <footer className="border-t border-[#141544]/10 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <Logo size="sm" />
              <p className="mt-4 text-xs text-[#141544]/65 leading-relaxed max-w-xs">
                Workspace terstruktur untuk merencanakan, mengelola, meneliti kompetitor, dan mengevaluasi performa campaign digital.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-[#141544] mb-3">Navigasi</p>
              <ul className="space-y-2 text-xs text-[#141544]/70">
                <li>
                  <button type="button" onClick={() => scrollToSection('beranda')} className="hover:text-[#141544] cursor-pointer">
                    Beranda
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('fitur')} className="hover:text-[#141544] cursor-pointer">
                    Fitur
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('cara-kerja')} className="hover:text-[#141544] cursor-pointer">
                    Cara Kerja
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection('tentang')} className="hover:text-[#141544] cursor-pointer">
                    Tentang Kami
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-[#141544] mb-3">Fitur Utama</p>
              <ul className="space-y-2 text-xs text-[#141544]/70">
                <li>Campaign Strategy Studio</li>
                <li>Campaign Management</li>
                <li>Competitor Research</li>
                <li>Campaign Evaluation</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold text-[#141544] mb-3">Kontak</p>
              <ul className="space-y-2 text-xs text-[#141544]/70">
                <li>halo@segma.id</li>
                <li>Jakarta Selatan, Indonesia</li>
                <li>Senin – Jumat, 09.00–17.00 WIB</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#141544]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#141544]/55">
            <p>© 2026 SEGMA.AI. Seluruh hak cipta dilindungi.</p>
            <p>Prototipe Workspace Campaign Digital</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
