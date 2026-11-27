import {
  CalculatedMetrics,
  Campaign,
  EvaluationRecord,
  PerformanceInput,
  RuleBasedEvaluationSummary,
} from '../types';
import { formatIDR, formatPercent } from '../utils/formatters';

/**
 * Deterministic formula calculations with safe zero-denominator handling.
 */
export function calculatePerformanceMetrics(input: PerformanceInput): CalculatedMetrics {
  const totalInteractions =
    Math.max(0, input.likes) +
    Math.max(0, input.comments) +
    Math.max(0, input.shares) +
    Math.max(0, input.saves);

  const engagementRate =
    input.reach > 0 ? (totalInteractions / input.reach) * 100 : null;
  const engagementRateNote =
    input.reach <= 0 ? 'Belum tersedia (Reach = 0)' : undefined;

  const ctr =
    input.impressions > 0 ? (input.clicks / input.impressions) * 100 : null;
  const ctrNote =
    input.impressions <= 0 ? 'Belum tersedia (Impressions = 0)' : undefined;

  const cpc = input.clicks > 0 ? input.adSpend / input.clicks : null;
  const cpcNote = input.clicks <= 0 ? 'Belum tersedia (Clicks = 0)' : undefined;

  const cpm =
    input.impressions > 0 ? (input.adSpend / input.impressions) * 1000 : null;
  const cpmNote =
    input.impressions <= 0 ? 'Belum tersedia (Impressions = 0)' : undefined;

  const conversionRate =
    input.clicks > 0 ? (input.conversions / input.clicks) * 100 : null;
  const conversionRateNote =
    input.clicks <= 0 ? 'Belum tersedia (Clicks = 0)' : undefined;

  const roas = input.adSpend > 0 ? input.revenue / input.adSpend : null;
  const roasNote =
    input.adSpend <= 0 ? 'Belum tersedia (Ad Spend = 0)' : undefined;

  const roi =
    input.adSpend > 0
      ? ((input.revenue - input.adSpend) / input.adSpend) * 100
      : null;
  const roiNote =
    input.adSpend <= 0 ? 'Belum tersedia (Ad Spend = 0)' : undefined;

  return {
    totalInteractions,
    engagementRate,
    engagementRateNote,
    ctr,
    ctrNote,
    cpc,
    cpcNote,
    cpm,
    cpmNote,
    conversionRate,
    conversionRateNote,
    roas,
    roasNote,
    roi,
    roiNote,
  };
}

/**
 * Transparent local rule-based evaluation summary.
 * Benchmark rules used:
 * - Engagement Rate: >= 3.5% (Baik), 1.5%–3.49% (Cukup), < 1.5% (Perlu Peningkatan)
 * - CTR: >= 1.5% (Baik), 0.8%–1.49% (Cukup), < 0.8% (Perlu Peningkatan)
 * - Conversion Rate: >= 2.5% (Baik), 1.0%–2.49% (Cukup), < 1.0% (Perlu Peningkatan)
 * - ROAS: >= 3.0x (Menguntungkan), 1.5x–2.99x (Moderat), < 1.5x (Belum Efisien)
 * - Budget Utilization: Ad Spend / Planned Budget
 */
export function buildRuleBasedEvaluation(
  campaign: Campaign | undefined,
  input: PerformanceInput,
  metrics: CalculatedMetrics
): RuleBasedEvaluationSummary {
  const budget = campaign?.budget || input.adSpend || 1;
  const budgetUtilization = (input.adSpend / budget) * 100;

  const findings: string[] = [];
  const opportunities: string[] = [];
  const recommendations: string[] = [];

  // Objective achievement rule
  let objectiveAchievement =
    'Data performa dicatat dan dibandingkan terhadap tolok ukur internal SEGMA.AI.';
  if (campaign) {
    if (campaign.objective === 'Brand Awareness' || campaign.objective === 'Engagement') {
      if ((metrics.engagementRate ?? 0) >= 3.5 && input.reach >= 50000) {
        objectiveAchievement = `Tujuan ${campaign.objective} tercapai dengan baik: Reach ${input.reach.toLocaleString('id-ID')} dan Engagement Rate ${formatPercent(metrics.engagementRate)} melampaui ambang batas standar (3,5%).`;
      } else {
        objectiveAchievement = `Tujuan ${campaign.objective} berjalan moderat dengan Reach ${input.reach.toLocaleString('id-ID')} dan Engagement Rate ${formatPercent(metrics.engagementRate)}.`;
      }
    } else if (campaign.objective === 'Lead Generation') {
      objectiveAchievement = `Tujuan Lead Generation menghasilkan ${input.leads.toLocaleString('id-ID')} prospek dengan CTR ${formatPercent(metrics.ctr)}.`;
    } else {
      if ((metrics.roas ?? 0) >= 3.0) {
        objectiveAchievement = `Tujuan ${campaign.objective} tercapai optimal dengan ROAS ${metrics.roas?.toFixed(2)}x dan ${input.conversions.toLocaleString('id-ID')} konversi.`;
      } else {
        objectiveAchievement = `Tujuan ${campaign.objective} mencatat ${input.conversions.toLocaleString('id-ID')} konversi dengan ROAS ${metrics.roas !== null ? `${metrics.roas.toFixed(2)}x` : 'tidak tersedia'}.`;
      }
    }
  }

  // Engagement rule
  let engagementPerformance = 'Engagement Rate tidak dapat dihitung karena Reach bernilai 0.';
  if (metrics.engagementRate !== null) {
    if (metrics.engagementRate >= 3.5) {
      engagementPerformance = `Performa engagement tergolong kuat (${formatPercent(metrics.engagementRate)} >= 3,5%). Total interaksi mencapai ${metrics.totalInteractions.toLocaleString('id-ID')}.`;
      findings.push(`Engagement Rate ${formatPercent(metrics.engagementRate)} menunjukkan pesan visual dan topik konten sangat relevan.`);
    } else if (metrics.engagementRate >= 1.5) {
      engagementPerformance = `Performa engagement berada pada rentang standar (${formatPercent(metrics.engagementRate)}, target 1,5%–3,49%).`;
      opportunities.push('Tambahkan ajakan interaksi (pertanyaan atau CTA simpan konten) pada slide terakhir carousel atau akhir video.');
    } else {
      engagementPerformance = `Performa engagement masih di bawah ambang dasar (${formatPercent(metrics.engagementRate)} < 1,5%).`;
      opportunities.push('Uji ulang hook pembuka 3 detik pertama dan format visual agar lebih memicu komentar atau simpanan.');
      recommendations.push('Lakukan A/B test pada 2 variasi format konten sebelum meningkatkan anggaran promosi.');
    }
  }

  // Reach & CTR rule
  let reachPerformance = `Total jangkauan mencapai ${input.reach.toLocaleString('id-ID')} akun dari ${input.impressions.toLocaleString('id-ID')} tayangan.`;
  if (metrics.ctr !== null) {
    if (metrics.ctr >= 1.5) {
      reachPerformance += ` Rasio klik (CTR) sebesar ${formatPercent(metrics.ctr)} berada di atas rata-rata tolok ukur 1,5%.`;
      findings.push(`CTR ${formatPercent(metrics.ctr)} menandakan daya tarik iklan dan kejelasan CTA bekerja efektif.`);
    } else if (metrics.ctr >= 0.8) {
      reachPerformance += ` CTR berada di level cukup (${formatPercent(metrics.ctr)}).`;
      opportunities.push('Perjelas proposisi nilai pada headline iklan untuk mendorong CTR di atas 1,5%.');
    } else {
      reachPerformance += ` CTR tergolong rendah (${formatPercent(metrics.ctr)} < 0,8%).`;
      recommendations.push('Perbaiki kesesuaian antara penargetan audiens dan visual utama agar klik meningkat.');
    }
  }

  // Conversion rule
  let conversionPerformance = 'Conversion Rate belum dapat dihitung karena jumlah klik bernilai 0.';
  if (metrics.conversionRate !== null) {
    if (metrics.conversionRate >= 2.5) {
      conversionPerformance = `Conversion Rate sangat baik sebesar ${formatPercent(metrics.conversionRate)} (${input.conversions.toLocaleString('id-ID')} konversi dari ${input.clicks.toLocaleString('id-ID')} klik).`;
      findings.push(`Halaman tujuan dan penawaran berhasil mengonversi ${formatPercent(metrics.conversionRate)} pengunjung.`);
    } else if (metrics.conversionRate >= 1.0) {
      conversionPerformance = `Conversion Rate moderat di angka ${formatPercent(metrics.conversionRate)}.`;
      opportunities.push('Sederhanakan langkah checkout atau formulir pendaftaran di landing page untuk mengurangi drop-off.');
    } else {
      conversionPerformance = `Conversion Rate masih rendah (${formatPercent(metrics.conversionRate)} < 1,0%).`;
      recommendations.push('Audit kecepatan muat landing page, kejelasan harga, serta bukti ulasan pelanggan di bagian atas halaman.');
    }
  }

  // Budget Efficiency rule
  let budgetEfficiency = `Penyerapan anggaran tercatat ${budgetUtilization.toFixed(1)}% (${formatIDR(input.adSpend)} dari alokasi ${formatIDR(budget)}).`;
  if (metrics.roas !== null) {
    if (metrics.roas >= 3.0) {
      budgetEfficiency += ` Efisiensi iklan sehat dengan ROAS ${metrics.roas.toFixed(2)}x dan ROI ${formatPercent(metrics.roi, 1)}.`;
      findings.push(`ROAS ${metrics.roas.toFixed(2)}x menunjukkan pengembalian belanja iklan yang positif.`);
      recommendations.push('Pertahankan struktur alokasi budget saat ini dan skalakan secara bertahap (+15–20%) pada channel dengan CPC terendah.');
    } else if (metrics.roas >= 1.5) {
      budgetEfficiency += ` Efisiensi moderat dengan ROAS ${metrics.roas.toFixed(2)}x.`;
      opportunities.push('Realokasikan sebagian belanja dari segmen dengan CPM tinggi ke audiens retargeting.');
    } else {
      budgetEfficiency += ` Efisiensi belanja perlu evaluasi karena ROAS di bawah 1,5x (${metrics.roas.toFixed(2)}x).`;
      recommendations.push('Hentikan sementara set iklan dengan CPC di atas rata-rata dan fokus pada audiens hangat terlebih dahulu.');
    }
  }

  if (findings.length === 0) {
    findings.push(`Total ${input.impressions.toLocaleString('id-ID')} tayangan dan ${input.clicks.toLocaleString('id-ID')} klik telah terekam dalam periode ${input.periodLabel}.`);
  }
  if (opportunities.length === 0) {
    opportunities.push('Perluas variasi format konten organik untuk menjaga frekuensi interaksi tetap stabil di luar periode iklan.');
  }
  if (recommendations.length === 0) {
    recommendations.push('Dokumentasikan materi kreatif terbaik sebagai acuan template pada campaign berikutnya.');
  }

  return {
    objectiveAchievement,
    engagementPerformance,
    reachPerformance,
    conversionPerformance,
    budgetEfficiency,
    keyFindings: findings,
    improvementOpportunities: opportunities,
    recommendations,
  };
}

const eval1Input: PerformanceInput = {
  impressions: 420000,
  reach: 195000,
  likes: 6420,
  comments: 540,
  shares: 890,
  saves: 1420,
  clicks: 8400,
  leads: 1240,
  conversions: 310,
  revenue: 147000000,
  adSpend: 35000000,
  periodLabel: '1–31 Oktober 2026',
};

const eval1Metrics = calculatePerformanceMetrics(eval1Input);

const eval2Input: PerformanceInput = {
  impressions: 315000,
  reach: 148000,
  likes: 4950,
  comments: 410,
  shares: 680,
  saves: 1120,
  clicks: 5670,
  leads: 430,
  conversions: 162,
  revenue: 94500000,
  adSpend: 28000000,
  periodLabel: '1–25 November 2026',
};

const eval2Metrics = calculatePerformanceMetrics(eval2Input);

export const initialEvaluations: EvaluationRecord[] = [
  {
    id: 'eval_bina_okt',
    campaignId: 'cmp_bina_leads',
    campaignName: 'Webinar Kelas Keuangan UMKM Digital',
    evaluatedAt: '2026-11-03T10:00:00Z',
    dateRange: '30d',
    input: eval1Input,
    metrics: eval1Metrics,
    summary: buildRuleBasedEvaluation(undefined, eval1Input, eval1Metrics),
    isSample: true,
  },
  {
    id: 'eval_karsa_nov',
    campaignId: 'cmp_ramadan_karsa',
    campaignName: 'Peluncuran Koleksi Linen Nusantara',
    evaluatedAt: '2026-11-26T15:30:00Z',
    dateRange: '30d',
    input: eval2Input,
    metrics: eval2Metrics,
    summary: buildRuleBasedEvaluation(undefined, eval2Input, eval2Metrics),
    isSample: true,
  },
];
