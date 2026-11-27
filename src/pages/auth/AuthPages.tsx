import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Mail, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Logo } from '../../components/common/Logo';

export function LoginPage() {
  const { navigateTo, loginDemo } = useApp();
  const [email, setEmail] = useState('nadia@karsadigital.id');
  const [password, setPassword] = useState('segma-demo-2026');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Kata sandi minimal 4 karakter.');
      return;
    }
    setError('');
    loginDemo(email.trim());
  };

  return (
    <div className="min-h-screen bg-[#FDF7E6]/55 flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigateTo('landing')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#141544]/75 hover:text-[#141544] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
        <Logo size="sm" />
      </div>

      <div className="max-w-md w-full mx-auto my-8 bg-white rounded-3xl border border-[#141544]/10 p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <Logo size="md" className="mb-5" />
          <h1 className="text-2xl font-bold text-[#141544] tracking-tight">
            Masuk ke Workspace
          </h1>
          <p className="mt-1.5 text-sm text-[#141544]/65">
            Akses rencana strategi, jadwal campaign, riset kompetitor, dan laporan evaluasi Anda.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#141544] mb-1.5">
              Alamat Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#141544]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@agensi.id"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#141544]/15 text-sm text-[#141544] focus:outline-none focus:border-[#141544]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#141544] mb-1.5">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#141544]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#141544]/15 text-sm text-[#141544] focus:outline-none focus:border-[#141544]"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-red-600">{error}</p>
          )}

          <div className="p-3 rounded-xl bg-[#FDF7E6] border border-[#141544]/10 text-xs text-[#141544]/75">
            Mode prototipe lokal: data demo tersimpan aman di browser Anda tanpa memerlukan server eksternal.
          </div>

          <Button type="submit" variant="navy" fullWidth size="lg" icon={<ArrowRight className="w-4 h-4" />}>
            Masuk Sekarang
          </Button>

          <Button
            type="button"
            variant="lime"
            fullWidth
            size="md"
            onClick={() => loginDemo('nadia@karsadigital.id', 'Nadia Putri')}
          >
            Masuk Cepat dengan Akun Demo
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#141544]/65">
          Belum punya workspace?{' '}
          <button
            type="button"
            onClick={() => navigateTo('register')}
            className="font-bold text-[#141544] underline underline-offset-4 cursor-pointer"
          >
            Daftar di sini
          </button>
        </p>
      </div>

      <p className="text-center text-xs text-[#141544]/50">
        SEGMA.AI — Platform Manajemen Campaign Digital
      </p>
    </div>
  );
}

export function RegisterPage() {
  const { navigateTo, registerDemo } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Nama lengkap wajib diisi.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Kata sandi minimal 4 karakter.');
      return;
    }
    setError('');
    registerDemo(name.trim(), email.trim(), company.trim(), jobTitle.trim());
  };

  return (
    <div className="min-h-screen bg-[#FDF7E6]/55 flex flex-col justify-between p-4 sm:p-8">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigateTo('landing')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#141544]/75 hover:text-[#141544] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
        <Logo size="sm" />
      </div>

      <div className="max-w-lg w-full mx-auto my-8 bg-white rounded-3xl border border-[#141544]/10 p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <Logo size="md" className="mb-5" />
          <h1 className="text-2xl font-bold text-[#141544] tracking-tight">
            Buat Workspace SEGMA.AI
          </h1>
          <p className="mt-1.5 text-sm text-[#141544]/65">
            Siapkan ruang kerja campaign digital Anda dalam hitungan detik.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                Nama Lengkap *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#141544]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Raka Pratama"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#141544]/15 text-sm text-[#141544] focus:outline-none focus:border-[#141544]"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                Peran / Jabatan
              </label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Contoh: Marketing Lead"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm text-[#141544] focus:outline-none focus:border-[#141544]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#141544] mb-1.5">
              Nama Brand atau Agensi
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Contoh: Studio Kreatif Nusantara"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm text-[#141544] focus:outline-none focus:border-[#141544]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#141544] mb-1.5">
              Alamat Email *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@perusahaan.id"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm text-[#141544] focus:outline-none focus:border-[#141544]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#141544] mb-1.5">
              Kata Sandi *
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 4 karakter"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm text-[#141544] focus:outline-none focus:border-[#141544]"
              required
            />
          </div>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <div className="flex items-start gap-2.5 text-xs text-[#141544]/70 bg-[#FDF7E6] p-3 rounded-xl border border-[#141544]/10">
            <CheckCircle2 className="w-4 h-4 text-[#141544] shrink-0 mt-0.5" />
            <span>
              Sudah termasuk data contoh campaign, template strategi, dan modul evaluasi untuk langsung dieksplorasi.
            </span>
          </div>

          <Button type="submit" variant="navy" fullWidth size="lg">
            Buat Workspace & Mulai
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#141544]/65">
          Sudah memiliki akun?{' '}
          <button
            type="button"
            onClick={() => navigateTo('login')}
            className="font-bold text-[#141544] underline underline-offset-4 cursor-pointer"
          >
            Masuk di sini
          </button>
        </p>
      </div>

      <p className="text-center text-xs text-[#141544]/50">
        SEGMA.AI — Platform Manajemen Campaign Digital
      </p>
    </div>
  );
}
