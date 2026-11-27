import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ClipboardCopy,
  CopyPlus,
  Download,
  Edit3,
  FolderPlus,
  Layers,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/common/Button';
import {
  buildDeterministicStrategy,
  defaultStrategyInput,
  findTemplateByObjective,
  strategyTemplates,
} from '../../data/strategyTemplates';
import {
  CampaignObjective,
  MarketingChannel,
  StrategyInput,
  StrategyOutput,
  ToneOfVoice,
} from '../../types';
import { formatDateID, formatIDR, generateId } from '../../utils/formatters';
import { exportStrategyToPDF } from '../../utils/pdfExport';

const OBJECTIVES: CampaignObjective[] = [
  'Brand Awareness',
  'Engagement',
  'Lead Generation',
  'Sales Conversion',
  'Product Launch',
  'Community Building',
  'Traffic Generation',
];

const TONES: ToneOfVoice[] = [
  'Professional',
  'Friendly',
  'Educational',
  'Entertaining',
  'Inspirational',
  'Persuasive',
  'Casual',
];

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

const STEPS = [
  { num: 1, title: 'Informasi Campaign' },
  { num: 2, title: 'Target Audiens' },
  { num: 3, title: 'Arah Campaign' },
  { num: 4, title: 'Channel Pemasaran' },
  { num: 5, title: 'Template Strategi' },
  { num: 6, title: 'Pratinjau Strategi' },
];

export function StrategyStudioPage() {
  const {
    strategies,
    saveStrategy,
    deleteStrategy,
    addCampaign,
    navigateTo,
    showToast,
    user,
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [input, setInput] = useState<StrategyInput>(defaultStrategyInput);
  const [newChar, setNewChar] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isCompiling, setIsCompiling] = useState(false);

  const [generatedStrategy, setGeneratedStrategy] = useState<StrategyOutput | null>(
    () => strategies[0] || null
  );
  const [isEditingOutput, setIsEditingOutput] = useState(false);

  const selectedTemplate = useMemo(
    () =>
      strategyTemplates.find((t) => t.id === input.templateId) ||
      findTemplateByObjective(input.objective),
    [input.templateId, input.objective]
  );

  const updateInput = <K extends keyof StrategyInput>(
    key: K,
    value: StrategyInput[K]
  ) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const handleObjectiveChange = (objective: CampaignObjective) => {
    const matched = findTemplateByObjective(objective);
    setInput((prev) => ({
      ...prev,
      objective,
      templateId: matched.id,
    }));
  };

  const addCharacteristic = () => {
    const trimmed = newChar.trim();
    if (!trimmed) return;
    if (input.characteristics.includes(trimmed)) {
      setNewChar('');
      return;
    }
    updateInput('characteristics', [...input.characteristics, trimmed]);
    setNewChar('');
  };

  const removeCharacteristic = (item: string) => {
    updateInput(
      'characteristics',
      input.characteristics.filter((c) => c !== item)
    );
  };

  const toggleChannel = (channel: MarketingChannel) => {
    if (input.channels.includes(channel)) {
      updateInput(
        'channels',
        input.channels.filter((c) => c !== channel)
      );
    } else {
      updateInput('channels', [...input.channels, channel]);
    }
  };

  const moveChannelPriority = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= input.channels.length) return;
    const copy = [...input.channels];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    updateInput('channels', copy);
  };

  const validateStep = (targetStep: number): boolean => {
    setValidationError('');
    if (targetStep >= 2 && step === 1) {
      if (!input.campaignName.trim() || !input.brandName.trim()) {
        setValidationError('Nama Campaign dan Nama Brand wajib diisi.');
        return false;
      }
    }
    if (targetStep >= 5 && step === 4) {
      if (input.channels.length === 0) {
        setValidationError('Pilih minimal satu channel pemasaran.');
        return false;
      }
    }
    return true;
  };

  const handleCompileStrategy = (existingId?: string) => {
    setIsCompiling(true);
    window.setTimeout(() => {
      const result = buildDeterministicStrategy(input, existingId);
      setGeneratedStrategy(result);
      setIsCompiling(false);
      setStep(6);
      setIsEditingOutput(false);
      showToast({
        type: 'success',
        title: 'Struktur strategi siap ditinjau',
        description: `Disusun dari ${selectedTemplate.name} dan parameter pilihan Anda.`,
      });
    }, 240);
  };

  const handleNext = () => {
    const next = step + 1;
    if (!validateStep(next)) return;
    if (step === 5) {
      handleCompileStrategy();
      return;
    }
    setStep(Math.min(6, next));
  };

  const handlePrev = () => {
    setValidationError('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSaveCurrentStrategy = () => {
    if (!generatedStrategy) return;
    saveStrategy(generatedStrategy);
    showToast({
      type: 'success',
      title: 'Strategi disimpan',
      description: `"${generatedStrategy.title}" tersimpan di workspace lokal.`,
    });
  };

  const handleDuplicateStrategy = () => {
    if (!generatedStrategy) return;
    const copy: StrategyOutput = {
      ...generatedStrategy,
      id: generateId('str'),
      title: `${generatedStrategy.title} (Salinan)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveStrategy(copy);
    setGeneratedStrategy(copy);
    showToast({
      type: 'success',
      title: 'Strategi berhasil diduplikasi',
    });
  };

  const handleCopyStrategyText = async () => {
    if (!generatedStrategy) return;
    const s = generatedStrategy.sections;
    const text = [
      `STRATEGI CAMPAIGN: ${generatedStrategy.title}`,
      `1. Ringkasan Campaign:\n${s.overview}`,
      `2. Tujuan Campaign:\n${s.objectives}`,
      `3. Persona Target Audiens:\n${s.audiencePersona}`,
      `4. Pesan Komunikasi Utama:\n${s.mainCommunicationMessage}`,
      `5. Positioning Campaign:\n${s.campaignPositioning}`,
      `6. Content Pillars:\n${s.contentPillars.map((p, i) => `${i + 1}. ${p}`).join('\n')}`,
      `7. Strategi Channel:\n${s.channelStrategy.map((c) => `Prioritas ${c.priority} - ${c.channel}: ${c.role}`).join('\n')}`,
      `8. Rekomendasi Format Konten:\n${s.contentFormats.map((f) => `- ${f}`).join('\n')}`,
      `9. Timeline:\n${s.timeline.map((t) => `${t.phase} (${t.duration}): ${t.focus}`).join('\n')}`,
      `10. Saran KPI:\n${s.suggestedKpis.map((k) => `- ${k.metric}: ${k.target}`).join('\n')}`,
      `11. Alokasi Budget:\n${s.budgetAllocation.map((b) => `- ${b.category}: ${b.percentage}% (${formatIDR(b.amount)})`).join('\n')}`,
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      showToast({
        type: 'success',
        title: 'Strategi disalin ke clipboard',
      });
    } catch {
      showToast({
        type: 'warning',
        title: 'Gagal menyalin otomatis',
        description: 'Gunakan fitur Unduh PDF untuk menyimpan dokumen.',
      });
    }
  };

  const handleCreateCampaignFromStrategy = () => {
    if (!generatedStrategy) return;
    saveStrategy(generatedStrategy);
    const today = new Date();
    const end = new Date(today.getTime() + 30 * 86400000);
    const newCampaignId = generateId('cmp');

    addCampaign({
      id: newCampaignId,
      name: generatedStrategy.input.campaignName || generatedStrategy.title,
      brand: generatedStrategy.input.brandName || 'Brand Saya',
      projectName: generatedStrategy.input.campaignTheme || 'Inisiatif Strategis',
      objective: generatedStrategy.input.objective,
      status: 'Planned',
      progress: 15,
      startDate: today.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
      budget: generatedStrategy.input.budget || 25000000,
      teamMembers: [user.fullName],
      leadMember: user.fullName,
      channels: generatedStrategy.input.channels,
      description: generatedStrategy.sections.overview,
      notes: `Dibuat langsung dari Campaign Strategy Studio (${generatedStrategy.title}).`,
      strategyId: generatedStrategy.id,
      createdAt: new Date().toISOString(),
      tasks: generatedStrategy.sections.checklist.map((c) => ({
        id: generateId('tsk'),
        title: c.item,
        assignee: user.fullName,
        dueDate: end.toISOString().slice(0, 10),
        column: c.done ? 'Completed' : 'To Do',
        completed: c.done,
      })),
    });

    showToast({
      type: 'success',
      title: 'Campaign dibuat dari strategi',
      description: 'Mengalihkan ke Campaign Management.',
    });
    navigateTo('campaigns');
  };

  const handleLoadSavedStrategy = (item: StrategyOutput) => {
    setInput(item.input);
    setGeneratedStrategy(item);
    setStep(6);
    setIsEditingOutput(false);
  };

  const handleStartFresh = () => {
    setInput({
      ...defaultStrategyInput,
      campaignName: '',
      brandName: '',
      description: '',
    });
    setGeneratedStrategy(null);
    setStep(1);
    setIsEditingOutput(false);
  };

  return (
    <DashboardLayout
      title="Campaign Strategy Studio"
      breadcrumb="Perencanaan Strategi"
      action={
        <Button
          variant="outline"
          size="sm"
          onClick={handleStartFresh}
          icon={<Plus className="w-4 h-4" />}
        >
          Brief Baru
        </Button>
      }
    >
      {/* Stepper */}
      <div className="mb-6 rounded-2xl bg-white border border-[#141544]/10 p-3 sm:p-4 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[620px] gap-2">
          {STEPS.map((s) => {
            const active = step === s.num;
            const passed = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num === 6 && !generatedStrategy) {
                    handleCompileStrategy();
                  } else {
                    setStep(s.num);
                  }
                }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#141544] text-white'
                    : passed
                    ? 'bg-[#E9F960]/45 text-[#141544]'
                    : 'text-[#141544]/60 hover:bg-[#FDF7E6]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold tabular-nums ${
                    active
                      ? 'bg-[#E9F960] text-[#141544]'
                      : passed
                      ? 'bg-[#141544] text-white'
                      : 'bg-[#FDF7E6] text-[#141544]'
                  }`}
                >
                  {passed ? <Check className="w-3.5 h-3.5" /> : s.num}
                </span>
                <span>{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Wizard / Strategy Output Column */}
        <div className="lg:col-span-8 rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-7">
          {validationError && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {validationError}
            </div>
          )}

          {/* STEP 1 — Campaign Information */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#141544]/55">
                  Langkah 1 dari 6
                </p>
                <h2 className="text-xl font-bold text-[#141544] mt-1">
                  Informasi Dasar Campaign
                </h2>
                <p className="text-sm text-[#141544]/65 mt-1">
                  Tentukan identitas campaign, tujuan utama, serta estimasi durasi dan anggaran.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Nama Campaign *
                  </label>
                  <input
                    type="text"
                    value={input.campaignName}
                    onChange={(e) => updateInput('campaignName', e.target.value)}
                    placeholder="Misal: Peluncuran Produk Q1"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Nama Brand *
                  </label>
                  <input
                    type="text"
                    value={input.brandName}
                    onChange={(e) => updateInput('brandName', e.target.value)}
                    placeholder="Misal: Karsa Living"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Industri
                  </label>
                  <input
                    type="text"
                    value={input.industry}
                    onChange={(e) => updateInput('industry', e.target.value)}
                    placeholder="Misal: F&B, Kecantikan, B2B SaaS"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Produk atau Layanan
                  </label>
                  <input
                    type="text"
                    value={input.productOrService}
                    onChange={(e) => updateInput('productOrService', e.target.value)}
                    placeholder="Produk unggulan yang dipromosikan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Deskripsi Singkat Campaign
                </label>
                <textarea
                  rows={3}
                  value={input.description}
                  onChange={(e) => updateInput('description', e.target.value)}
                  placeholder="Jelaskan konteks singkat dan fokus utama campaign ini..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-2">
                  Tujuan Campaign (Campaign Objective)
                </label>
                <div className="flex flex-wrap gap-2">
                  {OBJECTIVES.map((obj) => (
                    <button
                      key={obj}
                      type="button"
                      onClick={() => handleObjectiveChange(obj)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        input.objective === obj
                          ? 'bg-[#141544] text-[#E9F960] border-[#141544]'
                          : 'bg-white text-[#141544]/75 border-[#141544]/15 hover:bg-[#FDF7E6]'
                      }`}
                    >
                      {obj}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Durasi Campaign
                  </label>
                  <input
                    type="text"
                    value={input.duration}
                    onChange={(e) => updateInput('duration', e.target.value)}
                    placeholder="Misal: 4 Minggu atau 1 Bulan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Anggaran Campaign (IDR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500000}
                    value={input.budget}
                    onChange={(e) => updateInput('budget', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm tabular-nums focus:outline-none focus:border-[#141544]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — Target Audience */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#141544]/55">
                  Langkah 2 dari 6
                </p>
                <h2 className="text-xl font-bold text-[#141544] mt-1">
                  Profil Target Audiens
                </h2>
                <p className="text-sm text-[#141544]/65 mt-1">
                  Petakan demografi, karakteristik, hambatan, serta kebutuhan audiens utama.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Rentang Usia
                  </label>
                  <input
                    type="text"
                    value={input.targetAge}
                    onChange={(e) => updateInput('targetAge', e.target.value)}
                    placeholder="Misal: 24–38 tahun"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Gender (Opsional)
                  </label>
                  <select
                    value={input.gender}
                    onChange={(e) => updateInput('gender', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm bg-white focus:outline-none focus:border-[#141544]"
                  >
                    <option value="Semua">Semua Gender</option>
                    <option value="Perempuan">Perempuan</option>
                    <option value="Laki-laki">Laki-laki</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Lokasi Geografis
                  </label>
                  <input
                    type="text"
                    value={input.location}
                    onChange={(e) => updateInput('location', e.target.value)}
                    placeholder="Kota / Wilayah"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Karakteristik Audiens (Tambah beberapa poin)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newChar}
                    onChange={(e) => setNewChar(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCharacteristic();
                      }
                    }}
                    placeholder="Ketik karakteristik lalu tekan Tambah..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                  <Button type="button" variant="navy" size="sm" onClick={addCharacteristic}>
                    Tambah
                  </Button>
                </div>
                {input.characteristics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {input.characteristics.map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FDF7E6] border border-[#141544]/12 text-xs font-medium text-[#141544]"
                      >
                        <span>{c}</span>
                        <button
                          type="button"
                          onClick={() => removeCharacteristic(c)}
                          aria-label={`Hapus ${c}`}
                          className="text-[#141544]/55 hover:text-[#141544] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Minat Audiens
                  </label>
                  <textarea
                    rows={2}
                    value={input.interests}
                    onChange={(e) => updateInput('interests', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Perilaku Konsumsi Konten
                  </label>
                  <textarea
                    rows={2}
                    value={input.behavior}
                    onChange={(e) => updateInput('behavior', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Masalah Utama (Pain Points)
                  </label>
                  <textarea
                    rows={2}
                    value={input.painPoints}
                    onChange={(e) => updateInput('painPoints', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Kebutuhan Audiens
                  </label>
                  <textarea
                    rows={2}
                    value={input.needs}
                    onChange={(e) => updateInput('needs', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 — Campaign Direction */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#141544]/55">
                  Langkah 3 dari 6
                </p>
                <h2 className="text-xl font-bold text-[#141544] mt-1">
                  Arah Komunikasi & Pesan
                </h2>
                <p className="text-sm text-[#141544]/65 mt-1">
                  Tetapkan pesan utama, gaya bahasa, tema, serta persepsi brand yang diinginkan.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Pesan Utama Campaign (Main Message)
                </label>
                <input
                  type="text"
                  value={input.mainMessage}
                  onChange={(e) => updateInput('mainMessage', e.target.value)}
                  placeholder="Kalimat inti yang ingin diingat audiens"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-2">
                  Tone of Voice
                </label>
                <div className="flex flex-wrap gap-2">
                  {TONES.map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => updateInput('toneOfVoice', tone)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        input.toneOfVoice === tone
                          ? 'bg-[#141544] text-[#E9F960] border-[#141544]'
                          : 'bg-white text-[#141544]/75 border-[#141544]/15 hover:bg-[#FDF7E6]'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Tema Campaign
                  </label>
                  <input
                    type="text"
                    value={input.campaignTheme}
                    onChange={(e) => updateInput('campaignTheme', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                    Referensi Kompetitor
                  </label>
                  <input
                    type="text"
                    value={input.competitorReferences}
                    onChange={(e) => updateInput('competitorReferences', e.target.value)}
                    placeholder="Nama brand pembanding"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Poin Komunikasi Kunci
                </label>
                <textarea
                  rows={2}
                  value={input.keyPoints}
                  onChange={(e) => updateInput('keyPoints', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141544] mb-1.5">
                  Persepsi Brand yang Diinginkan
                </label>
                <input
                  type="text"
                  value={input.desiredPerception}
                  onChange={(e) => updateInput('desiredPerception', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
                />
              </div>
            </div>
          )}

          {/* STEP 4 — Marketing Channels */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#141544]/55">
                  Langkah 4 dari 6
                </p>
                <h2 className="text-xl font-bold text-[#141544] mt-1">
                  Pilih & Urutkan Prioritas Channel
                </h2>
                <p className="text-sm text-[#141544]/65 mt-1">
                  Pilih platform distribusi yang sesuai lalu atur urutan prioritas utamanya.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CHANNELS.map((ch) => {
                  const selected = input.channels.includes(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleChannel(ch)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        selected
                          ? 'bg-[#141544] text-white border-[#141544]'
                          : 'bg-white text-[#141544] border-[#141544]/15 hover:bg-[#FDF7E6]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-semibold">{ch}</span>
                      {selected && (
                        <CheckCircle2 className="w-4 h-4 text-[#E9F960] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <p className="text-xs font-bold text-[#141544] mb-2.5">
                  Urutan Prioritas Channel Terpilih ({input.channels.length})
                </p>
                {input.channels.length === 0 ? (
                  <p className="text-xs text-[#141544]/60">
                    Belum ada channel dipilih. Klik minimal satu platform di atas.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {input.channels.map((ch, idx) => (
                      <div
                        key={ch}
                        className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FDF7E6]/65 border border-[#141544]/10"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-lg bg-[#141544] text-[#E9F960] text-xs font-bold flex items-center justify-center tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="text-sm font-semibold text-[#141544]">
                            {ch}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveChannelPriority(idx, -1)}
                            aria-label="Naikkan prioritas"
                            className="p-1.5 rounded-lg hover:bg-white disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === input.channels.length - 1}
                            onClick={() => moveChannelPriority(idx, 1)}
                            aria-label="Turunkan prioritas"
                            className="p-1.5 rounded-lg hover:bg-white disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 5 — Strategy Template Selection */}
          {step === 5 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#141544]/55">
                  Langkah 5 dari 6
                </p>
                <h2 className="text-xl font-bold text-[#141544] mt-1">
                  Pilih Template Strategi Terstruktur
                </h2>
                <p className="text-sm text-[#141544]/65 mt-1">
                  Setiap template menyusun kerangka pilar konten, pembagian anggaran, dan saran KPI berdasarkan aturan lokal SEGMA.AI.
                </p>
              </div>

              <div className="space-y-3">
                {strategyTemplates.map((tpl) => {
                  const selected = input.templateId === tpl.id;
                  return (
                    <div
                      key={tpl.id}
                      onClick={() => updateInput('templateId', tpl.id)}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#141544] text-white border-[#141544]'
                          : 'bg-white text-[#141544] border-[#141544]/12 hover:border-[#141544]/30 hover:bg-[#FDF7E6]/45'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p
                            className={`text-xs font-semibold ${
                              selected ? 'text-[#E9F960]' : 'text-[#141544]/60'
                            }`}
                          >
                            Cocok untuk: {tpl.objective} · Durasi ideal {tpl.recommendedDuration}
                          </p>
                          <h3 className="mt-1 text-base font-bold">{tpl.name}</h3>
                        </div>
                        {selected && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#E9F960] text-[#141544] text-xs font-bold">
                            Terpilih
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          selected ? 'text-white/80' : 'text-[#141544]/70'
                        }`}
                      >
                        {tpl.tagline}
                      </p>
                      <div
                        className={`mt-3 pt-3 border-t text-xs flex flex-wrap gap-x-4 gap-y-1 ${
                          selected
                            ? 'border-white/15 text-white/80'
                            : 'border-[#141544]/10 text-[#141544]/70'
                        }`}
                      >
                        <span>
                          Pilar: {tpl.defaultPillars.slice(0, 2).join(', ')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 6 — Strategy Preview & Edit */}
          {step === 6 && (
            <div>
              {isCompiling || !generatedStrategy ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E9F960] text-[#141544] mx-auto flex items-center justify-center animate-pulse">
                    <Layers className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-bold text-[#141544]">
                    Menyusun Dokumen Strategi dari Template...
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Action Toolbar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#141544]/10">
                    <div>
                      <p className="text-xs font-semibold text-[#141544]/55">
                        Dokumen Strategi Terstruktur · Berbasis Template Lokal
                      </p>
                      {isEditingOutput ? (
                        <input
                          type="text"
                          value={generatedStrategy.title}
                          onChange={(e) =>
                            setGeneratedStrategy({
                              ...generatedStrategy,
                              title: e.target.value,
                            })
                          }
                          className="mt-1 px-3 py-1.5 rounded-xl border border-[#141544]/20 text-lg font-bold text-[#141544] w-full"
                        />
                      ) : (
                        <h2 className="mt-1 text-xl font-extrabold text-[#141544]">
                          {generatedStrategy.title}
                        </h2>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant={isEditingOutput ? 'lime' : 'outline'}
                        size="sm"
                        onClick={() => setIsEditingOutput((v) => !v)}
                        icon={<Edit3 className="w-3.5 h-3.5" />}
                      >
                        {isEditingOutput ? 'Selesai Edit' : 'Edit Strategi'}
                      </Button>
                      <Button
                        variant="navy"
                        size="sm"
                        onClick={handleSaveCurrentStrategy}
                        icon={<Save className="w-3.5 h-3.5" />}
                      >
                        Simpan Strategi
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDuplicateStrategy}
                        icon={<CopyPlus className="w-3.5 h-3.5" />}
                      >
                        Duplikat
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => exportStrategyToPDF(generatedStrategy)}
                        icon={<Download className="w-3.5 h-3.5" />}
                      >
                        Unduh PDF
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyStrategyText}
                        icon={<ClipboardCopy className="w-3.5 h-3.5" />}
                      >
                        Salin Strategi
                      </Button>
                    </div>
                  </div>

                  {/* Primary Conversion Action */}
                  <div className="p-4 rounded-2xl bg-[#FDF7E6] border border-[#141544]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#141544]">
                        Siap mengeksekusi rencana ini?
                      </p>
                      <p className="text-xs text-[#141544]/70">
                        Buat campaign baru lengkap dengan daftar tugas checklist di Campaign Management.
                      </p>
                    </div>
                    <Button
                      variant="lime"
                      size="sm"
                      onClick={handleCreateCampaignFromStrategy}
                      icon={<FolderPlus className="w-4 h-4" />}
                    >
                      Buat Campaign dari Strategi
                    </Button>
                  </div>

                  {/* 12 Structured Sections */}
                  <div className="space-y-5">
                    {[
                      {
                        key: 'overview' as const,
                        label: '1. Ringkasan Campaign',
                      },
                      {
                        key: 'objectives' as const,
                        label: '2. Tujuan Campaign',
                      },
                      {
                        key: 'audiencePersona' as const,
                        label: '3. Persona Target Audiens',
                      },
                      {
                        key: 'mainCommunicationMessage' as const,
                        label: '4. Pesan Komunikasi Utama',
                      },
                      {
                        key: 'campaignPositioning' as const,
                        label: '5. Positioning Campaign',
                      },
                    ].map((sec) => (
                      <div
                        key={sec.key}
                        className="p-4 rounded-2xl border border-[#141544]/10 bg-white"
                      >
                        <h3 className="text-sm font-bold text-[#141544] mb-2">
                          {sec.label}
                        </h3>
                        {isEditingOutput ? (
                          <textarea
                            rows={3}
                            value={generatedStrategy.sections[sec.key]}
                            onChange={(e) =>
                              setGeneratedStrategy({
                                ...generatedStrategy,
                                sections: {
                                  ...generatedStrategy.sections,
                                  [sec.key]: e.target.value,
                                },
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl border border-[#141544]/15 text-sm leading-relaxed"
                          />
                        ) : (
                          <p className="text-sm text-[#141544]/80 leading-relaxed">
                            {generatedStrategy.sections[sec.key]}
                          </p>
                        )}
                      </div>
                    ))}

                    {/* 6. Content Pillars */}
                    <div className="p-4 rounded-2xl border border-[#141544]/10">
                      <h3 className="text-sm font-bold text-[#141544] mb-2.5">
                        6. Content Pillars
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {generatedStrategy.sections.contentPillars.map((pillar, i) =>
                          isEditingOutput ? (
                            <input
                              key={i}
                              type="text"
                              value={pillar}
                              onChange={(e) => {
                                const next = [...generatedStrategy.sections.contentPillars];
                                next[i] = e.target.value;
                                setGeneratedStrategy({
                                  ...generatedStrategy,
                                  sections: {
                                    ...generatedStrategy.sections,
                                    contentPillars: next,
                                  },
                                });
                              }}
                              className="px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-medium"
                            />
                          ) : (
                            <div
                              key={i}
                              className="p-3 rounded-xl bg-[#FDF7E6]/65 text-xs font-semibold text-[#141544]"
                            >
                              {i + 1}. {pillar}
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* 7. Marketing Channel Strategy */}
                    <div className="p-4 rounded-2xl border border-[#141544]/10">
                      <h3 className="text-sm font-bold text-[#141544] mb-2.5">
                        7. Strategi Channel Pemasaran
                      </h3>
                      <div className="space-y-2.5">
                        {generatedStrategy.sections.channelStrategy.map((c) => (
                          <div
                            key={c.channel}
                            className="flex items-start gap-3 p-3 rounded-xl bg-[#FDF7E6]/45"
                          >
                            <span className="px-2 py-0.5 rounded-md bg-[#141544] text-[#E9F960] text-[11px] font-bold tabular-nums shrink-0">
                              P{c.priority}
                            </span>
                            <div>
                              <p className="text-xs font-bold text-[#141544]">{c.channel}</p>
                              <p className="text-xs text-[#141544]/75 mt-0.5">{c.role}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 8. Content Formats & 10. Suggested KPIs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl border border-[#141544]/10">
                        <h3 className="text-sm font-bold text-[#141544] mb-2.5">
                          8. Rekomendasi Format Konten
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#141544]/80">
                          {generatedStrategy.sections.contentFormats.map((f, idx) => (
                            <li key={idx}>• {f}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-4 rounded-2xl border border-[#141544]/10">
                        <h3 className="text-sm font-bold text-[#141544] mb-2.5">
                          10. Saran KPI
                        </h3>
                        <div className="space-y-2">
                          {generatedStrategy.sections.suggestedKpis.map((k, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between text-xs"
                            >
                              <span className="text-[#141544]/70">{k.metric}</span>
                              <span className="font-bold text-[#141544] tabular-nums">
                                {k.target}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 9. Timeline */}
                    <div className="p-4 rounded-2xl border border-[#141544]/10">
                      <h3 className="text-sm font-bold text-[#141544] mb-2.5">
                        9. Timeline Campaign
                      </h3>
                      <div className="space-y-2.5">
                        {generatedStrategy.sections.timeline.map((t, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-[#FDF7E6]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                          >
                            <div>
                              <p className="text-xs font-bold text-[#141544]">{t.phase}</p>
                              <p className="text-xs text-[#141544]/75 mt-0.5">{t.focus}</p>
                            </div>
                            <span className="text-xs font-semibold text-[#141544] whitespace-nowrap shrink-0">
                              {t.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 11. Budget Allocation */}
                    <div className="p-4 rounded-2xl border border-[#141544]/10">
                      <h3 className="text-sm font-bold text-[#141544] mb-2.5">
                        11. Alokasi Budget ({formatIDR(generatedStrategy.input.budget)})
                      </h3>
                      <div className="space-y-2.5">
                        {generatedStrategy.sections.budgetAllocation.map((b, idx) => (
                          <div key={idx}>
                            <div className="flex items-center justify-between text-xs mb-1 tabular-nums">
                              <span className="font-medium text-[#141544]">{b.category}</span>
                              <span className="font-bold text-[#141544]">
                                {b.percentage}% · {formatIDR(b.amount)}
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#FDF7E6] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#141544]"
                                style={{ width: `${b.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 12. Campaign Checklist */}
                    <div className="p-4 rounded-2xl border border-[#141544]/10">
                      <h3 className="text-sm font-bold text-[#141544] mb-2.5">
                        12. Checklist Campaign
                      </h3>
                      <div className="space-y-2">
                        {generatedStrategy.sections.checklist.map((chk) => (
                          <label
                            key={chk.id}
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FDF7E6]/60 cursor-pointer text-xs text-[#141544]"
                          >
                            <input
                              type="checkbox"
                              checked={chk.done}
                              onChange={() =>
                                setGeneratedStrategy({
                                  ...generatedStrategy,
                                  sections: {
                                    ...generatedStrategy.sections,
                                    checklist: generatedStrategy.sections.checklist.map((c) =>
                                      c.id === chk.id ? { ...c, done: !c.done } : c
                                    ),
                                  },
                                })
                              }
                              className="w-4 h-4 accent-[#141544] rounded"
                            />
                            <span className={chk.done ? 'line-through text-[#141544]/55' : ''}>
                              {chk.item}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Wizard Navigation Footer */}
          <div className="mt-8 pt-5 border-t border-[#141544]/10 flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={step === 1}
              onClick={handlePrev}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              Sebelumnya
            </Button>

            {step < 6 ? (
              <Button
                type="button"
                variant={step === 5 ? 'lime' : 'navy'}
                onClick={handleNext}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                {step === 5 ? 'Susun Strategi Sekarang' : 'Lanjut'}
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={() => handleCompileStrategy(generatedStrategy?.id)}
              >
                Perbarui dari Input Wizard
              </Button>
            )}
          </div>
        </div>

        {/* Contextual Panel & Saved Strategies Panel */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Contextual Information Panel */}
          <div className="rounded-3xl bg-[#141544] text-white p-5 sm:p-6">
            <p className="text-xs font-semibold text-[#E9F960]">
              Ringkasan Kontekstual Brief
            </p>
            <h3 className="mt-1 text-lg font-bold">
              {input.campaignName || 'Campaign Baru'}
            </h3>
            <p className="text-xs text-white/75 mt-0.5">
              {input.brandName || 'Nama brand belum diisi'} · {input.objective}
            </p>

            <div className="mt-4 pt-4 border-t border-white/15 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-white/65">Durasi</span>
                <span className="font-semibold">{input.duration || '-'}</span>
              </div>
              <div className="flex justify-between gap-2 tabular-nums">
                <span className="text-white/65">Anggaran</span>
                <span className="font-semibold">{formatIDR(input.budget || 0)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-white/65">Tone</span>
                <span className="font-semibold">{input.toneOfVoice}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-white/65">Channel</span>
                <span className="font-semibold text-right">
                  {input.channels.length > 0 ? input.channels.slice(0, 3).join(', ') : '-'}
                </span>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-white/10 text-xs text-white/85 leading-relaxed">
              Template aktif: <strong>{selectedTemplate.name}</strong>. Seluruh rekomendasi dihasilkan secara deterministik dari aturan template lokal.
            </div>
          </div>

          {/* Saved Strategies Panel */}
          <div className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-[#141544]">
                  Strategi Tersimpan
                </h3>
                <p className="text-xs text-[#141544]/60 tabular-nums">
                  {strategies.length} dokumen tersimpan
                </p>
              </div>
              <BookmarkCheck className="w-4 h-4 text-[#141544]/60" />
            </div>

            {strategies.length === 0 ? (
              <p className="text-xs text-[#141544]/60">
                Belum ada strategi tersimpan. Susun brief dan klik Simpan Strategi.
              </p>
            ) : (
              <div className="space-y-2.5">
                {strategies.map((st) => {
                  const active = generatedStrategy?.id === st.id && step === 6;
                  return (
                    <div
                      key={st.id}
                      className={`p-3.5 rounded-2xl border transition-colors ${
                        active
                          ? 'bg-[#FDF7E6] border-[#141544]/30'
                          : 'bg-white border-[#141544]/10 hover:bg-[#FDF7E6]/45'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleLoadSavedStrategy(st)}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <p className="text-xs font-bold text-[#141544] truncate">
                            {st.title}
                          </p>
                          <p className="text-[11px] text-[#141544]/60 mt-0.5">
                            {st.input.objective} · {formatDateID(st.updatedAt)}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteStrategy(st.id);
                            showToast({ type: 'info', title: 'Strategi dihapus' });
                          }}
                          aria-label="Hapus strategi"
                          className="p-1.5 rounded-lg text-[#141544]/45 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>
    </DashboardLayout>
  );
}
