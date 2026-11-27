import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityLog,
  AppPage,
  Campaign,
  CompetitorProfile,
  EvaluationRecord,
  FeedbackItem,
  StrategyOutput,
  SupportTicket,
  ToastMessage,
  UserProfile,
  WorkspaceSettings,
} from '../types';
import { initialActivities, initialCampaigns } from '../data/mockCampaigns';
import { initialCompetitors } from '../data/mockCompetitors';
import { initialEvaluations } from '../data/mockEvaluations';
import { buildDeterministicStrategy, defaultStrategyInput } from '../data/strategyTemplates';
import { generateId } from '../utils/formatters';
import {
  deleteProfileAvatarFromIDB,
  loadProfileAvatarFromIDB,
  saveProfileAvatarToIDB,
} from '../utils/indexedDb';

interface AppContextValue {
  currentPage: AppPage;
  navigateTo: (page: AppPage) => void;
  isAuthenticated: boolean;
  loginDemo: (email?: string, name?: string) => void;
  registerDemo: (name: string, email: string, company: string, jobTitle: string) => void;
  logout: () => void;
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  updateProfileAvatar: (dataUrl: string | null) => Promise<void>;
  workspace: WorkspaceSettings;
  updateWorkspace: (patch: Partial<WorkspaceSettings>) => void;
  campaigns: Campaign[];
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, patch: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;
  duplicateCampaign: (id: string) => void;
  strategies: StrategyOutput[];
  saveStrategy: (strategy: StrategyOutput) => void;
  deleteStrategy: (id: string) => void;
  competitors: CompetitorProfile[];
  addCompetitor: (comp: CompetitorProfile) => void;
  updateCompetitor: (id: string, patch: Partial<CompetitorProfile>) => void;
  deleteCompetitor: (id: string) => void;
  evaluations: EvaluationRecord[];
  saveEvaluation: (record: EvaluationRecord) => void;
  deleteEvaluation: (id: string) => void;
  activities: ActivityLog[];
  logActivity: (
    type: ActivityLog['type'],
    title: string,
    detail: string
  ) => void;
  supportTickets: SupportTicket[];
  addSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>) => void;
  feedbackItems: FeedbackItem[];
  addFeedbackItem: (item: Omit<FeedbackItem, 'id' | 'createdAt'>) => void;
  logoutConfirmOpen: boolean;
  openLogoutConfirm: () => void;
  closeLogoutConfirm: () => void;
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEYS = {
  AUTH: 'segma_auth_v1',
  PAGE: 'segma_page_v1',
  USER: 'segma_user_v1',
  WORKSPACE: 'segma_workspace_v1',
  CAMPAIGNS: 'segma_campaigns_v1',
  STRATEGIES: 'segma_strategies_v1',
  COMPETITORS: 'segma_competitors_v1',
  EVALUATIONS: 'segma_evaluations_v1',
  ACTIVITIES: 'segma_activities_v1',
  TICKETS: 'segma_tickets_v1',
  FEEDBACK: 'segma_feedback_v1',
};

const defaultUser: UserProfile = {
  fullName: 'Nadia Putri',
  username: 'nadiaputri',
  email: 'nadia@karsadigital.id',
  bio: 'Campaign Strategist yang berfokus pada perencanaan konten terstruktur, pertumbuhan brand lokal, dan evaluasi kampanye berbasis metrik.',
  jobTitle: 'Campaign Strategist Lead',
  companyName: 'Karsa Digital Studio',
  website: 'https://karsadigital.id',
  avatarColor: '#141544',
  avatarDataUrl: null,
};

const defaultWorkspace: WorkspaceSettings = {
  workspaceName: 'Karsa Digital Workspace',
  workspaceType: 'Agensi Digital',
  defaultCurrency: 'IDR',
  language: 'Bahasa Indonesia',
  emailNotifications: true,
  deadlineReminders: true,
  compactMode: false,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const initialStrategies: StrategyOutput[] = [
  {
    ...buildDeterministicStrategy(defaultStrategyInput, 'str_karsa_sample'),
    title: 'Strategi Brand Awareness — Karsa Living',
  },
];

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    readStorage(STORAGE_KEYS.AUTH, false)
  );
  const [currentPage, setCurrentPage] = useState<AppPage>(() => {
    const savedAuth = readStorage(STORAGE_KEYS.AUTH, false);
    const savedPage = readStorage<AppPage>(STORAGE_KEYS.PAGE, 'landing');
    if (!savedAuth && !['landing', 'login', 'register'].includes(savedPage)) {
      return 'landing';
    }
    return savedPage;
  });

  const [user, setUser] = useState<UserProfile>(() => ({
    ...defaultUser,
    ...readStorage<Partial<UserProfile>>(STORAGE_KEYS.USER, {}),
  }));
  const [workspace, setWorkspace] = useState<WorkspaceSettings>(() =>
    readStorage(STORAGE_KEYS.WORKSPACE, defaultWorkspace)
  );
  const [campaigns, setCampaigns] = useState<Campaign[]>(() =>
    readStorage(STORAGE_KEYS.CAMPAIGNS, initialCampaigns)
  );
  const [strategies, setStrategies] = useState<StrategyOutput[]>(() =>
    readStorage(STORAGE_KEYS.STRATEGIES, initialStrategies)
  );
  const [competitors, setCompetitors] = useState<CompetitorProfile[]>(() =>
    readStorage(STORAGE_KEYS.COMPETITORS, initialCompetitors)
  );
  const [evaluations, setEvaluations] = useState<EvaluationRecord[]>(() =>
    readStorage(STORAGE_KEYS.EVALUATIONS, initialEvaluations)
  );
  const [activities, setActivities] = useState<ActivityLog[]>(() =>
    readStorage(STORAGE_KEYS.ACTIVITIES, initialActivities)
  );
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() =>
    readStorage(STORAGE_KEYS.TICKETS, [])
  );
  const [feedbackItems, setFeedbackItems] = useState<FeedbackItem[]>(() =>
    readStorage(STORAGE_KEYS.FEEDBACK, [])
  );
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load persisted profile photo from IndexedDB on mount
  useEffect(() => {
    let active = true;
    loadProfileAvatarFromIDB().then((dataUrl) => {
      if (active && dataUrl) {
        setUser((prev) => ({ ...prev, avatarDataUrl: dataUrl }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PAGE, JSON.stringify(currentPage));
  }, [currentPage]);

  useEffect(() => {
    // Store profile fields in localStorage; keep large image data in IndexedDB
    const { avatarDataUrl: _omit, ...profileTextFields } = user;
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(profileTextFields));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WORKSPACE, JSON.stringify(workspace));
  }, [workspace]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STRATEGIES, JSON.stringify(strategies));
  }, [strategies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPETITORS, JSON.stringify(competitors));
  }, [competitors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EVALUATIONS, JSON.stringify(evaluations));
  }, [evaluations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(supportTickets));
  }, [supportTickets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(feedbackItems));
  }, [feedbackItems]);

  const showToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = generateId('tst');
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigateTo = (page: AppPage) => {
    const publicPages: AppPage[] = ['landing', 'login', 'register'];
    if (!isAuthenticated && !publicPages.includes(page)) {
      setCurrentPage('login');
      showToast({
        type: 'info',
        title: 'Masuk untuk melanjutkan',
        description: 'Silakan masuk menggunakan akun demo untuk mengakses workspace.',
      });
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logActivity = (
    type: ActivityLog['type'],
    title: string,
    detail: string
  ) => {
    const entry: ActivityLog = {
      id: generateId('act'),
      type,
      title,
      detail,
      timestamp: new Date().toISOString(),
    };
    setActivities((prev) => [entry, ...prev].slice(0, 20));
  };

  const loginDemo = (email?: string, name?: string) => {
    if (email) {
      setUser((prev) => ({
        ...prev,
        email,
        fullName: name || prev.fullName,
      }));
    }
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    window.scrollTo({ top: 0 });
    showToast({
      type: 'success',
      title: 'Berhasil masuk ke workspace',
      description: 'Selamat datang di SEGMA.AI.',
    });
  };

  const registerDemo = (
    name: string,
    email: string,
    company: string,
    jobTitle: string
  ) => {
    setUser((prev) => ({
      ...prev,
      fullName: name,
      email,
      companyName: company || prev.companyName,
      jobTitle: jobTitle || prev.jobTitle,
    }));
    setWorkspace((prev) => ({
      ...prev,
      workspaceName: company ? `${company} Workspace` : prev.workspaceName,
    }));
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    window.scrollTo({ top: 0 });
    showToast({
      type: 'success',
      title: 'Akun demo berhasil dibuat',
      description: 'Workspace Anda siap digunakan dan tersimpan secara lokal.',
    });
  };

  const logout = () => {
    setLogoutConfirmOpen(false);
    setIsAuthenticated(false);
    setCurrentPage('login');
    window.scrollTo({ top: 0 });
    showToast({
      type: 'info',
      title: 'Kamu berhasil keluar dari SEGMA.AI',
      description: 'Data campaign, strategi, dan profil kamu tetap tersimpan aman secara lokal.',
    });
  };

  const openLogoutConfirm = () => setLogoutConfirmOpen(true);
  const closeLogoutConfirm = () => setLogoutConfirmOpen(false);

  const updateUser = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const updateProfileAvatar = async (dataUrl: string | null) => {
    setUser((prev) => ({ ...prev, avatarDataUrl: dataUrl }));
    if (dataUrl) {
      await saveProfileAvatarToIDB(dataUrl);
    } else {
      await deleteProfileAvatarFromIDB();
    }
  };

  const addSupportTicket = (
    ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>
  ) => {
    const newTicket: SupportTicket = {
      ...ticket,
      id: generateId('tkt'),
      createdAt: new Date().toISOString(),
      status: 'Terkirim',
    };
    setSupportTickets((prev) => [newTicket, ...prev]);
  };

  const addFeedbackItem = (item: Omit<FeedbackItem, 'id' | 'createdAt'>) => {
    const newItem: FeedbackItem = {
      ...item,
      id: generateId('fbk'),
      createdAt: new Date().toISOString(),
    };
    setFeedbackItems((prev) => [newItem, ...prev]);
  };

  const updateWorkspace = (patch: Partial<WorkspaceSettings>) => {
    setWorkspace((prev) => ({ ...prev, ...patch }));
  };

  const addCampaign = (campaign: Campaign) => {
    setCampaigns((prev) => [campaign, ...prev]);
    logActivity(
      'campaign_created',
      'Campaign baru ditambahkan',
      `${campaign.name} (${campaign.brand}) berhasil dibuat.`
    );
  };

  const updateCampaign = (id: string, patch: Partial<Campaign>) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const deleteCampaign = (id: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  const duplicateCampaign = (id: string) => {
    const target = campaigns.find((c) => c.id === id);
    if (!target) return;
    const copy: Campaign = {
      ...target,
      id: generateId('cmp'),
      name: `${target.name} (Salinan)`,
      status: 'Draft',
      progress: 0,
      isSample: false,
      createdAt: new Date().toISOString(),
      tasks: target.tasks.map((t) => ({
        ...t,
        id: generateId('tsk'),
        completed: false,
        column: 'To Do',
      })),
    };
    setCampaigns((prev) => [copy, ...prev]);
    logActivity(
      'campaign_created',
      'Campaign diduplikasi',
      `Salinan "${copy.name}" ditambahkan ke daftar Draft.`
    );
    showToast({
      type: 'success',
      title: 'Campaign berhasil diduplikasi',
    });
  };

  const saveStrategy = (strategy: StrategyOutput) => {
    setStrategies((prev) => {
      const exists = prev.some((s) => s.id === strategy.id);
      if (exists) {
        return prev.map((s) =>
          s.id === strategy.id ? { ...strategy, updatedAt: new Date().toISOString() } : s
        );
      }
      return [strategy, ...prev];
    });
    logActivity(
      'strategy_updated',
      'Strategi campaign disimpan',
      `"${strategy.title}" diperbarui di Campaign Strategy Studio.`
    );
  };

  const deleteStrategy = (id: string) => {
    setStrategies((prev) => prev.filter((s) => s.id !== id));
  };

  const addCompetitor = (comp: CompetitorProfile) => {
    setCompetitors((prev) => [comp, ...prev]);
    logActivity(
      'competitor_added',
      'Kompetitor baru ditambahkan',
      `Profil ${comp.brandName} ditambahkan ke daftar riset.`
    );
  };

  const updateCompetitor = (id: string, patch: Partial<CompetitorProfile>) => {
    setCompetitors((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, ...patch, updatedAt: new Date().toISOString() } : c
      )
    );
  };

  const deleteCompetitor = (id: string) => {
    setCompetitors((prev) => prev.filter((c) => c.id !== id));
  };

  const saveEvaluation = (record: EvaluationRecord) => {
    setEvaluations((prev) => {
      const exists = prev.some((e) => e.id === record.id);
      if (exists) {
        return prev.map((e) => (e.id === record.id ? record : e));
      }
      return [record, ...prev];
    });
    logActivity(
      'evaluation_completed',
      'Evaluasi campaign disimpan',
      `Evaluasi performa "${record.campaignName}" (${record.input.periodLabel}) dicatat.`
    );
  };

  const deleteEvaluation = (id: string) => {
    setEvaluations((prev) => prev.filter((e) => e.id !== id));
  };

  const resetDemoData = () => {
    setCampaigns(initialCampaigns);
    setStrategies(initialStrategies);
    setCompetitors(initialCompetitors);
    setEvaluations(initialEvaluations);
    setActivities(initialActivities);
    setUser(defaultUser);
    setWorkspace(defaultWorkspace);
    showToast({
      type: 'success',
      title: 'Data demo dipulihkan',
      description: 'Seluruh data awal SEGMA.AI telah dikembalikan.',
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigateTo,
        isAuthenticated,
        loginDemo,
        registerDemo,
        logout,
        user,
        updateUser,
        updateProfileAvatar,
        workspace,
        updateWorkspace,
        campaigns,
        addCampaign,
        updateCampaign,
        deleteCampaign,
        duplicateCampaign,
        strategies,
        saveStrategy,
        deleteStrategy,
        competitors,
        addCompetitor,
        updateCompetitor,
        deleteCompetitor,
        evaluations,
        saveEvaluation,
        deleteEvaluation,
        activities,
        logActivity,
        supportTickets,
        addSupportTicket,
        feedbackItems,
        addFeedbackItem,
        logoutConfirmOpen,
        openLogoutConfirm,
        closeLogoutConfirm,
        toasts,
        showToast,
        dismissToast,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
