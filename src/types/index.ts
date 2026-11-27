export type AppPage =
  | 'landing'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'strategy'
  | 'campaigns'
  | 'competitors'
  | 'evaluation'
  | 'settings'
  | 'profile'
  | 'help'
  | 'faq'
  | 'support'
  | 'feedback';

export type CampaignObjective =
  | 'Brand Awareness'
  | 'Engagement'
  | 'Lead Generation'
  | 'Sales Conversion'
  | 'Product Launch'
  | 'Community Building'
  | 'Traffic Generation';

export type CampaignStatus =
  | 'Draft'
  | 'Planned'
  | 'In Progress'
  | 'Under Review'
  | 'Completed'
  | 'Archived';

export type KanbanColumn = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export type ToneOfVoice =
  | 'Professional'
  | 'Friendly'
  | 'Educational'
  | 'Entertaining'
  | 'Inspirational'
  | 'Persuasive'
  | 'Casual';

export type MarketingChannel =
  | 'Instagram'
  | 'TikTok'
  | 'YouTube'
  | 'Facebook'
  | 'X'
  | 'LinkedIn'
  | 'Website'
  | 'Email Marketing'
  | 'Offline Activation';

export interface CampaignTask {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  column: KanbanColumn;
  completed: boolean;
}

export interface Campaign {
  id: string;
  name: string;
  brand: string;
  projectName: string;
  objective: CampaignObjective;
  status: CampaignStatus;
  progress: number;
  startDate: string;
  endDate: string;
  budget: number;
  teamMembers: string[];
  leadMember: string;
  channels: MarketingChannel[];
  description: string;
  notes: string;
  strategyId?: string;
  tasks: CampaignTask[];
  isSample?: boolean;
  createdAt: string;
}

export interface StrategyInput {
  campaignName: string;
  brandName: string;
  industry: string;
  productOrService: string;
  description: string;
  objective: CampaignObjective;
  duration: string;
  budget: number;
  targetAge: string;
  gender: string;
  location: string;
  characteristics: string[];
  interests: string;
  painPoints: string;
  needs: string;
  behavior: string;
  mainMessage: string;
  toneOfVoice: ToneOfVoice;
  keyPoints: string;
  desiredPerception: string;
  campaignTheme: string;
  competitorReferences: string;
  channels: MarketingChannel[];
  templateId: string;
}

export interface StrategyOutput {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  input: StrategyInput;
  sections: {
    overview: string;
    objectives: string;
    audiencePersona: string;
    mainCommunicationMessage: string;
    campaignPositioning: string;
    contentPillars: string[];
    channelStrategy: { channel: MarketingChannel; role: string; priority: number }[];
    contentFormats: string[];
    timeline: { phase: string; duration: string; focus: string }[];
    suggestedKpis: { metric: string; target: string }[];
    budgetAllocation: { category: string; percentage: number; amount: number }[];
    checklist: { id: string; item: string; done: boolean }[];
  };
}

export interface StrategyTemplate {
  id: string;
  name: string;
  objective: CampaignObjective;
  tagline: string;
  recommendedDuration: string;
  recommendedChannels: MarketingChannel[];
  defaultPillars: string[];
  defaultFormats: string[];
  budgetSplit: { category: string; percentage: number }[];
  kpiTargets: { metric: string; target: string }[];
}

export interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface CompetitorProfile {
  id: string;
  brandName: string;
  website: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  industry: string;
  description: string;
  mainProducts: string;
  targetAudience: string;
  brandPositioning: string;
  communicationStyle: string;
  contentPillars: string[];
  socialPlatforms: MarketingChannel[];
  contentFormats: string[];
  marketingActivities: string;
  productDifferentiation: string;
  swot: SwotData;
  isSample?: boolean;
  updatedAt: string;
}

export interface PerformanceInput {
  impressions: number;
  reach: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  clicks: number;
  leads: number;
  conversions: number;
  revenue: number;
  adSpend: number;
  periodLabel: string;
}

export interface CalculatedMetrics {
  totalInteractions: number;
  engagementRate: number | null;
  engagementRateNote?: string;
  ctr: number | null;
  ctrNote?: string;
  cpc: number | null;
  cpcNote?: string;
  cpm: number | null;
  cpmNote?: string;
  conversionRate: number | null;
  conversionRateNote?: string;
  roas: number | null;
  roasNote?: string;
  roi: number | null;
  roiNote?: string;
}

export interface RuleBasedEvaluationSummary {
  objectiveAchievement: string;
  engagementPerformance: string;
  reachPerformance: string;
  conversionPerformance: string;
  budgetEfficiency: string;
  keyFindings: string[];
  improvementOpportunities: string[];
  recommendations: string[];
}

export interface EvaluationRecord {
  id: string;
  campaignId: string;
  campaignName: string;
  evaluatedAt: string;
  dateRange: '7d' | '30d' | 'all';
  input: PerformanceInput;
  metrics: CalculatedMetrics;
  summary: RuleBasedEvaluationSummary;
  isSample?: boolean;
}

export interface ActivityLog {
  id: string;
  type: 'campaign_created' | 'strategy_updated' | 'competitor_added' | 'evaluation_completed';
  title: string;
  detail: string;
  timestamp: string;
}

export interface UserProfile {
  fullName: string;
  username: string;
  email: string;
  bio: string;
  jobTitle: string;
  companyName: string;
  website: string;
  avatarColor: string;
  avatarDataUrl?: string | null;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: 'Normal' | 'Tinggi';
  message: string;
  createdAt: string;
  status: 'Terkirim' | 'Ditinjau';
}

export interface FeedbackItem {
  id: string;
  rating: number;
  category: string;
  message: string;
  createdAt: string;
}

export interface WorkspaceSettings {
  workspaceName: string;
  workspaceType: 'Agensi Digital' | 'Tim In-House Brand' | 'Konsultan Independen' | 'UMKM / Bisnis';
  defaultCurrency: 'IDR';
  language: 'Bahasa Indonesia';
  emailNotifications: boolean;
  deadlineReminders: boolean;
  compactMode: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
}
