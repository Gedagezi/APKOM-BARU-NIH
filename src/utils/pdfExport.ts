import { jsPDF } from 'jspdf';
import { CompetitorProfile, EvaluationRecord, StrategyOutput } from '../types';
import { formatDateID, formatIDR, formatNumber, formatPercent } from './formatters';

function createBrandedDoc(title: string, subtitle: string) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;

  // Header bar in Dark Navy (#141544)
  doc.setFillColor(20, 21, 68);
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Lime accent bar (#E9F960)
  doc.setFillColor(233, 249, 96);
  doc.rect(0, 28, pageWidth, 2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('SEGMA.AI', margin, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(233, 249, 96);
  doc.text(subtitle, margin, 20);

  doc.setTextColor(220, 224, 245);
  doc.setFontSize(8.5);
  const dateStr = `Dicetak: ${formatDateID(new Date().toISOString())}`;
  doc.text(dateStr, pageWidth - margin - doc.getTextWidth(dateStr), 13);

  // Document Title
  doc.setTextColor(20, 21, 68);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  const titleLines = doc.splitTextToSize(title, pageWidth - margin * 2);
  doc.text(titleLines, margin, 42);

  const startY = 42 + titleLines.length * 7 + 4;
  return { doc, pageWidth, margin, startY };
}

function addSection(
  doc: jsPDF,
  y: number,
  margin: number,
  pageWidth: number,
  heading: string,
  bodyLines: string[]
): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxWidth = pageWidth - margin * 2;

  if (y > pageHeight - 32) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(20, 21, 68);
  doc.text(heading, margin, y);
  y += 5;

  doc.setDrawColor(220, 224, 235);
  doc.line(margin, y, pageWidth - margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(45, 48, 78);

  for (const line of bodyLines) {
    const wrapped = doc.splitTextToSize(line, maxWidth);
    if (y + wrapped.length * 4.8 > pageHeight - 18) {
      doc.addPage();
      y = 20;
    }
    doc.text(wrapped, margin, y);
    y += wrapped.length * 4.8 + 1.5;
  }

  return y + 4;
}

export function exportStrategyToPDF(strategy: StrategyOutput) {
  const { doc, pageWidth, margin, startY } = createBrandedDoc(
    strategy.title,
    'Dokumen Strategi Campaign — Campaign Strategy Studio'
  );
  let y = startY;

  y = addSection(doc, y, margin, pageWidth, '1. Ringkasan Campaign', [
    strategy.sections.overview,
  ]);
  y = addSection(doc, y, margin, pageWidth, '2. Tujuan Campaign', [
    strategy.sections.objectives,
  ]);
  y = addSection(doc, y, margin, pageWidth, '3. Persona Target Audiens', [
    strategy.sections.audiencePersona,
  ]);
  y = addSection(doc, y, margin, pageWidth, '4. Pesan Komunikasi Utama', [
    strategy.sections.mainCommunicationMessage,
  ]);
  y = addSection(doc, y, margin, pageWidth, '5. Positioning Campaign', [
    strategy.sections.campaignPositioning,
  ]);
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '6. Content Pillars',
    strategy.sections.contentPillars.map((p, i) => `${i + 1}. ${p}`)
  );
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '7. Strategi Channel Pemasaran',
    strategy.sections.channelStrategy.map(
      (c) => `Prioritas ${c.priority} — ${c.channel}: ${c.role}`
    )
  );
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '8. Rekomendasi Format Konten',
    strategy.sections.contentFormats.map((f) => `• ${f}`)
  );
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '9. Timeline Campaign',
    strategy.sections.timeline.map((t) => `${t.phase} (${t.duration}): ${t.focus}`)
  );
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '10. Saran KPI',
    strategy.sections.suggestedKpis.map((k) => `• ${k.metric}: ${k.target}`)
  );
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '11. Alokasi Budget',
    strategy.sections.budgetAllocation.map(
      (b) => `• ${b.category}: ${b.percentage}% (${formatIDR(b.amount)})`
    )
  );
  addSection(
    doc,
    y,
    margin,
    pageWidth,
    '12. Checklist Campaign',
    strategy.sections.checklist.map(
      (c) => `[${c.done ? 'x' : ' '}] ${c.item}`
    )
  );

  doc.save(`SEGMA_Strategi_${strategy.title.replace(/\s+/g, '_')}.pdf`);
}

export function exportCompetitorsToPDF(competitors: CompetitorProfile[]) {
  const { doc, pageWidth, margin, startY } = createBrandedDoc(
    'Laporan Riset & Analisis Kompetitor',
    'Dokumen Competitor Research — SEGMA.AI'
  );
  let y = startY;

  competitors.forEach((comp, idx) => {
    const label = comp.isSample ? ' (Data Contoh)' : '';
    y = addSection(doc, y, margin, pageWidth, `${idx + 1}. ${comp.brandName}${label}`, [
      `Industri: ${comp.industry} | Website: ${comp.website || '-'}`,
      `Media Sosial: IG ${comp.instagram || '-'} | TikTok ${comp.tiktok || '-'} | YT ${comp.youtube || '-'}`,
      `Deskripsi: ${comp.description}`,
      `Produk Utama: ${comp.mainProducts}`,
      `Target Audiens: ${comp.targetAudience}`,
      `Brand Positioning: ${comp.brandPositioning}`,
      `Gaya Komunikasi: ${comp.communicationStyle}`,
      `Content Pillars: ${comp.contentPillars.join(', ') || '-'}`,
      `Kekuatan (Strengths): ${comp.swot.strengths.join('; ') || '-'}`,
      `Kelemahan (Weaknesses): ${comp.swot.weaknesses.join('; ') || '-'}`,
      `Peluang (Opportunities): ${comp.swot.opportunities.join('; ') || '-'}`,
      `Ancaman (Threats): ${comp.swot.threats.join('; ') || '-'}`,
    ]);
  });

  doc.save('SEGMA_Riset_Kompetitor.pdf');
}

export function exportEvaluationToPDF(record: EvaluationRecord) {
  const { doc, pageWidth, margin, startY } = createBrandedDoc(
    `Evaluasi Performa: ${record.campaignName}`,
    `Periode ${record.input.periodLabel} — SEGMA.AI`
  );
  let y = startY;

  y = addSection(doc, y, margin, pageWidth, 'Ringkasan Metrik Utama', [
    `Impressions: ${formatNumber(record.input.impressions)} | Reach: ${formatNumber(record.input.reach)}`,
    `Total Interaksi: ${formatNumber(record.metrics.totalInteractions)} (Likes ${formatNumber(record.input.likes)}, Comments ${formatNumber(record.input.comments)}, Shares ${formatNumber(record.input.shares)}, Saves ${formatNumber(record.input.saves)})`,
    `Clicks: ${formatNumber(record.input.clicks)} | Leads: ${formatNumber(record.input.leads)} | Conversions: ${formatNumber(record.input.conversions)}`,
    `Advertising Spend: ${formatIDR(record.input.adSpend)} | Revenue: ${formatIDR(record.input.revenue)}`,
    `Engagement Rate: ${formatPercent(record.metrics.engagementRate)} | CTR: ${formatPercent(record.metrics.ctr)} | Conversion Rate: ${formatPercent(record.metrics.conversionRate)}`,
    `CPC: ${record.metrics.cpc !== null ? formatIDR(record.metrics.cpc) : 'Tidak tersedia'} | CPM: ${record.metrics.cpm !== null ? formatIDR(record.metrics.cpm) : 'Tidak tersedia'}`,
    `ROAS: ${record.metrics.roas !== null ? `${record.metrics.roas.toFixed(2)}x` : 'Tidak tersedia'} | ROI: ${formatPercent(record.metrics.roi, 1)}`,
  ]);

  y = addSection(doc, y, margin, pageWidth, '1. Pencapaian Tujuan Campaign', [
    record.summary.objectiveAchievement,
  ]);
  y = addSection(doc, y, margin, pageWidth, '2. Performa Engagement', [
    record.summary.engagementPerformance,
  ]);
  y = addSection(doc, y, margin, pageWidth, '3. Performa Reach', [
    record.summary.reachPerformance,
  ]);
  y = addSection(doc, y, margin, pageWidth, '4. Performa Conversion', [
    record.summary.conversionPerformance,
  ]);
  y = addSection(doc, y, margin, pageWidth, '5. Efisiensi Budget', [
    record.summary.budgetEfficiency,
  ]);
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '6. Temuan Utama',
    record.summary.keyFindings.map((f) => `• ${f}`)
  );
  y = addSection(
    doc,
    y,
    margin,
    pageWidth,
    '7. Peluang Perbaikan',
    record.summary.improvementOpportunities.map((o) => `• ${o}`)
  );
  addSection(
    doc,
    y,
    margin,
    pageWidth,
    '8. Rekomendasi Campaign Berikutnya',
    record.summary.recommendations.map((r) => `• ${r}`)
  );

  doc.save(`SEGMA_Evaluasi_${record.campaignName.replace(/\s+/g, '_')}.pdf`);
}
