import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ToastContainer } from './components/common/ToastContainer';
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage, RegisterPage } from './pages/auth/AuthPages';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { StrategyStudioPage } from './pages/strategy/StrategyStudioPage';
import { CampaignManagementPage } from './pages/campaigns/CampaignManagementPage';
import { CompetitorResearchPage } from './pages/competitors/CompetitorResearchPage';
import { CampaignEvaluationPage } from './pages/evaluation/CampaignEvaluationPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import {
  ContactSupportPage,
  FaqPage,
  FeedbackPage,
  HelpCenterPage,
} from './pages/help/SupportPages';

function AppRouter() {
  const { currentPage } = useApp();

  switch (currentPage) {
    case 'landing':
      return <LandingPage />;
    case 'login':
      return <LoginPage />;
    case 'register':
      return <RegisterPage />;
    case 'dashboard':
      return <DashboardHome />;
    case 'strategy':
      return <StrategyStudioPage />;
    case 'campaigns':
      return <CampaignManagementPage />;
    case 'competitors':
      return <CompetitorResearchPage />;
    case 'evaluation':
      return <CampaignEvaluationPage />;
    case 'settings':
      return <SettingsPage />;
    case 'profile':
      return <ProfilePage />;
    case 'help':
      return <HelpCenterPage />;
    case 'faq':
      return <FaqPage />;
    case 'support':
      return <ContactSupportPage />;
    case 'feedback':
      return <FeedbackPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
      <ToastContainer />
    </AppProvider>
  );
}
