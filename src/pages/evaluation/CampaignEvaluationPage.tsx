import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Download,
  Edit3,
  FileSpreadsheet,
  GitCompare,
  Save,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import {
  buildRuleBasedEvaluation,
  calculatePerformanceMetrics,
} from '../../data/mockEvaluations';
import { EvaluationRecord, PerformanceInput } from '../../types';
import {
  formatCompactNumber,
  formatDateID,
  formatIDR,
  formatNumber,
  formatPercent,
  generateId,
} from '../../utils/formatters';
import { exportEvaluationToPDF } from '../../utils/pdfExport';

const defaultInput: PerformanceInput = {
  impressions: 250000,
  reach: 120000,
  likes: 3800,
  comments: 310,
  shares: 490,
  saves: 820,
  clicks: 4500,
  leads: 320,
  conversions: 145,
  revenue: 82000000,
  adSpend: 24000000,
  periodLabel: '1–30 November 2026',
};

export function CampaignEvaluationPage() {
  const { campaigns, evaluations, saveEvaluation, showToast } = useApp();

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    () => campaigns[0]?.id || ''
  );
  const [dateFilter, setDateFilter] = useState<'7d' | '30d' | 'all'>('30d');
  const [isEditingMetrics, setIsEditingMetrics] = useState<boolean>(true);
  const [compareOpen, setCompareOpen] = useState(false);

  const selectedCampaign = useMemo(
    () => campaigns.find((c) => c.id === selectedCampaignId) || campaigns[0],
    [campaigns, selectedCampaignId]
  );

  const existingEval = useMemo(
    () => evaluations.find((e) => e.campaignId === selectedCampaign?.id),
    [evaluations, selectedCampaign]
  );

  const [formInput, setFormInput] = useState<PerformanceInput>(
    () => existingEval?.input || defaultInput
  );

  const handleSelectCampaign = (id: string) => {
    setSelectedCampaignId(id);
    const found = evaluations.find((e) => e.campaignId === id);
    if (found) {
      setFormInput(found.input);
      setDateFilter(found.dateRange);
    } else {
      const cmp = campaigns.find((c) => c.id === id);
      setFormInput({
        ...defaultInput,
        adSpend: cmp ? Math.round(cmp.budget * 0.8) : defaultInput.adSpend,
        periodLabel: cmp
          ? `${formatDateID(cmp.startDate)} – ${formatDateID(cmp.endDate)}`
          : defaultInput.periodLabel,
      });
    }
  };

  const metrics = useMemo(() => calculatePerformanceMetrics(formInput), [formInput]);
  const summary = useMemo(
    () => buildRuleBasedEvaluation(selectedCampaign, formInput, metrics),
    [selectedCampaign, formInput, metrics]
  );

  const currentRecord: EvaluationRecord | null = selectedCampaign
    ? {
        id: existingEval?.id || generateId('eval'),
        campaignId: selectedCampaign.id,
        campaignName: selectedCampaign.name,
        evaluatedAt: new Date().toISOString(),
        dateRange: dateFilter,
        input: formInput,
        metrics,
        summary,
        isSample: false,
      }
    : null;

  const updateNum = (field: keyof PerformanceInput, val: string) => {
    const num = Math.max(0, Number(val) || 0);
    setFormInput((prev) => ({ ...prev, [field]: num }));
  };

  const handleSaveEvaluation = () => {
    if (!currentRecord) return;
    saveEvaluation(currentRecord);
    setIsEditingMetrics(false);
    showToast({
      type: 'success',
      title: 'Evaluasi campaign disimpan',
      description: `Metrik & ringkasan "${currentRecord.campaignName}" tersimpan lokal.`,
    });
  };

  const handleExportCSV = () => {
    if (!currentRecord) return;
    const rows = [
      ['Campaign', currentRecord.campaignName],
      ['Periode', currentRecord.input.periodLabel],
      ['Impressions', String(currentRecord.input.impressions)],
      ['Reach', String(currentRecord.input.reach)],
      ['Likes', String(currentRecord.input.likes)],
      ['Comments', String(currentRecord.input.comments)],
      ['Shares', String(currentRecord.input.shares)],
      ['Saves', String(currentRecord.input.saves)],
      ['Clicks', String(currentRecord.input.clicks)],
      ['Leads', String(currentRecord.input.leads)],
      ['Conversions', String(currentRecord.input.conversions)],
      ['Advertising Spend', String(currentRecord.input.adSpend)],
      ['Revenue', String(currentRecord.input.revenue)],
      ['Engagement Rate (%)', currentRecord.metrics.engagementRate?.toFixed(2) ?? 'N/A'],
      ['CTR (%)', currentRecord.metrics.ctr?.toFixed(2) ?? 'N/A'],
      ['CPC (IDR)', currentRecord.metrics.cpc?.toFixed(0) ?? 'N/A'],
      ['CPM (IDR)', currentRecord.metrics.cpm?.toFixed(0) ?? 'N/A'],
      ['Conversion Rate (%)', currentRecord.metrics.conversionRate?.toFixed(2) ?? 'N/A'],
      ['ROAS (x)', currentRecord.metrics.roas?.toFixed(2) ?? 'N/A'],
      ['ROI (%)', currentRecord.metrics.roi?.toFixed(1) ?? 'N/A'],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SEGMA_Evaluasi_${currentRecord.campaignName.replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast({ type: 'success', title: 'File CSV evaluasi diunduh' });
  };

  const engagementChartData = [
    { name: 'Likes', jumlah: formInput.likes },
    { name: 'Comments', jumlah: formInput.comments },
    { name: 'Shares', jumlah: formInput.shares },
    { name: 'Saves', jumlah: formInput.saves },
  ];

  const funnelChartData = [
    { tahap: 'Reach', nilai: formInput.reach },
    { tahap: 'Clicks', nilai: formInput.clicks },
    { tahap: 'Leads', nilai: formInput.leads },
    { tahap: 'Conversions', nilai: formInput.conversions },
  ];

  const timelineData = useMemo(() => {
    const mult = dateFilter === '7d' ? 0.35 : dateFilter === '30d' ? 1 : 1.15;
    return [
      {
        periode: dateFilter === '7d' ? 'Hari 1–2' : 'Minggu 1',
        Reach: Math.round(formInput.reach * 0.2 * mult),
        Clicks: Math.round(formInput.clicks * 0.18 * mult),
      },
      {
        periode: dateFilter === '7d' ? 'Hari 3–4' : 'Minggu 2',
        Reach: Math.round(formInput.reach * 0.28 * mult),
        Clicks: Math.round(formInput.clicks * 0.26 * mult),
      },
      {
        periode: dateFilter === '7d' ? 'Hari 5–6' : 'Minggu 3',
        Reach: Math.round(formInput.reach * 0.32 * mult),
        Clicks: Math.round(formInput.clicks * 0.34 * mult),
      },
      {
        periode: dateFilter === '7d' ? 'Hari 7' : 'Minggu 4',
        Reach: Math.round(formInput.reach * 0.2 * mult),
        Clicks: Math.round(formInput.clicks * 0.22 * mult),
      },
    ];
  }, [formInput.reach, formInput.clicks, dateFilter]);

  const plannedBudget = selectedCampaign?.budget || formInput.adSpend || 1;
  const budgetUsagePct = Math.min(
    150,
    Math.round((formInput.adSpend / plannedBudget) * 100)
  );

  return (
    <DashboardLayout
      title="Campaign Performance Evaluation"
      breadcrumb="Evaluasi Performa"
      action={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCompareOpen(true)}
            icon={<GitCompare className="w-4 h-4" />}
            className="hidden sm:inline-flex"
          >
            Bandingkan Campaign
          </Button>
          {currentRecord && (
            <Button
              variant="lime"
              size="sm"
              onClick={handleSaveEvaluation}
              icon={<Save className="w-4 h-4" />}
            >
              Simpan Evaluasi
            </Button>
          )}
        </div>
      }
    >
      {/* Header Intro + Campaign Selector */}
      <div className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6 mb-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#141544]">
              Campaign Performance Evaluation
            </h2>
            <p className="mt-1 text-sm text-[#141544]/70">
              Evaluasi hasil campaign menggunakan data yang terukur untuk memahami efektivitas strategi dan menentukan langkah selanjutnya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant={isEditingMetrics ? 'navy' : 'outline'}
              size="sm"
              onClick={() => setIsEditingMetrics((v) => !v)}
              icon={<Edit3 className="w-3.5 h-3.5" />}
            >
              {isEditingMetrics ? 'Tutup Form Metrik' : 'Edit Metrik'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              icon={<FileSpreadsheet className="w-3.5 h-3.5" />}
            >
              Ekspor CSV
            </Button>
            {currentRecord && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportEvaluationToPDF(currentRecord)}
                icon={<Download className="w-3.5 h-3.5" />}
              >
                Unduh PDF
              </Button>
            )}
          </div>
        </div>

        {campaigns.length === 0 ? (
          <EmptyState
            icon={<BarChart3 className="w-6 h-6" />}
            title="Belum ada campaign untuk dievaluasi"
            description="Buat campaign terlebih dahulu di Campaign Management agar dapat mengevaluasi hasilnya di sini."
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pt-4 border-t border-[#141544]/10">
            <div className="lg:col-span-5">
              <label className="block text-xs font-bold text-[#141544] mb-1.5">
                Pilih Campaign
              </label>
              <select
                value={selectedCampaign?.id || ''}
                onChange={(e) => handleSelectCampaign(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm font-semibold bg-white"
              >
                {campaigns.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.brand})
                  </option>
                ))}
              </select>
            </div>

            {selectedCampaign && (
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                  <p className="text-[#141544]/60">Tujuan</p>
                  <p className="mt-1 font-bold text-[#141544] truncate">
                    {selectedCampaign.objective}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                  <p className="text-[#141544]/60">Periode</p>
                  <p className="mt-1 font-bold text-[#141544] tabular-nums truncate">
                    {formatDateID(selectedCampaign.startDate)}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                  <p className="text-[#141544]/60">Budget Rencana</p>
                  <p className="mt-1 font-bold text-[#141544] tabular-nums truncate">
                    {formatIDR(selectedCampaign.budget)}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                  <p className="text-[#141544]/60">Channel</p>
                  <p className="mt-1 font-bold text-[#141544] truncate">
                    {selectedCampaign.channels.slice(0, 2).join(', ')}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {selectedCampaign && (
        <>
          {/* B. Performance Manual Input */}
          {isEditingMetrics && (
            <section className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#141544]">
                    Input Hasil Performa Manual
                  </h3>
                  <p className="text-xs text-[#141544]/65">
                    Masukkan data pencapaian aktual. Seluruh rasio dihitung otomatis secara deterministik.
                  </p>
                </div>
                <div className="w-full sm:w-56">
                  <input
                    type="text"
                    value={formInput.periodLabel}
                    onChange={(e) =>
                      setFormInput((p) => ({ ...p, periodLabel: e.target.value }))
                    }
                    placeholder="Label periode laporan"
                    className="w-full px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { key: 'impressions', label: 'Impressions' },
                  { key: 'reach', label: 'Reach' },
                  { key: 'likes', label: 'Likes' },
                  { key: 'comments', label: 'Comments' },
                  { key: 'shares', label: 'Shares' },
                  { key: 'saves', label: 'Saves' },
                  { key: 'clicks', label: 'Clicks' },
                  { key: 'leads', label: 'Leads' },
                  { key: 'conversions', label: 'Conversions' },
                  { key: 'adSpend', label: 'Ad Spend (IDR)' },
                  { key: 'revenue', label: 'Revenue (IDR)' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-[11px] font-semibold text-[#141544]/75 mb-1">
                      {f.label}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={formInput[f.key as keyof PerformanceInput]}
                      onChange={(e) =>
                        updateNum(f.key as keyof PerformanceInput, e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-semibold tabular-nums focus:outline-none focus:border-[#141544]"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* C. Calculated KPI Summary Cards */}
          <section className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
            {[
              {
                label: 'Engagement Rate',
                val:
                  metrics.engagementRate !== null
                    ? formatPercent(metrics.engagementRate)
                    : 'N/A',
                note:
                  metrics.engagementRateNote ||
                  `${formatNumber(metrics.totalInteractions)} interaksi`,
              },
              {
                label: 'CTR',
                val: metrics.ctr !== null ? formatPercent(metrics.ctr) : 'N/A',
                note:
                  metrics.ctrNote || `${formatNumber(formInput.clicks)} klik`,
              },
              {
                label: 'CPC',
                val: metrics.cpc !== null ? formatIDR(metrics.cpc) : 'N/A',
                note: metrics.cpcNote || 'Biaya per klik',
              },
              {
                label: 'CPM',
                val: metrics.cpm !== null ? formatIDR(metrics.cpm) : 'N/A',
                note: metrics.cpmNote || 'Biaya per 1.000 tayang',
              },
              {
                label: 'Conversion Rate',
                val:
                  metrics.conversionRate !== null
                    ? formatPercent(metrics.conversionRate)
                    : 'N/A',
                note:
                  metrics.conversionRateNote ||
                  `${formatNumber(formInput.conversions)} konversi`,
              },
              {
                label: 'ROAS',
                val:
                  metrics.roas !== null ? `${metrics.roas.toFixed(2)}x` : 'N/A',
                note: metrics.roasNote || 'Pendapatan / Ad Spend',
              },
              {
                label: 'ROI',
                val:
                  metrics.roi !== null ? formatPercent(metrics.roi, 1) : 'N/A',
                note: metrics.roiNote || 'Laba bersih iklan',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white border border-[#141544]/10 p-4"
              >
                <p className="text-[11px] font-semibold text-[#141544]/60">
                  {item.label}
                </p>
                <p className="mt-1.5 text-lg font-extrabold text-[#141544] tabular-nums">
                  {item.val}
                </p>
                <p className="mt-1 text-[11px] text-[#141544]/55 leading-snug">
                  {item.note}
                </p>
              </div>
            ))}
          </section>

          {/* D. Analytics Dashboard Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            {/* Engagement Breakdown */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-[#141544]/10 p-5">
              <h3 className="text-sm font-bold text-[#141544]">
                Komposisi Engagement
              </h3>
              <p className="text-xs text-[#141544]/60 mb-4 tabular-nums">
                Total {formatNumber(metrics.totalInteractions)} interaksi
              </p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={engagementChartData}
                    margin={{ top: 5, right: 5, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,21,68,0.08)" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#141544' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#141544' }} />
                    <Tooltip />
                    <Bar dataKey="jumlah" fill="#141544" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Reach & Conversion Funnel */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-[#141544]/10 p-5">
              <h3 className="text-sm font-bold text-[#141544]">
                Alur Reach hingga Conversion
              </h3>
              <p className="text-xs text-[#141544]/60 mb-4 tabular-nums">
                Reach {formatCompactNumber(formInput.reach)} → {formatNumber(formInput.conversions)} konversi
              </p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={funnelChartData}
                    margin={{ top: 5, right: 5, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,21,68,0.08)" />
                    <XAxis dataKey="tahap" tick={{ fontSize: 11, fill: '#141544' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#141544' }} />
                    <Tooltip />
                    <Bar dataKey="nilai" fill="#E9F960" stroke="#141544" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Performance Timeline + Budget Utilization */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-[#141544]/10 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-sm font-bold text-[#141544]">
                    Tren Performa
                  </h3>
                  <div className="flex gap-1 p-0.5 rounded-lg bg-[#FDF7E6]">
                    {(['7d', '30d', 'all'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setDateFilter(r)}
                        className={`px-2 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                          dateFilter === r
                            ? 'bg-[#141544] text-white'
                            : 'text-[#141544]/70'
                        }`}
                      >
                        {r === '7d' ? '7H' : r === '30d' ? '30H' : 'Semua'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-36">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={timelineData}
                      margin={{ top: 5, right: 5, left: -18, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,21,68,0.08)" />
                      <XAxis dataKey="periode" tick={{ fontSize: 10, fill: '#141544' }} />
                      <YAxis tick={{ fontSize: 10, fill: '#141544' }} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="Reach"
                        stroke="#141544"
                        fill="#E9F960"
                        fillOpacity={0.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Budget Utilization */}
              <div className="pt-3 mt-3 border-t border-[#141544]/10">
                <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                  <span className="font-semibold text-[#141544]">
                    Penyerapan Anggaran
                  </span>
                  <span className="font-bold text-[#141544]">{budgetUsagePct}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#FDF7E6] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#141544]"
                    style={{ width: `${Math.min(100, budgetUsagePct)}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-[#141544]/60 tabular-nums">
                  Terpakai {formatIDR(formInput.adSpend)} dari {formatIDR(plannedBudget)}
                </p>
              </div>
            </div>
          </div>

          {/* E. Rule-Based Structured Evaluation Summary */}
          <section className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#141544]/10">
              <div>
                <h3 className="text-lg font-bold text-[#141544]">
                  Ringkasan Evaluasi Terstruktur
                </h3>
                <p className="text-xs text-[#141544]/65">
                  Dihitung menggunakan aturan tolok ukur lokal (ER &ge; 3,5%, CTR &ge; 1,5%, Conv. Rate &ge; 2,5%, ROAS &ge; 3,0x).
                </p>
              </div>
              <TrendingUp className="w-5 h-5 text-[#141544]/60 shrink-0" />
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#141544] text-white md:col-span-2">
                <p className="font-bold text-[#E9F960]">
                  1. Pencapaian Tujuan Campaign
                </p>
                <p className="mt-1.5 text-sm text-white/90 leading-relaxed">
                  {summary.objectiveAchievement}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                <p className="font-bold text-[#141544]">2. Performa Engagement</p>
                <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                  {summary.engagementPerformance}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                <p className="font-bold text-[#141544]">3. Performa Reach</p>
                <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                  {summary.reachPerformance}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#141544]/10">
                <p className="font-bold text-[#141544]">4. Performa Conversion</p>
                <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                  {summary.conversionPerformance}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#141544]/10">
                <p className="font-bold text-[#141544]">5. Efisiensi Budget</p>
                <p className="mt-1.5 text-[#141544]/80 leading-relaxed">
                  {summary.budgetEfficiency}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl border border-[#141544]/10">
                <p className="font-bold text-[#141544] mb-2">6. Temuan Utama</p>
                <ul className="space-y-1.5 text-[#141544]/80">
                  {summary.keyFindings.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#141544] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl border border-[#141544]/10">
                <p className="font-bold text-[#141544] mb-2">7. Peluang Perbaikan</p>
                <ul className="space-y-1.5 text-[#141544]/80">
                  {summary.improvementOpportunities.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-[#FDF7E6] border border-[#141544]/10">
                <p className="font-bold text-[#141544] mb-2">
                  8. Rekomendasi Campaign Berikutnya
                </p>
                <ul className="space-y-1.5 text-[#141544]/85">
                  {summary.recommendations.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Compare Campaign Performance Modal */}
      <Modal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Perbandingan Performa Campaign"
        subtitle="Bandingkan hasil evaluasi yang sudah tersimpan di workspace."
        size="xl"
      >
        {evaluations.length === 0 ? (
          <p className="text-sm text-[#141544]/70">
            Belum ada data evaluasi tersimpan. Simpan minimal satu evaluasi untuk membandingkan.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[580px]">
              <thead>
                <tr className="bg-[#141544] text-white">
                  <th className="py-3 px-3">Campaign</th>
                  <th className="py-3 px-3 text-right">Reach</th>
                  <th className="py-3 px-3 text-right">ER</th>
                  <th className="py-3 px-3 text-right">CTR</th>
                  <th className="py-3 px-3 text-right">Conv. Rate</th>
                  <th className="py-3 px-3 text-right">ROAS</th>
                  <th className="py-3 px-3 text-right">ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141544]/10 tabular-nums">
                {evaluations.map((ev) => (
                  <tr key={ev.id}>
                    <td className="py-3 px-3 font-bold text-[#141544]">
                      {ev.campaignName}
                      <span className="block text-[10px] font-normal text-[#141544]/60">
                        {ev.input.periodLabel}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      {formatCompactNumber(ev.input.reach)}
                    </td>
                    <td className="py-3 px-3 text-right font-semibold">
                      {formatPercent(ev.metrics.engagementRate)}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {formatPercent(ev.metrics.ctr)}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {formatPercent(ev.metrics.conversionRate)}
                    </td>
                    <td className="py-3 px-3 text-right font-bold">
                      {ev.metrics.roas !== null ? `${ev.metrics.roas.toFixed(2)}x` : 'N/A'}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {formatPercent(ev.metrics.roi, 1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
