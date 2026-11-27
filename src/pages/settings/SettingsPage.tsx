import React, { useEffect, useState } from 'react';
import {
  Building2,
  Check,
  Info,
  LogOut,
  RotateCcw,
  Save,
  Sliders,
  User,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/common/Button';
import { ConfirmDialog } from '../../components/common/Modal';
import { Logo } from '../../components/common/Logo';
import { UserAvatar } from '../../components/common/UserAvatar';
import { WorkspaceSettings } from '../../types';

const AVATAR_COLORS = ['#141544', '#2A2D7C', '#3F449C', '#0F1035'];

export function SettingsPage() {
  const {
    user,
    updateUser,
    workspace,
    updateWorkspace,
    openLogoutConfirm,
    navigateTo,
    resetDemoData,
    showToast,
  } = useApp();

  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [jobTitle, setJobTitle] = useState(user.jobTitle);
  const [companyName, setCompanyName] = useState(user.companyName);
  const [avatarColor, setAvatarColor] = useState(user.avatarColor);

  const [wsName, setWsName] = useState(workspace.workspaceName);
  const [wsType, setWsType] = useState<WorkspaceSettings['workspaceType']>(
    workspace.workspaceType
  );
  const [emailNotif, setEmailNotif] = useState(workspace.emailNotifications);
  const [deadlineReminders, setDeadlineReminders] = useState(
    workspace.deadlineReminders
  );
  const [compactMode, setCompactMode] = useState(workspace.compactMode);

  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    setFullName(user.fullName);
    setEmail(user.email);
    setJobTitle(user.jobTitle);
    setCompanyName(user.companyName);
    setAvatarColor(user.avatarColor);
  }, [user]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      fullName: fullName.trim() || user.fullName,
      email: email.trim() || user.email,
      jobTitle: jobTitle.trim(),
      companyName: companyName.trim(),
      avatarColor,
    });
    updateWorkspace({
      workspaceName: wsName.trim() || workspace.workspaceName,
      workspaceType: wsType,
      emailNotifications: emailNotif,
      deadlineReminders,
      compactMode,
    });
    showToast({
      type: 'success',
      title: 'Pengaturan disimpan secara lokal',
      description: 'Perubahan profil dan preferensi workspace langsung diterapkan.',
    });
  };

  return (
    <DashboardLayout title="Pengaturan & Profil" breadcrumb="Settings">
      <form onSubmit={handleSaveProfile} className="space-y-6 max-w-4xl">
        {/* Profile Section */}
        <section className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-7">
          <div className="flex items-center gap-2.5 mb-5">
            <User className="w-5 h-5 text-[#141544]" />
            <h2 className="text-lg font-bold text-[#141544]">Profil Pengguna</h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#141544]/10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <UserAvatar
                name={fullName || user.fullName}
                avatarDataUrl={user.avatarDataUrl}
                avatarColor={avatarColor}
                size="lg"
              />
              <div>
                <p className="text-xs font-semibold text-[#141544] mb-2">
                  Warna Latar Inisial Profil
                </p>
                <div className="flex items-center gap-2">
                  {AVATAR_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setAvatarColor(c)}
                      className="w-8 h-8 rounded-full flex items-center justify-center border border-[#141544]/20 cursor-pointer"
                      style={{ backgroundColor: c }}
                      aria-label={`Pilih warna ${c}`}
                    >
                      {avatarColor === c && <Check className="w-4 h-4 text-[#E9F960]" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigateTo('profile')}
            >
              Kelola Foto & Bio di My Profile
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Jabatan / Peran</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Nama Perusahaan atau Agensi
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
          </div>
        </section>

        {/* Workspace Section */}
        <section className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-7">
          <div className="flex items-center gap-2.5 mb-5">
            <Building2 className="w-5 h-5 text-[#141544]" />
            <h2 className="text-lg font-bold text-[#141544]">Workspace</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Nama Workspace</label>
              <input
                type="text"
                value={wsName}
                onChange={(e) => setWsName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Tipe Workspace</label>
              <select
                value={wsType}
                onChange={(e) =>
                  setWsType(e.target.value as WorkspaceSettings['workspaceType'])
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm bg-white"
              >
                <option value="Agensi Digital">Agensi Digital</option>
                <option value="Tim In-House Brand">Tim In-House Brand</option>
                <option value="Konsultan Independen">Konsultan Independen</option>
                <option value="UMKM / Bisnis">UMKM / Bisnis</option>
              </select>
            </div>
          </div>
        </section>

        {/* Preferences Section */}
        <section className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-7">
          <div className="flex items-center gap-2.5 mb-5">
            <Sliders className="w-5 h-5 text-[#141544]" />
            <h2 className="text-lg font-bold text-[#141544]">Preferensi</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#141544]/10">
              <div>
                <p className="text-xs font-semibold text-[#141544]">Bahasa Antarmuka</p>
                <p className="text-xs text-[#141544]/60 mt-0.5">
                  Bahasa Indonesia (Standar Platform)
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#141544]">Tema Tampilan</p>
                <p className="text-xs text-[#141544]/60 mt-0.5">
                  SEGMA.AI Light Editorial (White · Cream · Navy · Lime)
                </p>
              </div>
            </div>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#141544]">
                  Ringkasan Aktivitas Workspace
                </p>
                <p className="text-xs text-[#141544]/60">
                  Tampilkan pengingat perubahan strategi dan evaluasi di beranda.
                </p>
              </div>
              <input
                type="checkbox"
                checked={emailNotif}
                onChange={(e) => setEmailNotif(e.target.checked)}
                className="w-4 h-4 accent-[#141544]"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#141544]">
                  Pengingat Tenggat Campaign
                </p>
                <p className="text-xs text-[#141544]/60">
                  Sorot campaign yang mendekati tanggal selesai.
                </p>
              </div>
              <input
                type="checkbox"
                checked={deadlineReminders}
                onChange={(e) => setDeadlineReminders(e.target.checked)}
                className="w-4 h-4 accent-[#141544]"
              />
            </label>

            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#141544]">
                  Mode Daftar Ringkas
                </p>
                <p className="text-xs text-[#141544]/60">
                  Simpan preferensi tampilan ringkas pada sesi browser ini.
                </p>
              </div>
              <input
                type="checkbox"
                checked={compactMode}
                onChange={(e) => setCompactMode(e.target.checked)}
                className="w-4 h-4 accent-[#141544]"
              />
            </label>
          </div>

          <div className="mt-6 pt-5 border-t border-[#141544]/10 flex justify-end">
            <Button type="submit" variant="navy" icon={<Save className="w-4 h-4" />}>
              Simpan Pengaturan
            </Button>
          </div>
        </section>

        {/* General & Local Persistence Info */}
        <section className="rounded-3xl bg-[#FDF7E6]/75 border border-[#141544]/10 p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Logo size="sm" />
              <div>
                <p className="text-sm font-bold text-[#141544]">Tentang SEGMA.AI</p>
                <p className="text-xs text-[#141544]/65">
                  Platform perencanaan, manajemen, riset kompetitor, dan evaluasi campaign digital.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#141544]/10 flex items-start gap-3 text-xs text-[#141544]/75">
            <Info className="w-4 h-4 text-[#141544] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Penyimpanan Lokal Prototipe:</strong> Perubahan akun, strategi, campaign, riset kompetitor, dan evaluasi disimpan langsung di <code className="font-mono">localStorage</code> browser ini. Data tidak disinkronkan antar perangkat karena prototipe ini berjalan secara lokal tanpa server eksternal.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setResetOpen(true)}
              icon={<RotateCcw className="w-4 h-4" />}
            >
              Pulihkan Data Demo Awal
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={openLogoutConfirm}
              icon={<LogOut className="w-4 h-4" />}
            >
              Keluar dari Akun
            </Button>
          </div>
        </section>
      </form>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={resetDemoData}
        title="Pulihkan Data Demo?"
        description="Tindakan ini akan mengembalikan daftar campaign, strategi, kompetitor, dan evaluasi ke data contoh awal."
        confirmLabel="Pulihkan Data"
      />
    </DashboardLayout>
  );
}
