import React, { useMemo, useState } from 'react';
import {
  Download,
  Edit3,
  ExternalLink,
  GitCompare,
  Plus,
  Radar,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/common/Button';
import { ConfirmDialog, Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { CompetitorProfile, MarketingChannel, SwotData } from '../../types';
import { generateId } from '../../utils/formatters';
import { exportCompetitorsToPDF } from '../../utils/pdfExport';

const CHANNELS: MarketingChannel[] = [
  'Instagram',
  'TikTok',
  'YouTube',
  'Facebook',
  'X',
  'LinkedIn',
  'Website',
  'Email Marketing',
  'Offline Activation',
];

const emptySwot: SwotData = {
  strengths: [],
  weaknesses: [],
  opportunities: [],
  threats: [],
};

export function CompetitorResearchPage() {
  const {
    competitors,
    addCompetitor,
    updateCompetitor,
    deleteCompetitor,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'profiles' | 'compare'>('profiles');
  const [selectedId, setSelectedId] = useState<string>(() => competitors[0]?.id || '');
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    competitors.slice(0, 3).map((c) => c.id)
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editingComp, setEditingComp] = useState<CompetitorProfile | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CompetitorProfile | null>(null);

  // Form fields
  const [brandName, setBrandName] = useState('');
  const [website, setWebsite] = useState('');
  const [instagram, setInstagram] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [youtube, setYoutube] = useState('');
  const [industry, setIndustry] = useState('');
  const [description, setDescription] = useState('');
  const [mainProducts, setMainProducts] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [brandPositioning, setBrandPositioning] = useState('');
  const [communicationStyle, setCommunicationStyle] = useState('');
  const [pillarsText, setPillarsText] = useState('');
  const [formatsText, setFormatsText] = useState('');
  const [marketingActivities, setMarketingActivities] = useState('');
  const [productDifferentiation, setProductDifferentiation] = useState('');
  const [socialPlatforms, setSocialPlatforms] = useState<MarketingChannel[]>(['Instagram', 'TikTok']);

  // SWOT inline point input
  const [swotInputs, setSwotInputs] = useState<Record<keyof SwotData, string>>({
    strengths: '',
    weaknesses: '',
    opportunities: '',
    threats: '',
  });

  const selectedComp = useMemo(
    () => competitors.find((c) => c.id === selectedId) || competitors[0] || null,
    [competitors, selectedId]
  );

  const openAddModal = () => {
    setEditingComp(null);
    setBrandName('');
    setWebsite('');
    setInstagram('');
    setTiktok('');
    setYoutube('');
    setIndustry('');
    setDescription('');
    setMainProducts('');
    setTargetAudience('');
    setBrandPositioning('');
    setCommunicationStyle('');
    setPillarsText('');
    setFormatsText('');
    setMarketingActivities('');
    setProductDifferentiation('');
    setSocialPlatforms(['Instagram', 'TikTok']);
    setFormOpen(true);
  };

  const openEditModal = (c: CompetitorProfile) => {
    setEditingComp(c);
    setBrandName(c.brandName);
    setWebsite(c.website);
    setInstagram(c.instagram);
    setTiktok(c.tiktok);
    setYoutube(c.youtube);
    setIndustry(c.industry);
    setDescription(c.description);
    setMainProducts(c.mainProducts);
    setTargetAudience(c.targetAudience);
    setBrandPositioning(c.brandPositioning);
    setCommunicationStyle(c.communicationStyle);
    setPillarsText(c.contentPillars.join(', '));
    setFormatsText(c.contentFormats.join(', '));
    setMarketingActivities(c.marketingActivities);
    setProductDifferentiation(c.productDifferentiation);
    setSocialPlatforms(c.socialPlatforms);
    setFormOpen(true);
  };

  const handleSaveCompetitor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;

    const payload = {
      brandName: brandName.trim(),
      website: website.trim(),
      instagram: instagram.trim(),
      tiktok: tiktok.trim(),
      youtube: youtube.trim(),
      industry: industry.trim() || 'Umum',
      description: description.trim(),
      mainProducts: mainProducts.trim(),
      targetAudience: targetAudience.trim(),
      brandPositioning: brandPositioning.trim(),
      communicationStyle: communicationStyle.trim(),
      contentPillars: pillarsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      socialPlatforms,
      contentFormats: formatsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      marketingActivities: marketingActivities.trim(),
      productDifferentiation: productDifferentiation.trim(),
    };

    if (editingComp) {
      updateCompetitor(editingComp.id, { ...payload, isSample: false });
      showToast({ type: 'success', title: 'Data kompetitor diperbarui' });
    } else {
      const created: CompetitorProfile = {
        ...payload,
        id: generateId('comp'),
        swot: { ...emptySwot },
        isSample: false,
        updatedAt: new Date().toISOString(),
      };
      addCompetitor(created);
      setSelectedId(created.id);
      setCompareIds((prev) => Array.from(new Set([...prev, created.id])).slice(0, 4));
      showToast({ type: 'success', title: 'Kompetitor baru disimpan' });
    }
    setFormOpen(false);
  };

  const handleAddSwotPoint = (key: keyof SwotData) => {
    if (!selectedComp) return;
    const val = swotInputs[key].trim();
    if (!val) return;
    updateCompetitor(selectedComp.id, {
      swot: {
        ...selectedComp.swot,
        [key]: [...selectedComp.swot[key], val],
      },
      isSample: false,
    });
    setSwotInputs((prev) => ({ ...prev, [key]: '' }));
  };

  const handleRemoveSwotPoint = (key: keyof SwotData, idx: number) => {
    if (!selectedComp) return;
    updateCompetitor(selectedComp.id, {
      swot: {
        ...selectedComp.swot,
        [key]: selectedComp.swot[key].filter((_, i) => i !== idx),
      },
      isSample: false,
    });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(0, 4)
    );
  };

  const comparedList = useMemo(
    () => competitors.filter((c) => compareIds.includes(c.id)),
    [competitors, compareIds]
  );

  return (
    <DashboardLayout
      title="Competitor Research"
      breadcrumb="Riset Kompetitor"
      action={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportCompetitorsToPDF(competitors)}
            icon={<Download className="w-4 h-4" />}
            className="hidden sm:inline-flex"
          >
            Ekspor PDF
          </Button>
          <Button
            variant="lime"
            size="sm"
            onClick={openAddModal}
            icon={<Plus className="w-4 h-4" />}
          >
            Tambah Kompetitor
          </Button>
        </div>
      }
    >
      {/* Header Explanation + Manual Input Notice */}
      <div className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#141544]">
            Competitor Research
          </h2>
          <p className="mt-1 text-sm text-[#141544]/70">
            Pelajari pendekatan kompetitor dan temukan peluang untuk membangun strategi brand yang lebih kompetitif.
          </p>
          <p className="mt-2 text-xs text-[#141544]/55">
            Catatan: Seluruh data di modul ini dimasukkan dan disunting secara manual oleh tim Anda (bukan hasil scraping otomatis). Entri bawaan ditandai sebagai Data Contoh (Demo).
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FDF7E6] border border-[#141544]/10 self-start md:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('profiles')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              activeTab === 'profiles' ? 'bg-[#141544] text-white' : 'text-[#141544]/75'
            }`}
          >
            <Radar className="w-3.5 h-3.5" />
            <span>Profil & SWOT</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('compare')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
              activeTab === 'compare' ? 'bg-[#141544] text-white' : 'text-[#141544]/75'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            <span>Bandingkan ({comparedList.length})</span>
          </button>
        </div>
      </div>

      {competitors.length === 0 ? (
        <EmptyState
          icon={<Radar className="w-6 h-6" />}
          title="Belum ada data kompetitor"
          description="Tambahkan profil brand kompetitor secara manual untuk mendokumentasikan positioning, gaya komunikasi, dan analisis SWOT."
          actionLabel="Tambah Kompetitor Pertama"
          onAction={openAddModal}
        />
      ) : activeTab === 'profiles' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Competitor List */}
          <div className="lg:col-span-4 space-y-3">
            {competitors.map((c) => {
              const active = selectedComp?.id === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#141544] text-white border-[#141544]'
                      : 'bg-white text-[#141544] border-[#141544]/10 hover:bg-[#FDF7E6]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl font-bold text-sm flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-[#E9F960] text-[#141544]'
                            : 'bg-[#FDF7E6] text-[#141544] border border-[#141544]/10'
                        }`}
                      >
                        {c.brandName.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{c.brandName}</p>
                        <p
                          className={`text-xs truncate ${
                            active ? 'text-white/75' : 'text-[#141544]/60'
                          }`}
                        >
                          {c.industry} · {c.isSample ? 'Data Contoh (Demo)' : 'Riset Tersimpan'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p
                    className={`mt-2.5 text-xs line-clamp-2 ${
                      active ? 'text-white/80' : 'text-[#141544]/70'
                    }`}
                  >
                    {c.description || c.brandPositioning}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Selected Competitor Detail & SWOT */}
          {selectedComp && (
            <div className="lg:col-span-8 space-y-6">
              {/* Profile Card */}
              <div className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#141544]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#141544]/60">
                      {selectedComp.industry} ·{' '}
                      {selectedComp.isSample ? 'Data Contoh (Demo)' : 'Riset Tersimpan'}
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-[#141544]">
                      {selectedComp.brandName}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#141544]/75">
                      {selectedComp.website && (
                        <span className="inline-flex items-center gap-1">
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{selectedComp.website}</span>
                        </span>
                      )}
                      {selectedComp.instagram && <span>IG: {selectedComp.instagram}</span>}
                      {selectedComp.tiktok && <span>TikTok: {selectedComp.tiktok}</span>}
                      {selectedComp.youtube && <span>YT: {selectedComp.youtube}</span>}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEditModal(selectedComp)}
                      icon={<Edit3 className="w-3.5 h-3.5" />}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => exportCompetitorsToPDF([selectedComp])}
                      icon={<Download className="w-3.5 h-3.5" />}
                    >
                      Unduh PDF
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setDeleteTarget(selectedComp)}
                      icon={<Trash2 className="w-3.5 h-3.5 text-red-600" />}
                    >
                      Hapus
                    </Button>
                  </div>
                </div>

                {/* Structured Analysis Sections */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-[#FDF7E6]/55 border border-[#141544]/10">
                    <p className="font-bold text-[#141544]">Deskripsi & Produk Utama</p>
                    <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                      {selectedComp.description || '-'}
                    </p>
                    <p className="mt-2 font-semibold text-[#141544]">
                      Produk: {selectedComp.mainProducts || '-'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FDF7E6]/55 border border-[#141544]/10">
                    <p className="font-bold text-[#141544]">Target Audiens</p>
                    <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                      {selectedComp.targetAudience || '-'}
                    </p>
                    <p className="mt-2 font-semibold text-[#141544]">
                      Diferensiasi: {selectedComp.productDifferentiation || '-'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl border border-[#141544]/10">
                    <p className="font-bold text-[#141544]">1. Brand Positioning</p>
                    <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                      {selectedComp.brandPositioning || '-'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl border border-[#141544]/10">
                    <p className="font-bold text-[#141544]">2. Gaya Komunikasi</p>
                    <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                      {selectedComp.communicationStyle || '-'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl border border-[#141544]/10">
                    <p className="font-bold text-[#141544]">3. Content Pillars & Format</p>
                    <p className="mt-1.5 text-[#141544]/80">
                      Pilar: {selectedComp.contentPillars.join(', ') || '-'}
                    </p>
                    <p className="mt-1 text-[#141544]/75">
                      Format: {selectedComp.contentFormats.join(', ') || '-'}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl border border-[#141544]/10">
                    <p className="font-bold text-[#141544]">4. Platform & Aktivitas Marketing</p>
                    <p className="mt-1.5 text-[#141544]/80">
                      Platform: {selectedComp.socialPlatforms.join(', ') || '-'}
                    </p>
                    <p className="mt-1 text-[#141544]/75 leading-relaxed">
                      {selectedComp.marketingActivities || '-'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Editable SWOT Cards */}
              <div className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-base font-bold text-[#141544]">
                      Analisis SWOT (Dapat Disunting)
                    </h4>
                    <p className="text-xs text-[#141544]/60">
                      Tambahkan atau hapus poin Strengths, Weaknesses, Opportunities, dan Threats.
                    </p>
                  </div>
                  <Save className="w-4 h-4 text-[#141544]/45" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(
                    [
                      { key: 'strengths', title: '7. Strengths (Kekuatan)', bg: 'bg-[#FDF7E6]/65' },
                      { key: 'weaknesses', title: '8. Weaknesses (Kelemahan)', bg: 'bg-white' },
                      { key: 'opportunities', title: '9. Opportunities (Peluang)', bg: 'bg-white' },
                      { key: 'threats', title: '10. Threats (Ancaman)', bg: 'bg-[#FDF7E6]/65' },
                    ] as const
                  ).map((box) => (
                    <div
                      key={box.key}
                      className={`p-4 rounded-2xl border border-[#141544]/12 ${box.bg} flex flex-col justify-between`}
                    >
                      <div>
                        <p className="text-xs font-bold text-[#141544] mb-2.5">
                          {box.title}
                        </p>
                        <ul className="space-y-2 mb-3">
                          {selectedComp.swot[box.key].length === 0 ? (
                            <li className="text-xs text-[#141544]/50">Belum ada poin.</li>
                          ) : (
                            selectedComp.swot[box.key].map((pt, i) => (
                              <li
                                key={i}
                                className="flex items-start justify-between gap-2 text-xs text-[#141544]/85 bg-white/80 p-2 rounded-xl border border-[#141544]/8"
                              >
                                <span className="leading-relaxed">{pt}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSwotPoint(box.key, i)}
                                  aria-label="Hapus poin SWOT"
                                  className="text-[#141544]/45 hover:text-red-600 cursor-pointer shrink-0"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </li>
                            ))
                          )}
                        </ul>
                      </div>
                      <div className="flex gap-1.5 pt-2 border-t border-[#141544]/10">
                        <input
                          type="text"
                          value={swotInputs[box.key]}
                          onChange={(e) =>
                            setSwotInputs((prev) => ({
                              ...prev,
                              [box.key]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddSwotPoint(box.key);
                            }
                          }}
                          placeholder="Tambah poin..."
                          className="flex-1 px-2.5 py-1.5 rounded-lg border border-[#141544]/15 text-xs bg-white"
                        />
                        <Button
                          size="sm"
                          variant="navy"
                          onClick={() => handleAddSwotPoint(box.key)}
                        >
                          Tambah
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Side-by-Side Comparison View */
        <div className="space-y-5">
          <div className="rounded-2xl bg-white border border-[#141544]/10 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#141544] mr-1">
                Pilih Kompetitor (Maks 4):
              </span>
              {competitors.map((c) => {
                const selected = compareIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleCompare(c.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                      selected
                        ? 'bg-[#141544] text-[#E9F960] border-[#141544]'
                        : 'bg-white text-[#141544]/75 border-[#141544]/15'
                    }`}
                  >
                    {c.brandName}
                  </button>
                );
              })}
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => exportCompetitorsToPDF(comparedList)}
              icon={<Download className="w-3.5 h-3.5" />}
            >
              Ekspor Perbandingan PDF
            </Button>
          </div>

          {comparedList.length === 0 ? (
            <EmptyState
              icon={<GitCompare className="w-6 h-6" />}
              title="Pilih minimal 1 kompetitor"
              description="Klik tombol nama brand kompetitor di atas untuk membandingkan strategi mereka secara berdampingan."
            />
          ) : (
            <div className="rounded-3xl bg-white border border-[#141544]/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#141544] text-white text-xs">
                      <th className="py-3.5 px-4 w-44">Dimensi Analisis</th>
                      {comparedList.map((c) => (
                        <th key={c.id} className="py-3.5 px-4">
                          {c.brandName}
                          <span className="block text-[10px] font-normal text-[#E9F960]">
                            {c.industry}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141544]/10 text-xs">
                    {[
                      {
                        label: 'Brand Positioning',
                        render: (c: CompetitorProfile) => c.brandPositioning || '-',
                      },
                      {
                        label: 'Target Audiens',
                        render: (c: CompetitorProfile) => c.targetAudience || '-',
                      },
                      {
                        label: 'Gaya Komunikasi',
                        render: (c: CompetitorProfile) => c.communicationStyle || '-',
                      },
                      {
                        label: 'Strategi Konten',
                        render: (c: CompetitorProfile) =>
                          c.contentPillars.join(', ') || '-',
                      },
                      {
                        label: 'Platform Sosial',
                        render: (c: CompetitorProfile) =>
                          c.socialPlatforms.join(', ') || '-',
                      },
                      {
                        label: 'Diferensiasi Produk',
                        render: (c: CompetitorProfile) => c.productDifferentiation || '-',
                      },
                      {
                        label: 'Kekuatan (Strengths)',
                        render: (c: CompetitorProfile) =>
                          c.swot.strengths.join('; ') || '-',
                      },
                      {
                        label: 'Kelemahan (Weaknesses)',
                        render: (c: CompetitorProfile) =>
                          c.swot.weaknesses.join('; ') || '-',
                      },
                    ].map((row) => (
                      <tr key={row.label} className="align-top">
                        <td className="py-3.5 px-4 font-bold text-[#141544] bg-[#FDF7E6]/45">
                          {row.label}
                        </td>
                        {comparedList.map((c) => (
                          <td
                            key={c.id}
                            className="py-3.5 px-4 text-[#141544]/80 leading-relaxed"
                          >
                            {row.render(c)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Competitor Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingComp ? 'Edit Profil Kompetitor' : 'Tambah Kompetitor Baru'}
        subtitle="Masukkan informasi kompetitor secara manual untuk dokumentasi tim."
        size="xl"
      >
        <form onSubmit={handleSaveCompetitor} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Nama Brand Kompetitor *
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Industri</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="Misal: Home & Living, F&B"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Website URL</label>
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Akun Instagram</label>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="@brand"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Akun TikTok</label>
              <input
                type="text"
                value={tiktok}
                onChange={(e) => setTiktok(e.target.value)}
                placeholder="@brand"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Akun YouTube</label>
              <input
                type="text"
                value={youtube}
                onChange={(e) => setYoutube(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Deskripsi Brand</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Produk atau Layanan Utama
              </label>
              <textarea
                rows={2}
                value={mainProducts}
                onChange={(e) => setMainProducts(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Target Audiens</label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Diferensiasi Produk</label>
              <input
                type="text"
                value={productDifferentiation}
                onChange={(e) => setProductDifferentiation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Brand Positioning</label>
              <textarea
                rows={2}
                value={brandPositioning}
                onChange={(e) => setBrandPositioning(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Gaya Komunikasi</label>
              <textarea
                rows={2}
                value={communicationStyle}
                onChange={(e) => setCommunicationStyle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Content Pillars (pisahkan koma)
              </label>
              <input
                type="text"
                value={pillarsText}
                onChange={(e) => setPillarsText(e.target.value)}
                placeholder="Edukasi, Testimoni, Promo"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Format Konten (pisahkan koma)
              </label>
              <input
                type="text"
                value={formatsText}
                onChange={(e) => setFormatsText(e.target.value)}
                placeholder="Reels, Carousel, Artikel"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Platform Aktif</label>
            <div className="flex flex-wrap gap-1.5">
              {CHANNELS.map((ch) => {
                const active = socialPlatforms.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() =>
                      setSocialPlatforms(
                        active
                          ? socialPlatforms.filter((x) => x !== ch)
                          : [...socialPlatforms, ch]
                      )
                    }
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      active
                        ? 'bg-[#141544] text-[#E9F960] border-[#141544]'
                        : 'bg-white text-[#141544]/75 border-[#141544]/15'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Aktivitas Pemasaran Tercatat
            </label>
            <textarea
              rows={2}
              value={marketingActivities}
              onChange={(e) => setMarketingActivities(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="navy">
              {editingComp ? 'Simpan Perubahan' : 'Simpan Kompetitor'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteCompetitor(deleteTarget.id);
            showToast({ type: 'info', title: 'Kompetitor dihapus' });
          }
        }}
        title="Hapus Data Kompetitor?"
        description={`Profil "${deleteTarget?.brandName || ''}" beserta catatan SWOT-nya akan dihapus dari daftar riset.`}
        confirmLabel="Hapus"
        danger
      />
    </DashboardLayout>
  );
}
