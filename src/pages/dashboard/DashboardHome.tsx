import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  FolderKanban,
  Layers,
  PlayCircle,
  Plus,
  Radar,
} from 'lucide-react';
import {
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
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Button } from '../../components/common/Button';
import { formatCompactNumber, formatDateID, formatRelativeTimeID } from '../../utils/formatters';

export function DashboardHome() {
  const { campaigns, evaluations, activities, navigateTo, user } = useApp();

  const stats = useMemo(() => {
    const total = campaigns.length;
    const active = campaigns.filter(
      (c) => c.status === 'In Progress' || c.status === 'Under Review'
    ).length;
    const completed = campaigns.filter((c) => c.status === 'Completed').length;
    const projects = new Set(campaigns.map((c) => c.projectName.trim()).filter(Boolean)).size;
    return { total, active, completed, projects };
  }, [campaigns]);

  const activeCampaigns = useMemo(
    () =>
      campaigns.filter(
        (c) =>
          c.status === 'In Progress' ||
          c.status === 'Under Review' ||
          c.status === 'Planned'
      ),
    [campaigns]
  );

  const chartData = useMemo(() => {
    if (evaluations.length === 0) {
      return [
        { name: 'Belum ada data', Reach: 0, Engagement: 0, Clicks: 0, Conversions: 0 },
      ];
    }
    return evaluations.slice(0, 4).map((ev) => ({
      name:
        ev.campaignName.length > 18
          ? `${ev.campaignName.slice(0, 18)}…`
          : ev.campaignName,
      Reach: Math.round(ev.input.reach / 1000),
      Engagement: Math.round(ev.metrics.totalInteractions / 100),
      Clicks: Math.round(ev.input.clicks / 100),
      Conversions: ev.input.conversions,
    }));
  }, [evaluations]);

  return (
    <DashboardLayout
      title="Dashboard"
      breadcrumb="Ringkasan Workspace"
      action={
        <Button
          variant="lime"
          size="sm"
          onClick={() => navigateTo('strategy')}
          icon={<Plus className="w-4 h-4" />}
        >
          Buat Strategi Baru
        </Button>
      }
    >
      {/* Welcome Banner */}
      <section className="rounded-3xl bg-white border border-[#141544]/10 p-6 sm:p-7 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <p className="text-xs font-semibold text-[#141544]/55">
            Halo, {user.fullName} · {user.companyName}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#141544] tracking-tight">
            Selamat Datang Kembali!
          </h2>
          <p className="mt-1.5 text-sm text-[#141544]/70">
            Berikut ringkasan aktivitas campaign kamu hari ini.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 shrink-0">
          <Button
            variant="navy"
            size="sm"
            onClick={() => navigateTo('strategy')}
            icon={<Compass className="w-4 h-4" />}
          >
            Buat Strategi Baru
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigateTo('campaigns')}
            icon={<FolderKanban className="w-4 h-4" />}
          >
            Tambah Campaign
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigateTo('competitors')}
            icon={<Radar className="w-4 h-4" />}
          >
            Riset Kompetitor
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigateTo('evaluation')}
            icon={<BarChart3 className="w-4 h-4" />}
          >
            Evaluasi Campaign
          </Button>
        </div>
      </section>

      {/* A. Overview Statistics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Campaign"
          value={stats.total}
          helper="Seluruh campaign tersimpan"
          icon={<Layers className="w-5 h-5" />}
          accent
        />
        <StatCard
          label="Active Campaign"
          value={stats.active}
          helper="Sedang berjalan & review"
          icon={<PlayCircle className="w-5 h-5" />}
        />
        <StatCard
          label="Completed Campaign"
          value={stats.completed}
          helper="Siap dievaluasi hasilnya"
          icon={<CheckCircle2 className="w-5 h-5" />}
        />
        <StatCard
          label="Total Project"
          value={stats.projects}
          helper="Kelompok inisiatif aktif"
          icon={<Briefcase className="w-5 h-5" />}
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* B. Active Campaign Overview */}
        <section className="lg:col-span-7 rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#141544]">
                Campaign Berjalan & Terencana
              </h3>
              <p className="text-xs text-[#141544]/60">
                Pantau progres, jadwal, dan penanggung jawab tim.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('campaigns')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#141544] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Lihat Semua</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3.5">
            {activeCampaigns.slice(0, 4).map((cmp) => (
              <div
                key={cmp.id}
                onClick={() => navigateTo('campaigns')}
                className="p-4 rounded-2xl border border-[#141544]/10 hover:border-[#141544]/25 hover:bg-[#FDF7E6]/35 transition-all cursor-pointer"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#141544] truncate">
                      {cmp.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#141544]/65">
                      {cmp.brand} · {cmp.objective}
                      {cmp.isSample ? ' · Contoh Data' : ''}
                    </p>
                  </div>
                  <StatusBadge status={cmp.status} />
                </div>

                <div className="mt-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5 tabular-nums">
                    <span className="text-[#141544]/65">
                      PIC: <strong className="text-[#141544]">{cmp.leadMember}</strong>
                    </span>
                    <span className="font-bold text-[#141544]">{cmp.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#FDF7E6] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#141544] transition-all duration-300"
                      style={{ width: `${cmp.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-[#141544]/60 tabular-nums">
                  <span>Mulai: {formatDateID(cmp.startDate)}</span>
                  <span>Selesai: {formatDateID(cmp.endDate)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* C. Campaign Performance Chart & D. Recent Activities */}
        <div className="lg:col-span-5 space-y-6">
          <section className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-[#141544]">
                  Ringkasan Performa Evaluasi
                </h3>
                <p className="text-xs text-[#141544]/60">
                  Skala indeks: Reach (Rb), Engagement & Clicks (Ratusan), Conversions (Unit)
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('evaluation')}
                className="text-xs font-bold text-[#141544] hover:underline cursor-pointer shrink-0"
              >
                Detail
              </button>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,21,68,0.08)" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: '#141544' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#141544' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid rgba(20,21,68,0.12)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="Reach" fill="#141544" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Engagement" fill="#E9F960" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Clicks" fill="#6D729C" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Conversions" fill="#D8C99B" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {evaluations[0] && (
              <div className="mt-4 pt-4 border-t border-[#141544]/10 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[11px] text-[#141544]/60">Reach Terakhir</p>
                  <p className="text-sm font-bold text-[#141544] tabular-nums">
                    {formatCompactNumber(evaluations[0].input.reach)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#141544]/60">Interaksi</p>
                  <p className="text-sm font-bold text-[#141544] tabular-nums">
                    {formatCompactNumber(evaluations[0].metrics.totalInteractions)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#141544]/60">Konversi</p>
                  <p className="text-sm font-bold text-[#141544] tabular-nums">
                    {evaluations[0].input.conversions}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* D. Recent Activities */}
          <section className="rounded-3xl bg-white border border-[#141544]/10 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-[#141544]">Aktivitas Terbaru</h3>
              <Clock className="w-4 h-4 text-[#141544]/45" />
            </div>
            <div className="space-y-3.5">
              {activities.slice(0, 5).map((act) => (
                <div
                  key={act.id}
                  className="flex items-start gap-3 pb-3 border-b border-[#141544]/8 last:border-b-0 last:pb-0"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#FDF7E6] border border-[#141544]/10 flex items-center justify-center shrink-0 mt-0.5">
                    {act.type === 'campaign_created' ? (
                      <FolderKanban className="w-4 h-4 text-[#141544]" />
                    ) : act.type === 'strategy_updated' ? (
                      <Compass className="w-4 h-4 text-[#141544]" />
                    ) : act.type === 'competitor_added' ? (
                      <Radar className="w-4 h-4 text-[#141544]" />
                    ) : (
                      <BarChart3 className="w-4 h-4 text-[#141544]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#141544]">{act.title}</p>
                      <span className="text-[11px] text-[#141544]/50 whitespace-nowrap shrink-0">
                        {formatRelativeTimeID(act.timestamp)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#141544]/65 leading-relaxed">
                      {act.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
