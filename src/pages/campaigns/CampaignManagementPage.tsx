import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Copy,
  Edit3,
  Kanban,
  LayoutGrid,
  List,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/common/Button';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ConfirmDialog, Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import {
  Campaign,
  CampaignObjective,
  CampaignStatus,
  CampaignTask,
  KanbanColumn,
  MarketingChannel,
} from '../../types';
import {
  formatDateID,
  formatIDR,
  generateId,
  STATUS_LABELS_ID,
} from '../../utils/formatters';

const STATUSES: CampaignStatus[] = [
  'Draft',
  'Planned',
  'In Progress',
  'Under Review',
  'Completed',
  'Archived',
];

const OBJECTIVES: CampaignObjective[] = [
  'Brand Awareness',
  'Engagement',
  'Lead Generation',
  'Sales Conversion',
  'Product Launch',
  'Community Building',
  'Traffic Generation',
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

const KANBAN_COLS: { id: KanbanColumn; label: string }[] = [
  { id: 'To Do', label: 'To Do' },
  { id: 'In Progress', label: 'In Progress' },
  { id: 'Review', label: 'Review' },
  { id: 'Completed', label: 'Completed' },
];

export function CampaignManagementPage() {
  const {
    campaigns,
    strategies,
    evaluations,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    duplicateCampaign,
    showToast,
    user,
    navigateTo,
  } = useApp();

  const [view, setView] = useState<'grid' | 'list' | 'kanban'>('grid');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterObjective, setFilterObjective] = useState<string>('ALL');
  const [filterBrand, setFilterBrand] = useState<string>('ALL');
  const [filterMember, setFilterMember] = useState<string>('ALL');
  const [filterDate, setFilterDate] = useState<string>('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [detailCampaignId, setDetailCampaignId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Campaign | null>(null);

  // Campaign Form state
  const [fName, setFName] = useState('');
  const [fBrand, setFBrand] = useState('');
  const [fProject, setFProject] = useState('');
  const [fObjective, setFObjective] = useState<CampaignObjective>('Brand Awareness');
  const [fStatus, setFStatus] = useState<CampaignStatus>('Planned');
  const [fStartDate, setFStartDate] = useState('2026-12-01');
  const [fEndDate, setFEndDate] = useState('2026-12-30');
  const [fBudget, setFBudget] = useState(25000000);
  const [fProgress, setFProgress] = useState(10);
  const [fLead, setFLead] = useState(user.fullName);
  const [fTeamText, setFTeamText] = useState(user.fullName);
  const [fChannels, setFChannels] = useState<MarketingChannel[]>(['Instagram', 'TikTok']);
  const [fDesc, setFDesc] = useState('');
  const [fNotes, setFNotes] = useState('');
  const [fError, setFError] = useState('');

  // Detail modal state
  const [detailTab, setDetailTab] = useState<'overview' | 'tasks' | 'strategy' | 'notes'>('overview');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState(user.fullName);
  const [newTaskDue, setNewTaskDue] = useState('2026-12-15');
  const [newMemberName, setNewMemberName] = useState('');

  const brands = useMemo(
    () => Array.from(new Set(campaigns.map((c) => c.brand).filter(Boolean))),
    [campaigns]
  );

  const members = useMemo(
    () =>
      Array.from(
        new Set(campaigns.flatMap((c) => [c.leadMember, ...c.teamMembers]).filter(Boolean))
      ),
    [campaigns]
  );

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((c) => {
      const q = search.trim().toLowerCase();
      if (
        q &&
        !c.name.toLowerCase().includes(q) &&
        !c.brand.toLowerCase().includes(q) &&
        !c.projectName.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (filterStatus !== 'ALL' && c.status !== filterStatus) return false;
      if (filterObjective !== 'ALL' && c.objective !== filterObjective) return false;
      if (filterBrand !== 'ALL' && c.brand !== filterBrand) return false;
      if (
        filterMember !== 'ALL' &&
        c.leadMember !== filterMember &&
        !c.teamMembers.includes(filterMember)
      ) {
        return false;
      }
      if (filterDate && !(c.startDate <= filterDate && c.endDate >= filterDate)) {
        return false;
      }
      return true;
    });
  }, [
    campaigns,
    search,
    filterStatus,
    filterObjective,
    filterBrand,
    filterMember,
    filterDate,
  ]);

  const detailCampaign = useMemo(
    () => campaigns.find((c) => c.id === detailCampaignId) || null,
    [campaigns, detailCampaignId]
  );

  const openCreateModal = () => {
    setEditingCampaign(null);
    setFName('');
    setFBrand('');
    setFProject('Campaign Q4');
    setFObjective('Brand Awareness');
    setFStatus('Planned');
    setFStartDate(new Date().toISOString().slice(0, 10));
    setFEndDate(new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10));
    setFBudget(25000000);
    setFProgress(0);
    setFLead(user.fullName);
    setFTeamText(user.fullName);
    setFChannels(['Instagram', 'TikTok']);
    setFDesc('');
    setFNotes('');
    setFError('');
    setFormOpen(true);
  };

  const openEditModal = (c: Campaign) => {
    setEditingCampaign(c);
    setFName(c.name);
    setFBrand(c.brand);
    setFProject(c.projectName);
    setFObjective(c.objective);
    setFStatus(c.status);
    setFStartDate(c.startDate);
    setFEndDate(c.endDate);
    setFBudget(c.budget);
    setFProgress(c.progress);
    setFLead(c.leadMember);
    setFTeamText(c.teamMembers.join(', '));
    setFChannels(c.channels);
    setFDesc(c.description);
    setFNotes(c.notes);
    setFError('');
    setFormOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName.trim() || !fBrand.trim()) {
      setFError('Nama Campaign dan Nama Brand wajib diisi.');
      return;
    }
    const parsedMembers = fTeamText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const teamMembers = parsedMembers.length > 0 ? parsedMembers : [fLead || user.fullName];

    if (editingCampaign) {
      updateCampaign(editingCampaign.id, {
        name: fName.trim(),
        brand: fBrand.trim(),
        projectName: fProject.trim() || 'Umum',
        objective: fObjective,
        status: fStatus,
        startDate: fStartDate,
        endDate: fEndDate,
        budget: Number(fBudget) || 0,
        progress: Math.min(100, Math.max(0, Number(fProgress) || 0)),
        leadMember: fLead.trim() || teamMembers[0],
        teamMembers,
        channels: fChannels,
        description: fDesc.trim(),
        notes: fNotes.trim(),
      });
      showToast({ type: 'success', title: 'Campaign diperbarui' });
    } else {
      addCampaign({
        id: generateId('cmp'),
        name: fName.trim(),
        brand: fBrand.trim(),
        projectName: fProject.trim() || 'Inisiatif Baru',
        objective: fObjective,
        status: fStatus,
        progress: Math.min(100, Math.max(0, Number(fProgress) || 0)),
        startDate: fStartDate,
        endDate: fEndDate,
        budget: Number(fBudget) || 0,
        teamMembers,
        leadMember: fLead.trim() || teamMembers[0],
        channels: fChannels,
        description: fDesc.trim(),
        notes: fNotes.trim(),
        createdAt: new Date().toISOString(),
        tasks: [
          {
            id: generateId('tsk'),
            title: 'Briefing awal & penjadwalan konten',
            assignee: fLead.trim() || teamMembers[0],
            dueDate: fStartDate,
            column: 'To Do',
            completed: false,
          },
        ],
      });
      showToast({ type: 'success', title: 'Campaign baru ditambahkan' });
    }
    setFormOpen(false);
  };

  const handleMoveTask = (
    campaignId: string,
    taskId: string,
    newCol: KanbanColumn
  ) => {
    const cmp = campaigns.find((c) => c.id === campaignId);
    if (!cmp) return;
    const updatedTasks = cmp.tasks.map((t) =>
      t.id === taskId
        ? { ...t, column: newCol, completed: newCol === 'Completed' }
        : t
    );
    const doneCount = updatedTasks.filter((t) => t.completed).length;
    const nextProgress =
      updatedTasks.length > 0
        ? Math.round((doneCount / updatedTasks.length) * 100)
        : cmp.progress;
    updateCampaign(campaignId, { tasks: updatedTasks, progress: nextProgress });
    showToast({
      type: 'info',
      title: `Tugas dipindahkan ke ${newCol}`,
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailCampaign || !newTaskTitle.trim()) return;
    const newTask: CampaignTask = {
      id: generateId('tsk'),
      title: newTaskTitle.trim(),
      assignee: newTaskAssignee.trim() || detailCampaign.leadMember,
      dueDate: newTaskDue,
      column: 'To Do',
      completed: false,
    };
    const updatedTasks = [...detailCampaign.tasks, newTask];
    updateCampaign(detailCampaign.id, { tasks: updatedTasks });
    setNewTaskTitle('');
    showToast({ type: 'success', title: 'Tugas ditambahkan' });
  };

  const handleAddMemberToDetail = () => {
    if (!detailCampaign || !newMemberName.trim()) return;
    if (detailCampaign.teamMembers.includes(newMemberName.trim())) {
      setNewMemberName('');
      return;
    }
    updateCampaign(detailCampaign.id, {
      teamMembers: [...detailCampaign.teamMembers, newMemberName.trim()],
    });
    setNewMemberName('');
    showToast({ type: 'success', title: 'Anggota tim ditambahkan' });
  };

  const allKanbanTasks = useMemo(() => {
    return filteredCampaigns.flatMap((c) =>
      c.tasks.map((t) => ({
        ...t,
        campaignId: c.id,
        campaignName: c.name,
        brand: c.brand,
      }))
    );
  }, [filteredCampaigns]);

  return (
    <DashboardLayout
      title="Campaign Management"
      breadcrumb="Kelola Campaign"
      action={
        <Button
          variant="lime"
          size="sm"
          onClick={openCreateModal}
          icon={<Plus className="w-4 h-4" />}
        >
          Tambah Campaign
        </Button>
      }
    >
      {/* Filters & View Switcher */}
      <div className="rounded-3xl bg-white border border-[#141544]/10 p-4 sm:p-5 mb-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#141544]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama campaign, brand, atau project..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#141544]/15 text-sm focus:outline-none focus:border-[#141544]"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FDF7E6] border border-[#141544]/10 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                view === 'grid' ? 'bg-[#141544] text-white' : 'text-[#141544]/70'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                view === 'list' ? 'bg-[#141544] text-white' : 'text-[#141544]/70'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
            <button
              type="button"
              onClick={() => setView('kanban')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                view === 'kanban' ? 'bg-[#141544] text-white' : 'text-[#141544]/70'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Kanban</span>
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            aria-label="Filter status"
            className="px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-medium bg-white"
          >
            <option value="ALL">Semua Status</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS_ID[s]}
              </option>
            ))}
          </select>

          <select
            value={filterObjective}
            onChange={(e) => setFilterObjective(e.target.value)}
            aria-label="Filter tujuan"
            className="px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-medium bg-white"
          >
            <option value="ALL">Semua Tujuan</option>
            {OBJECTIVES.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>

          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            aria-label="Filter brand"
            className="px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-medium bg-white"
          >
            <option value="ALL">Semua Brand</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={filterMember}
            onChange={(e) => setFilterMember(e.target.value)}
            aria-label="Filter anggota tim"
            className="px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-medium bg-white"
          >
            <option value="ALL">Semua Anggota Tim</option>
            {members.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <div className="col-span-2 sm:col-span-1 flex items-center gap-1.5">
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              aria-label="Filter tanggal aktif"
              className="w-full px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-medium bg-white"
            />
            {filterDate && (
              <button
                type="button"
                onClick={() => setFilterDate('')}
                className="text-xs font-semibold text-[#141544]/70 hover:text-[#141544] px-2 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredCampaigns.length === 0 ? (
        <EmptyState
          icon={<Kanban className="w-6 h-6" />}
          title="Tidak ada campaign yang cocok"
          description="Ubah kata kunci pencarian atau filter Anda, atau buat campaign baru."
          actionLabel="Tambah Campaign"
          onAction={openCreateModal}
        />
      ) : (
        <>
          {/* GRID VIEW */}
          {view === 'grid' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredCampaigns.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl bg-white border border-[#141544]/10 p-5 flex flex-col justify-between hover:border-[#141544]/25 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs text-[#141544]/60 truncate">
                          {c.brand} · {c.objective}
                          {c.isSample ? ' · Contoh' : ''}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setDetailCampaignId(c.id);
                            setDetailTab('overview');
                          }}
                          className="mt-1 text-left text-base font-bold text-[#141544] hover:underline cursor-pointer"
                        >
                          {c.name}
                        </button>
                      </div>
                      <StatusBadge status={c.status} />
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                        <span className="text-[#141544]/65">Progres</span>
                        <span className="font-bold text-[#141544]">{c.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#FDF7E6] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#141544]"
                          style={{ width: `${c.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-[#141544]/70 tabular-nums">
                      <div>
                        <p className="text-[11px] text-[#141544]/50">Periode</p>
                        <p className="font-medium text-[#141544]">
                          {formatDateID(c.startDate)} – {formatDateID(c.endDate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#141544]/50">Anggaran</p>
                        <p className="font-bold text-[#141544]">{formatIDR(c.budget)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#141544]/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDetailCampaignId(c.id);
                        setDetailTab('overview');
                      }}
                      className="text-xs font-bold text-[#141544] hover:underline cursor-pointer"
                    >
                      Buka Detail ({c.tasks.length} Tugas)
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(c)}
                        title="Edit"
                        className="p-1.5 rounded-lg text-[#141544]/60 hover:text-[#141544] hover:bg-[#FDF7E6] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => duplicateCampaign(c.id)}
                        title="Duplikat"
                        className="p-1.5 rounded-lg text-[#141544]/60 hover:text-[#141544] hover:bg-[#FDF7E6] cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(c)}
                        title="Hapus"
                        className="p-1.5 rounded-lg text-[#141544]/60 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* LIST VIEW */}
          {view === 'list' && (
            <>
              {/* Mobile cards */}
              <div className="md:hidden space-y-3">
                {filteredCampaigns.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl bg-white border border-[#141544]/10 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#141544]">{c.name}</p>
                        <p className="text-xs text-[#141544]/60">
                          {c.brand} · {c.objective}
                        </p>
                      </div>
                      <StatusBadge status={c.status} />
                    </div>
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span>{formatIDR(c.budget)}</span>
                      <span className="font-bold">{c.progress}%</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#141544]/10">
                      <button
                        type="button"
                        onClick={() => setDetailCampaignId(c.id)}
                        className="text-xs font-bold text-[#141544]"
                      >
                        Detail
                      </button>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(c)}
                          className="text-xs font-semibold text-[#141544]/75"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(c)}
                          className="text-xs font-semibold text-red-600"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block rounded-2xl bg-white border border-[#141544]/10 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FDF7E6]/75 border-b border-[#141544]/10 text-[11px] font-bold text-[#141544]/70">
                        <th className="py-3.5 px-4">Campaign & Brand</th>
                        <th className="py-3.5 px-4">Tujuan</th>
                        <th className="py-3.5 px-4">Periode</th>
                        <th className="py-3.5 px-4 text-right">Budget</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4">Progres</th>
                        <th className="py-3.5 px-4">Tim</th>
                        <th className="py-3.5 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141544]/8 text-xs">
                      {filteredCampaigns.map((c) => (
                        <tr key={c.id} className="hover:bg-[#FDF7E6]/35 transition-colors">
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => {
                                setDetailCampaignId(c.id);
                                setDetailTab('overview');
                              }}
                              className="font-bold text-[#141544] hover:underline text-left cursor-pointer"
                            >
                              {c.name}
                            </button>
                            <p className="text-[11px] text-[#141544]/60 mt-0.5">{c.brand}</p>
                          </td>
                          <td className="py-3.5 px-4 text-[#141544]/80">{c.objective}</td>
                          <td className="py-3.5 px-4 tabular-nums text-[#141544]/75 whitespace-nowrap">
                            {formatDateID(c.startDate)} – {formatDateID(c.endDate)}
                          </td>
                          <td className="py-3.5 px-4 text-right font-semibold tabular-nums whitespace-nowrap">
                            {formatIDR(c.budget)}
                          </td>
                          <td className="py-3.5 px-4">
                            <select
                              value={c.status}
                              onChange={(e) => {
                                updateCampaign(c.id, {
                                  status: e.target.value as CampaignStatus,
                                });
                                showToast({ type: 'success', title: 'Status diperbarui' });
                              }}
                              className="px-2 py-1 rounded-lg border border-[#141544]/15 text-xs font-medium bg-white"
                            >
                              {STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {STATUS_LABELS_ID[s]}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3.5 px-4 w-32 tabular-nums">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-1.5 rounded-full bg-[#FDF7E6] overflow-hidden">
                                <div
                                  className="h-full bg-[#141544]"
                                  style={{ width: `${c.progress}%` }}
                                />
                              </div>
                              <span className="font-bold">{c.progress}%</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-[#141544]/75">
                            {c.leadMember}
                            {c.teamMembers.length > 1
                              ? ` +${c.teamMembers.length - 1}`
                              : ''}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => openEditModal(c)}
                                className="p-1.5 rounded-lg hover:bg-[#FDF7E6] cursor-pointer"
                                title="Edit"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => duplicateCampaign(c.id)}
                                className="p-1.5 rounded-lg hover:bg-[#FDF7E6] cursor-pointer"
                                title="Duplikat"
                              >
                                <Copy className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(c)}
                                className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                                title="Hapus"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* KANBAN VIEW */}
          {view === 'kanban' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {KANBAN_COLS.map((col, colIdx) => {
                const colTasks = allKanbanTasks.filter((t) => t.column === col.id);
                return (
                  <div
                    key={col.id}
                    className="rounded-2xl bg-[#FDF7E6]/65 border border-[#141544]/10 p-4 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#141544]/10">
                      <h3 className="text-xs font-bold text-[#141544]">{col.label}</h3>
                      <span className="text-xs font-mono font-bold text-[#141544]/60 tabular-nums">
                        {colTasks.length}
                      </span>
                    </div>

                    <div className="space-y-3 flex-1">
                      {colTasks.length === 0 ? (
                        <p className="text-xs text-[#141544]/50 py-6 text-center">
                          Tidak ada tugas di kolom ini.
                        </p>
                      ) : (
                        colTasks.map((task) => (
                          <div
                            key={task.id}
                            className="p-3.5 rounded-xl bg-white border border-[#141544]/10 space-y-2.5"
                          >
                            <p className="text-[11px] font-semibold text-[#141544]/55 truncate">
                              {task.brand} · {task.campaignName}
                            </p>
                            <p className="text-xs font-bold text-[#141544] leading-snug">
                              {task.title}
                            </p>
                            <div className="flex items-center justify-between text-[11px] text-[#141544]/60 tabular-nums">
                              <span>{task.assignee}</span>
                              <span>{formatDateID(task.dueDate)}</span>
                            </div>

                            <div className="pt-2 border-t border-[#141544]/8 flex items-center justify-between gap-2">
                              <button
                                type="button"
                                disabled={colIdx === 0}
                                onClick={() =>
                                  handleMoveTask(
                                    task.campaignId,
                                    task.id,
                                    KANBAN_COLS[colIdx - 1].id
                                  )
                                }
                                title="Pindah ke kolom sebelumnya"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#141544]/70 hover:text-[#141544] disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowLeft className="w-3 h-3" />
                                <span>Mundur</span>
                              </button>
                              <button
                                type="button"
                                disabled={colIdx === KANBAN_COLS.length - 1}
                                onClick={() =>
                                  handleMoveTask(
                                    task.campaignId,
                                    task.id,
                                    KANBAN_COLS[colIdx + 1].id
                                  )
                                }
                                title="Pindah ke kolom berikutnya"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#141544] hover:underline disabled:opacity-30 cursor-pointer"
                              >
                                <span>Lanjut</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Create / Edit Campaign Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingCampaign ? 'Edit Campaign' : 'Buat Campaign Baru'}
        subtitle="Lengkapi detail campaign untuk dikelola bersama tim."
      >
        <form onSubmit={handleSaveForm} className="space-y-4">
          {fError && (
            <p className="text-xs font-semibold text-red-600">{fError}</p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Nama Campaign *</label>
              <input
                type="text"
                value={fName}
                onChange={(e) => setFName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Brand *</label>
              <input
                type="text"
                value={fBrand}
                onChange={(e) => setFBrand(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Nama Project</label>
              <input
                type="text"
                value={fProject}
                onChange={(e) => setFProject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Tujuan Campaign</label>
              <select
                value={fObjective}
                onChange={(e) => setFObjective(e.target.value as CampaignObjective)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm bg-white"
              >
                {OBJECTIVES.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Status</label>
              <select
                value={fStatus}
                onChange={(e) => setFStatus(e.target.value as CampaignStatus)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm bg-white"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS_ID[s]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Anggaran (IDR)</label>
              <input
                type="number"
                min={0}
                step={500000}
                value={fBudget}
                onChange={(e) => setFBudget(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Tanggal Mulai</label>
              <input
                type="date"
                value={fStartDate}
                onChange={(e) => setFStartDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Tanggal Selesai</label>
              <input
                type="date"
                value={fEndDate}
                onChange={(e) => setFEndDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Penanggung Jawab Utama</label>
              <input
                type="text"
                value={fLead}
                onChange={(e) => setFLead(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Anggota Tim (pisahkan koma)
              </label>
              <input
                type="text"
                value={fTeamText}
                onChange={(e) => setFTeamText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Progres Saat Ini: {fProgress}%
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={fProgress}
              onChange={(e) => setFProgress(Number(e.target.value))}
              className="w-full accent-[#141544]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Channel Pemasaran</label>
            <div className="flex flex-wrap gap-1.5">
              {CHANNELS.map((ch) => {
                const active = fChannels.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() =>
                      setFChannels(
                        active
                          ? fChannels.filter((x) => x !== ch)
                          : [...fChannels, ch]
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
            <label className="block text-xs font-semibold mb-1.5">Deskripsi</label>
            <textarea
              rows={2}
              value={fDesc}
              onChange={(e) => setFDesc(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Catatan Tim</label>
            <textarea
              rows={2}
              value={fNotes}
              onChange={(e) => setFNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="navy">
              {editingCampaign ? 'Simpan Perubahan' : 'Buat Campaign'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Campaign Detail Modal */}
      <Modal
        open={Boolean(detailCampaign)}
        onClose={() => setDetailCampaignId(null)}
        title={detailCampaign?.name || 'Detail Campaign'}
        subtitle={
          detailCampaign
            ? `${detailCampaign.brand} · ${detailCampaign.projectName} · ${detailCampaign.objective}`
            : ''
        }
        size="xl"
      >
        {detailCampaign && (
          <div className="space-y-5">
            {/* Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#FDF7E6] border border-[#141544]/10">
              {[
                { id: 'overview' as const, label: 'Ringkasan & Tim' },
                { id: 'tasks' as const, label: `Tugas (${detailCampaign.tasks.length})` },
                { id: 'strategy' as const, label: 'Dokumen Strategi' },
                { id: 'notes' as const, label: 'Catatan & Performa' },
              ].map((tb) => (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setDetailTab(tb.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    detailTab === tb.id
                      ? 'bg-[#141544] text-white'
                      : 'text-[#141544]/70 hover:text-[#141544]'
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>

            {detailTab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                    <p className="text-xs text-[#141544]/60">Status</p>
                    <select
                      value={detailCampaign.status}
                      onChange={(e) => {
                        updateCampaign(detailCampaign.id, {
                          status: e.target.value as CampaignStatus,
                        });
                        showToast({ type: 'success', title: 'Status diperbarui' });
                      }}
                      className="mt-2 w-full px-3 py-2 rounded-xl border border-[#141544]/15 text-xs font-bold bg-white"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABELS_ID[s]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                    <p className="text-xs text-[#141544]/60">Periode Timeline</p>
                    <p className="mt-2 text-sm font-bold text-[#141544] flex items-center gap-1.5 tabular-nums">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {formatDateID(detailCampaign.startDate)} –{' '}
                        {formatDateID(detailCampaign.endDate)}
                      </span>
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FDF7E6]/65 border border-[#141544]/10">
                    <p className="text-xs text-[#141544]/60">Anggaran</p>
                    <p className="mt-2 text-base font-bold text-[#141544] tabular-nums">
                      {formatIDR(detailCampaign.budget)}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5 tabular-nums">
                    <span>Progres Penyelesaian</span>
                    <span>{detailCampaign.progress}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={detailCampaign.progress}
                    onChange={(e) =>
                      updateCampaign(detailCampaign.id, {
                        progress: Number(e.target.value),
                      })
                    }
                    className="w-full accent-[#141544]"
                  />
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#141544] mb-1.5">Deskripsi</h4>
                  <p className="text-sm text-[#141544]/80 leading-relaxed">
                    {detailCampaign.description || 'Belum ada deskripsi.'}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#141544] mb-2">
                    Channel Distribusi
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {detailCampaign.channels.map((ch) => (
                      <span
                        key={ch}
                        className="px-3 py-1 rounded-xl bg-[#FDF7E6] border border-[#141544]/10 text-xs font-semibold"
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#141544] mb-2 flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    <span>Anggota Tim ({detailCampaign.teamMembers.length})</span>
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {detailCampaign.teamMembers.map((m) => (
                      <span
                        key={m}
                        className="px-3 py-1.5 rounded-xl bg-white border border-[#141544]/15 text-xs font-medium"
                      >
                        {m} {m === detailCampaign.leadMember ? '(PIC)' : ''}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2 max-w-sm">
                    <input
                      type="text"
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                      placeholder="Tambah nama anggota tim..."
                      className="flex-1 px-3 py-2 rounded-xl border border-[#141544]/15 text-xs"
                    />
                    <Button size="sm" variant="outline" onClick={handleAddMemberToDetail}>
                      Tambah
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {detailTab === 'tasks' && (
              <div className="space-y-4">
                <form
                  onSubmit={handleAddTask}
                  className="p-4 rounded-2xl bg-[#FDF7E6]/60 border border-[#141544]/10 grid grid-cols-1 sm:grid-cols-12 gap-2.5"
                >
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Judul tugas baru..."
                    className="sm:col-span-5 px-3 py-2 rounded-xl border border-[#141544]/15 text-xs bg-white"
                  />
                  <input
                    type="text"
                    value={newTaskAssignee}
                    onChange={(e) => setNewTaskAssignee(e.target.value)}
                    placeholder="PIC"
                    className="sm:col-span-3 px-3 py-2 rounded-xl border border-[#141544]/15 text-xs bg-white"
                  />
                  <input
                    type="date"
                    value={newTaskDue}
                    onChange={(e) => setNewTaskDue(e.target.value)}
                    className="sm:col-span-2 px-2.5 py-2 rounded-xl border border-[#141544]/15 text-xs bg-white"
                  />
                  <Button type="submit" variant="navy" size="sm" className="sm:col-span-2">
                    Tambah
                  </Button>
                </form>

                <div className="space-y-2.5">
                  {detailCampaign.tasks.map((t) => (
                    <div
                      key={t.id}
                      className="p-3.5 rounded-2xl border border-[#141544]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <label className="flex items-start gap-3 cursor-pointer flex-1">
                        <input
                          type="checkbox"
                          checked={t.completed}
                          onChange={() =>
                            handleMoveTask(
                              detailCampaign.id,
                              t.id,
                              t.completed ? 'In Progress' : 'Completed'
                            )
                          }
                          className="mt-0.5 w-4 h-4 accent-[#141544]"
                        />
                        <div>
                          <p
                            className={`text-xs font-bold ${
                              t.completed ? 'line-through text-[#141544]/50' : 'text-[#141544]'
                            }`}
                          >
                            {t.title}
                          </p>
                          <p className="text-[11px] text-[#141544]/60 mt-0.5 tabular-nums">
                            PIC: {t.assignee} · Jatuh tempo: {formatDateID(t.dueDate)}
                          </p>
                        </div>
                      </label>
                      <select
                        value={t.column}
                        onChange={(e) =>
                          handleMoveTask(
                            detailCampaign.id,
                            t.id,
                            e.target.value as KanbanColumn
                          )
                        }
                        className="px-2.5 py-1.5 rounded-xl border border-[#141544]/15 text-xs font-semibold bg-white"
                      >
                        {KANBAN_COLS.map((k) => (
                          <option key={k.id} value={k.id}>
                            {k.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {detailTab === 'strategy' && (
              <div className="space-y-4">
                {(() => {
                  const linked = strategies.find(
                    (s) => s.id === detailCampaign.strategyId
                  );
                  if (!linked) {
                    return (
                      <div className="p-5 rounded-2xl bg-[#FDF7E6]/55 border border-[#141544]/10 text-center space-y-3">
                        <p className="text-sm font-bold text-[#141544]">
                          Belum ada dokumen strategi tertaut
                        </p>
                        <p className="text-xs text-[#141544]/70">
                          Anda dapat menyusun dokumen strategi terstruktur di Campaign Strategy Studio lalu menautkannya ke campaign ini.
                        </p>
                        <Button
                          size="sm"
                          variant="navy"
                          onClick={() => {
                            setDetailCampaignId(null);
                            navigateTo('strategy');
                          }}
                        >
                          Buka Strategy Studio
                        </Button>
                      </div>
                    );
                  }
                  return (
                    <div className="space-y-3">
                      <div className="p-4 rounded-2xl bg-[#FDF7E6]/55 border border-[#141544]/10">
                        <p className="text-xs font-bold text-[#141544]">
                          {linked.title}
                        </p>
                        <p className="mt-1.5 text-xs text-[#141544]/80 leading-relaxed">
                          {linked.sections.overview}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl border border-[#141544]/10">
                        <p className="text-xs font-bold text-[#141544] mb-2">
                          Pesan Utama & Content Pillars
                        </p>
                        <p className="text-xs text-[#141544]/75 mb-2">
                          {linked.sections.mainCommunicationMessage}
                        </p>
                        <ul className="space-y-1 text-xs text-[#141544]/80">
                          {linked.sections.contentPillars.map((p, i) => (
                            <li key={i}>
                              {i + 1}. {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {detailTab === 'notes' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-[#141544] mb-1.5">
                    Catatan Campaign
                  </label>
                  <textarea
                    rows={4}
                    value={detailCampaign.notes}
                    onChange={(e) =>
                      updateCampaign(detailCampaign.id, { notes: e.target.value })
                    }
                    placeholder="Tulis catatan evaluasi harian atau arahan revisi..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#141544]/15 text-sm"
                  />
                </div>

                {(() => {
                  const ev = evaluations.find(
                    (e) => e.campaignId === detailCampaign.id
                  );
                  if (!ev) {
                    return (
                      <div className="p-4 rounded-2xl bg-[#FDF7E6]/55 border border-[#141544]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-[#141544]/75">
                          Belum ada data evaluasi performa untuk campaign ini.
                        </p>
                        <Button
                          size="sm"
                          variant="lime"
                          onClick={() => {
                            setDetailCampaignId(null);
                            navigateTo('evaluation');
                          }}
                        >
                          Input Evaluasi
                        </Button>
                      </div>
                    );
                  }
                  return (
                    <div className="p-4 rounded-2xl bg-[#141544] text-white space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-[#E9F960]">
                          Ringkasan Performa ({ev.input.periodLabel})
                        </p>
                        <CheckCircle2 className="w-4 h-4 text-[#E9F960]" />
                      </div>
                      <p className="text-xs text-white/85">
                        {ev.summary.objectiveAchievement}
                      </p>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteCampaign(deleteTarget.id);
            showToast({
              type: 'info',
              title: 'Campaign dihapus',
              description: `${deleteTarget.name} telah dihapus dari workspace.`,
            });
          }
        }}
        title="Hapus Campaign?"
        description={`Campaign "${deleteTarget?.name || ''}" beserta seluruh daftar tugasnya akan dihapus permanen dari penyimpanan lokal.`}
        confirmLabel="Hapus Campaign"
        danger
      />
    </DashboardLayout>
  );
}
