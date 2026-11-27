import React, { useRef, useState } from 'react';
import {
  Briefcase,
  Building2,
  Camera,
  Check,
  Edit3,
  Globe,
  Mail,
  Save,
  Trash2,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/common/Button';
import { UserAvatar } from '../../components/common/UserAvatar';
import { resizeImageToDataUrl } from '../../utils/indexedDb';

const AVATAR_COLORS = ['#141544', '#2A2D7C', '#3F449C', '#0F1035'];

export function ProfilePage() {
  const { user, updateUser, updateProfileAvatar, workspace, navigateTo, showToast } =
    useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(user.fullName);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [bio, setBio] = useState(user.bio);
  const [jobTitle, setJobTitle] = useState(user.jobTitle);
  const [companyName, setCompanyName] = useState(user.companyName);
  const [website, setWebsite] = useState(user.website);
  const [avatarColor, setAvatarColor] = useState(user.avatarColor);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(
    user.avatarDataUrl ?? null
  );
  const [error, setError] = useState('');
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const startEditing = () => {
    setFullName(user.fullName);
    setUsername(user.username);
    setEmail(user.email);
    setBio(user.bio);
    setJobTitle(user.jobTitle);
    setCompanyName(user.companyName);
    setWebsite(user.website);
    setAvatarColor(user.avatarColor);
    setPreviewAvatar(user.avatarDataUrl ?? null);
    setError('');
    setIsEditing(true);
  };

  const handleCancel = () => {
    setError('');
    setIsEditing(false);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Pilih file gambar yang valid (JPG, PNG, atau WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran foto maksimal 5 MB.');
      return;
    }

    try {
      setIsProcessingPhoto(true);
      setError('');
      const resized = await resizeImageToDataUrl(file, 360);
      setPreviewAvatar(resized);
    } catch {
      setError('Gagal memproses gambar. Coba gunakan foto lain.');
    } finally {
      setIsProcessingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleQuickPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast({
        type: 'error',
        title: 'Format tidak didukung',
        description: 'Gunakan file gambar JPG, PNG, atau WebP.',
      });
      return;
    }
    try {
      const resized = await resizeImageToDataUrl(file, 360);
      await updateProfileAvatar(resized);
      setPreviewAvatar(resized);
      showToast({
        type: 'success',
        title: 'Profil berhasil diperbarui',
        description: 'Foto profil baru telah disimpan.',
      });
    } catch {
      showToast({
        type: 'error',
        title: 'Gagal mengunggah foto',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleQuickRemovePhoto = async () => {
    await updateProfileAvatar(null);
    setPreviewAvatar(null);
    showToast({
      type: 'success',
      title: 'Profil berhasil diperbarui',
      description: 'Foto profil dihapus dan dikembalikan ke avatar inisial.',
    });
  };

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Nama lengkap tidak boleh kosong.');
      return;
    }
    if (!username.trim()) {
      setError('Username tidak boleh kosong.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }

    updateUser({
      fullName: fullName.trim(),
      username: username.trim().replace(/^@+/, ''),
      email: email.trim(),
      bio: bio.trim(),
      jobTitle: jobTitle.trim(),
      companyName: companyName.trim(),
      website: website.trim(),
      avatarColor,
    });
    await updateProfileAvatar(previewAvatar);

    setIsEditing(false);
    setError('');
    showToast({
      type: 'success',
      title: 'Profil berhasil diperbarui',
    });
  };

  return (
    <DashboardLayout
      title="My Profile"
      breadcrumb="Profil Pengguna"
      action={
        !isEditing ? (
          <Button
            variant="lime"
            size="sm"
            onClick={startEditing}
            icon={<Edit3 className="w-4 h-4" />}
          >
            Edit Profile
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={handleCancel}
            icon={<X className="w-4 h-4" />}
          >
            Cancel
          </Button>
        )
      }
    >
      {!isEditing ? (
        /* VIEW PROFILE MODE */
        <div className="max-w-5xl space-y-6">
          {/* Top Identity Card */}
          <section className="rounded-3xl bg-white border border-[#141544]/10 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="relative self-start">
                  <UserAvatar
                    name={user.fullName}
                    avatarDataUrl={user.avatarDataUrl}
                    avatarColor={user.avatarColor}
                    size="xl"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Ganti foto profil"
                    aria-label="Ganti foto profil"
                    className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#E9F960] text-[#141544] border border-[#141544]/20 flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleQuickPhotoUpload}
                    className="hidden"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-extrabold text-[#141544] tracking-tight">
                      {user.fullName}
                    </h2>
                    <span className="text-sm font-medium text-[#141544]/60">
                      @{user.username}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#141544]/80">
                    {user.jobTitle || 'Marketing Specialist'} ·{' '}
                    {user.companyName || workspace.workspaceName}
                  </p>
                  <p className="mt-2 text-xs text-[#141544]/60">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {user.avatarDataUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleQuickRemovePhoto}
                    icon={<Trash2 className="w-3.5 h-3.5" />}
                  >
                    Hapus Foto
                  </Button>
                )}
                <Button
                  variant="navy"
                  size="sm"
                  onClick={startEditing}
                  icon={<Edit3 className="w-3.5 h-3.5" />}
                >
                  Edit Profile
                </Button>
              </div>
            </div>

            {user.bio && (
              <div className="mt-6 pt-6 border-t border-[#141544]/10">
                <p className="text-xs font-bold text-[#141544]/60 mb-1.5">Bio</p>
                <p className="text-sm text-[#141544]/85 leading-relaxed max-w-3xl">
                  {user.bio}
                </p>
              </div>
            )}
          </section>

          {/* Structured Account & Professional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-3xl bg-white border border-[#141544]/10 p-6 space-y-4">
              <h3 className="text-base font-bold text-[#141544]">
                Informasi Akun
              </h3>
              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <UserIcon className="w-4 h-4 text-[#141544]/55 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#141544]/55">Nama Lengkap & Username</p>
                    <p className="font-semibold text-[#141544]">
                      {user.fullName} (@{user.username})
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#141544]/55 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#141544]/55">Alamat Email</p>
                    <p className="font-semibold text-[#141544]">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#141544]/55 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#141544]/55">Website / Portofolio</p>
                    {user.website ? (
                      <a
                        href={
                          user.website.startsWith('http')
                            ? user.website
                            : `https://${user.website}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#141544] underline underline-offset-4"
                      >
                        {user.website}
                      </a>
                    ) : (
                      <p className="text-xs text-[#141544]/50">Belum ditambahkan</p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-[#FDF7E6]/65 border border-[#141544]/10 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#141544]">
                  Informasi Pekerjaan
                </h3>
                <div className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-[#141544]/55 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#141544]/55">Posisi / Jabatan</p>
                      <p className="font-semibold text-[#141544]">
                        {user.jobTitle || '-'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#141544]/55 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#141544]/55">Perusahaan / Agensi</p>
                      <p className="font-semibold text-[#141544]">
                        {user.companyName || '-'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#141544]/10 flex items-center justify-between text-xs">
                <span className="text-[#141544]/65">
                  Ingin mengubah preferensi notifikasi?
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo('settings')}
                  className="font-bold text-[#141544] underline underline-offset-4 cursor-pointer"
                >
                  Account Settings
                </button>
              </div>
            </section>
          </div>
        </div>
      ) : (
        /* EDIT PROFILE MODE WITH LIVE PREVIEW */
        <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveChanges}
            className="lg:col-span-8 rounded-3xl bg-white border border-[#141544]/10 p-6 sm:p-7 space-y-5"
          >
            <div>
              <h2 className="text-xl font-bold text-[#141544]">Edit Profile</h2>
              <p className="mt-1 text-xs text-[#141544]/65">
                Perbarui foto, identitas, dan detail profesional Anda. Perubahan akan disimpan secara lokal di browser.
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            {/* Photo Upload / Remove */}
            <div className="p-4 rounded-2xl bg-[#FDF7E6]/60 border border-[#141544]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <UserAvatar
                  name={fullName || user.fullName}
                  avatarDataUrl={previewAvatar}
                  avatarColor={avatarColor}
                  size="lg"
                />
                <div>
                  <p className="text-xs font-bold text-[#141544]">Foto Profil</p>
                  <p className="text-[11px] text-[#141544]/60 mt-0.5">
                    JPG, PNG, atau WebP (maks. 5 MB). Disimpan di IndexedDB lokal.
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    {AVATAR_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setAvatarColor(c)}
                        aria-label={`Warna inisial ${c}`}
                        className="w-6 h-6 rounded-full flex items-center justify-center border border-[#141544]/20 cursor-pointer"
                        style={{ backgroundColor: c }}
                      >
                        {avatarColor === c && (
                          <Check className="w-3 h-3 text-[#E9F960]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="navy"
                  size="sm"
                  disabled={isProcessingPhoto}
                  onClick={() => fileInputRef.current?.click()}
                  icon={<Camera className="w-3.5 h-3.5" />}
                >
                  {isProcessingPhoto
                    ? 'Memproses...'
                    : previewAvatar
                    ? 'Ganti Foto'
                    : 'Unggah Foto'}
                </Button>
                {previewAvatar && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewAvatar(null)}
                    icon={<Trash2 className="w-3.5 h-3.5" />}
                  >
                    Hapus
                  </Button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Username *
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="username"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  required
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Website / Portofolio (Opsional)
                </label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://portofolio.id"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Posisi / Job Title
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Perusahaan / Agensi
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                Bio Singkat
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Ceritakan fokus pekerjaan atau spesialisasi campaign Anda..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
              />
            </div>

            <div className="pt-4 border-t border-[#141544]/10 flex flex-col-reverse sm:flex-row justify-end gap-3">
              <Button type="button" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button type="submit" variant="lime" icon={<Save className="w-4 h-4" />}>
                Save Changes
              </Button>
            </div>
          </form>

          {/* Live Profile Preview Card */}
          <aside className="lg:col-span-4 rounded-3xl bg-[#141544] text-white p-6 space-y-4">
            <p className="text-xs font-semibold text-[#E9F960]">
              Pratinjau Perubahan Profil
            </p>
            <div className="flex items-center gap-3.5">
              <UserAvatar
                name={fullName || 'Nama Pengguna'}
                avatarDataUrl={previewAvatar}
                avatarColor={avatarColor}
                size="lg"
              />
              <div className="min-w-0">
                <p className="text-base font-bold truncate">
                  {fullName || 'Nama Lengkap'}
                </p>
                <p className="text-xs text-[#E9F960] truncate">
                  @{username.replace(/^@+/, '') || 'username'}
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-white/15 space-y-1.5 text-xs">
              <p className="font-semibold text-white/95">
                {jobTitle || 'Posisi belum diisi'}
                {companyName ? ` · ${companyName}` : ''}
              </p>
              <p className="text-white/70">{email || 'email@domain.id'}</p>
              {website && <p className="text-[#E9F960] truncate">{website}</p>}
            </div>
            <p className="text-xs text-white/80 leading-relaxed pt-2 border-t border-white/15">
              {bio || 'Bio singkat akan ditampilkan di sini.'}
            </p>
          </aside>
        </div>
      )}
    </DashboardLayout>
  );
}
