import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  LifeBuoy,
  MessageSquare,
  Search,
  Send,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/common/Button';
import { formatDateID } from '../../utils/formatters';

const HELP_GUIDES = [
  {
    id: 'g1',
    category: 'Campaign Strategy Studio',
    title: 'Cara Menyusun Strategi dengan Template Lokal',
    body: 'Masuk ke menu Campaign Strategy, isi Langkah 1 sampai Langkah 5, lalu sistem aturan lokal SEGMA.AI menyusun 12 bagian dokumen strategi yang dapat langsung diedit, disalin, diunduh sebagai PDF, atau dijadikan campaign aktif.',
  },
  {
    id: 'g2',
    category: 'Campaign Management',
    title: 'Mengelola Tugas di Papan Kanban, Grid, dan List',
    body: 'Gunakan pengalih tampilan di kanan atas halaman Campaign Management. Pada tampilan Kanban, Anda dapat memindahkan tugas antar kolom (To Do, In Progress, Review, Completed) sehingga progres campaign ikut terbarui.',
  },
  {
    id: 'g3',
    category: 'Competitor Research',
    title: 'Membandingkan Kompetitor & Mengelola SWOT',
    body: 'Tambahkan profil kompetitor secara manual, lengkapi kartu Strengths, Weaknesses, Opportunities, dan Threats, lalu buka tab Bandingkan untuk melihat tabel perbandingan berdampingan.',
  },
  {
    id: 'g4',
    category: 'Campaign Evaluation',
    title: 'Memahami Rumus CTR, Engagement Rate, ROAS, dan ROI',
    body: 'Masukkan data Impressions, Reach, interaksi, klik, dan anggaran pada halaman Campaign Evaluation. Seluruh metrik dihitung deterministik secara langsung beserta perlindungan otomatis bila nilai pembagi bernilai nol.',
  },
  {
    id: 'g5',
    category: 'Akun & Profil',
    title: 'Mengubah Foto Profil dan Data Penyimpanan Lokal',
    body: 'Buka menu kanan atas lalu pilih My Profile untuk mengubah nama, username, bio, atau mengunggah foto profil baru. Data profil disimpan di localStorage dan foto disimpan di IndexedDB browser Anda.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Apakah SEGMA.AI menggunakan AI eksternal untuk membuat strategi?',
    a: 'Tidak. SEGMA.AI menyusun dokumen strategi dan ringkasan evaluasi sepenuhnya menggunakan template terstruktur dan aturan deterministik lokal tanpa panggilan API AI eksternal.',
  },
  {
    q: 'Apakah data campaign dan profil saya hilang jika saya melakukan Log Out?',
    a: 'Tidak. Tombol Log Out hanya mengakhiri sesi akses dashboard dan mengarahkan Anda ke halaman Login. Seluruh campaign, strategi, riset kompetitor, evaluasi, dan profil tetap tersimpan di browser.',
  },
  {
    q: 'Di mana foto profil yang saya unggah disimpan?',
    a: 'Foto profil disimpan secara lokal di IndexedDB browser Anda, sedangkan informasi teks profil disimpan di localStorage agar tetap tersedia setelah halaman dimuat ulang.',
  },
  {
    q: 'Bagaimana cara mengunduh laporan strategi atau evaluasi?',
    a: 'Klik tombol Unduh PDF pada halaman Campaign Strategy Studio, Competitor Research, atau Campaign Evaluation untuk menghasilkan dokumen PDF dengan format rapi bermerek SEGMA.AI.',
  },
  {
    q: 'Bisakah saya mengembalikan data contoh awal jika sudah banyak diubah?',
    a: 'Buka Account Settings melalui menu akun di kanan atas, lalu gulir ke bagian bawah dan pilih tombol Pulihkan Data Demo Awal.',
  },
];

export function HelpCenterPage() {
  const { navigateTo } = useApp();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_GUIDES;
    return HELP_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.body.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <DashboardLayout
      title="Help Center"
      breadcrumb="Pusat Bantuan"
      action={
        <Button
          variant="lime"
          size="sm"
          onClick={() => navigateTo('support')}
          icon={<MessageSquare className="w-4 h-4" />}
        >
          Contact Support
        </Button>
      }
    >
      <div className="max-w-5xl space-y-6">
        <section className="rounded-3xl bg-white border border-[#141544]/10 p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-2">
            <LifeBuoy className="w-5 h-5 text-[#141544]" />
            <h2 className="text-xl font-bold text-[#141544]">
              Panduan Penggunaan SEGMA.AI
            </h2>
          </div>
          <p className="text-sm text-[#141544]/70 mb-5">
            Temukan panduan langkah demi langkah untuk setiap modul di workspace Anda.
          </p>

          <div className="relative max-w-lg">
            <Search className="w-4 h-4 text-[#141544]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari topik panduan..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
            />
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#141544]/10 p-5 space-y-2"
            >
              <p className="text-xs font-semibold text-[#141544]/55">
                {item.category}
              </p>
              <h3 className="text-base font-bold text-[#141544]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#141544]/75 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <section className="rounded-3xl bg-[#FDF7E6] border border-[#141544]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#141544]">
              Masih punya pertanyaan cepat?
            </p>
            <p className="text-xs text-[#141544]/70 mt-0.5">
              Lihat jawaban pertanyaan umum di FAQ atau kirim pesan ke tim dukungan.
            </p>
          </div>
          <div className="flex gap-2.5">
            <Button variant="outline" size="sm" onClick={() => navigateTo('faq')}>
              Buka FAQ
            </Button>
            <Button variant="navy" size="sm" onClick={() => navigateTo('support')}>
              Contact Support
            </Button>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export function FaqPage() {
  const { navigateTo } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <DashboardLayout
      title="Pertanyaan Umum (FAQ)"
      breadcrumb="FAQ"
      action={
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigateTo('help')}
          icon={<LifeBuoy className="w-4 h-4" />}
        >
          Help Center
        </Button>
      }
    >
      <div className="max-w-3xl space-y-4">
        <div className="rounded-3xl bg-white border border-[#141544]/10 p-6">
          <div className="flex items-center gap-2.5 mb-2">
            <HelpCircle className="w-5 h-5 text-[#141544]" />
            <h2 className="text-xl font-bold text-[#141544]">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="text-sm text-[#141544]/70">
            Ringkasan pertanyaan yang paling sering diajukan tentang cara kerja SEGMA.AI.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white border border-[#141544]/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FDF7E6]/45 transition-colors"
                >
                  <span className="text-sm font-bold text-[#141544]">{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#141544] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#141544]/60 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-[#141544]/75 leading-relaxed border-t border-[#141544]/8 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

export function ContactSupportPage() {
  const { user, supportTickets, addSupportTicket, showToast } = useApp();
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Penggunaan Workspace');
  const [priority, setPriority] = useState<'Normal' | 'Tinggi'>('Normal');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    addSupportTicket({
      subject: subject.trim(),
      category,
      priority,
      message: message.trim(),
    });
    setSubject('');
    setMessage('');
    showToast({
      type: 'success',
      title: 'Laporan dukungan tercatat',
      description: 'Tiket Anda disimpan di riwayat dukungan lokal.',
    });
  };

  return (
    <DashboardLayout title="Contact Support" breadcrumb="Dukungan">
      <div className="max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl bg-white border border-[#141544]/10 p-6 space-y-4"
        >
          <div>
            <h2 className="text-lg font-bold text-[#141544]">
              Hubungi Dukungan SEGMA.AI
            </h2>
            <p className="mt-1 text-xs text-[#141544]/65">
              Mengirim sebagai {user.fullName} ({user.email}).
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Subjek *</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Ringkasan kendala atau pertanyaan"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm bg-white"
              >
                <option value="Penggunaan Workspace">Penggunaan Workspace</option>
                <option value="Strategy Studio">Strategy Studio</option>
                <option value="Evaluasi & Ekspor PDF">Evaluasi & Ekspor PDF</option>
                <option value="Akun & Profil">Akun & Profil</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Prioritas</label>
              <select
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as 'Normal' | 'Tinggi')
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm bg-white"
              >
                <option value="Normal">Normal</option>
                <option value="Tinggi">Tinggi</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Detail Pesan *</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Jelaskan kendala yang Anda alami..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              required
            />
          </div>

          <Button type="submit" variant="navy" icon={<Send className="w-4 h-4" />}>
            Kirim Pesan Dukungan
          </Button>
        </form>

        <section className="lg:col-span-5 rounded-3xl bg-white border border-[#141544]/10 p-6 space-y-4">
          <h3 className="text-base font-bold text-[#141544]">
            Riwayat Tiket Anda ({supportTickets.length})
          </h3>
          {supportTickets.length === 0 ? (
            <p className="text-xs text-[#141544]/60">
              Belum ada pesan dukungan yang dikirim.
            </p>
          ) : (
            <div className="space-y-3">
              {supportTickets.map((t) => (
                <div
                  key={t.id}
                  className="p-3.5 rounded-2xl bg-[#FDF7E6]/60 border border-[#141544]/10 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#141544]">{t.subject}</p>
                    <span className="text-[11px] font-semibold text-[#141544]/70">
                      {t.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#141544]/60">
                    {t.category} · {t.priority} · {formatDateID(t.createdAt)}
                  </p>
                  <p className="text-xs text-[#141544]/80 pt-1">{t.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}

export function FeedbackPage() {
  const { feedbackItems, addFeedbackItem, showToast } = useApp();
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState('Pengalaman Pengguna');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    addFeedbackItem({
      rating,
      category,
      message: message.trim(),
    });
    setMessage('');
    showToast({
      type: 'success',
      title: 'Terima kasih atas masukan Anda',
      description: 'Masukan telah disimpan di riwayat lokal workspace.',
    });
  };

  return (
    <DashboardLayout title="Send Feedback" breadcrumb="Masukan Pengguna">
      <div className="max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl bg-white border border-[#141544]/10 p-6 space-y-5"
        >
          <div>
            <h2 className="text-lg font-bold text-[#141544]">
              Kirim Masukan untuk SEGMA.AI
            </h2>
            <p className="mt-1 text-xs text-[#141544]/65">
              Bagikan saran fitur, peningkatan alur kerja, atau kesan Anda menggunakan workspace ini.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold mb-2">Penilaian Pengalaman</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  aria-label={`Beri ${n} bintang`}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                    n <= rating
                      ? 'bg-[#E9F960] border-[#141544]/25 text-[#141544]'
                      : 'bg-white border-[#141544]/15 text-[#141544]/35'
                  }`}
                >
                  <Star className="w-4 h-4 fill-current" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Topik Masukan</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm bg-white"
            >
              <option value="Pengalaman Pengguna">Pengalaman Pengguna</option>
              <option value="Permintaan Fitur Baru">Permintaan Fitur Baru</option>
              <option value="Template Strategi">Template Strategi</option>
              <option value="Tampilan & Responsivitas">Tampilan & Responsivitas</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Masukan Anda *</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tulis saran atau masukan Anda di sini..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              required
            />
          </div>

          <Button type="submit" variant="lime" icon={<Send className="w-4 h-4" />}>
            Kirim Masukan
          </Button>
        </form>

        <section className="lg:col-span-5 rounded-3xl bg-white border border-[#141544]/10 p-6 space-y-4">
          <h3 className="text-base font-bold text-[#141544]">
            Masukan Terkirim ({feedbackItems.length})
          </h3>
          {feedbackItems.length === 0 ? (
            <p className="text-xs text-[#141544]/60">
              Belum ada masukan yang dikirim.
            </p>
          ) : (
            <div className="space-y-3">
              {feedbackItems.map((fb) => (
                <div
                  key={fb.id}
                  className="p-3.5 rounded-2xl bg-[#FDF7E6]/60 border border-[#141544]/10 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{fb.category}</span>
                    <span className="tabular-nums">{fb.rating}/5 ★</span>
                  </div>
                  <p className="text-[11px] text-[#141544]/55">
                    {formatDateID(fb.createdAt)}
                  </p>
                  <p className="text-xs text-[#141544]/80 pt-1">{fb.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
