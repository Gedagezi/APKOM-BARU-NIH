import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  MessageSquare,
  Radar,
  Send,
  Settings,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AppPage } from '../../types';
import { Logo } from '../common/Logo';
import { UserAvatar } from '../common/UserAvatar';
import { ConfirmDialog } from '../common/Modal';

interface NavItem {
  id: AppPage;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortLabel: 'Beranda',
    icon: <LayoutDashboard className="w-4.5 h-4.5" />,
  },
  {
    id: 'strategy',
    label: 'Campaign Strategy',
    shortLabel: 'Strategi',
    icon: <Compass className="w-4.5 h-4.5" />,
  },
  {
    id: 'campaigns',
    label: 'Campaign Management',
    shortLabel: 'Campaign',
    icon: <FolderKanban className="w-4.5 h-4.5" />,
  },
  {
    id: 'competitors',
    label: 'Competitor Research',
    shortLabel: 'Kompetitor',
    icon: <Radar className="w-4.5 h-4.5" />,
  },
  {
    id: 'evaluation',
    label: 'Campaign Evaluation',
    shortLabel: 'Evaluasi',
    icon: <BarChart3 className="w-4.5 h-4.5" />,
  },
  {
    id: 'settings',
    label: 'Settings',
    shortLabel: 'Pengaturan',
    icon: <Settings className="w-4.5 h-4.5" />,
  },
];

interface DashboardLayoutProps {
  title: string;
  breadcrumb: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardLayout({
  title,
  breadcrumb,
  action,
  children,
}: DashboardLayoutProps) {
  const {
    currentPage,
    navigateTo,
    user,
    workspace,
    logout,
    logoutConfirmOpen,
    openLogoutConfirm,
    closeLogoutConfirm,
  } = useApp();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [accountMenuOpen]);

  const handleAccountNav = (page: AppPage) => {
    setAccountMenuOpen(false);
    setMobileMenuOpen(false);
    navigateTo(page);
  };

  return (
    <div className="min-h-screen bg-[#FDF7E6]/30 text-[#141544] flex">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col sticky top-0 h-screen bg-white border-r border-[#141544]/10 transition-all duration-200 shrink-0 ${
          collapsed ? 'w-[78px]' : 'w-[252px]'
        }`}
      >
        <div
          className={`flex items-center h-16 px-4 border-b border-[#141544]/10 ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          {!collapsed ? (
            <button
              type="button"
              onClick={() => navigateTo('landing')}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141544] rounded-lg"
              title="Kembali ke Beranda Publik"
            >
              <Logo size="sm" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigateTo('landing')}
              className="cursor-pointer"
              title="SEGMA.AI"
            >
              <div className="w-9 h-9 rounded-xl bg-[#141544] text-[#E9F960] font-bold text-sm flex items-center justify-center">
                S
              </div>
            </button>
          )}
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Ciutkan sidebar"
              className="p-1.5 rounded-lg text-[#141544]/55 hover:text-[#141544] hover:bg-[#141544]/5 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Lebarkan sidebar"
              className="p-1.5 rounded-lg text-[#141544]/55 hover:text-[#141544] hover:bg-[#141544]/5 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Menu Workspace">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                title={collapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#141544] text-white shadow-xs'
                    : 'text-[#141544]/75 hover:text-[#141544] hover:bg-[#FDF7E6]'
                } ${collapsed ? 'justify-center px-2' : ''}`}
              >
                <span className={active ? 'text-[#E9F960]' : 'text-[#141544]/70'}>
                  {item.icon}
                </span>
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom User Profile */}
        <div className="p-3 border-t border-[#141544]/10">
          {!collapsed ? (
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FDF7E6]/65 border border-[#141544]/10">
              <button
                type="button"
                onClick={() => navigateTo('profile')}
                className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                title="Buka My Profile"
              >
                <UserAvatar
                  name={user.fullName}
                  avatarDataUrl={user.avatarDataUrl}
                  avatarColor={user.avatarColor}
                  size="md"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#141544] truncate">
                    {user.fullName}
                  </p>
                  <p className="text-[11px] text-[#141544]/60 truncate">
                    {workspace.workspaceName}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={openLogoutConfirm}
                title="Log Out"
                aria-label="Keluar dari akun"
                className="p-1.5 rounded-lg text-[#141544]/55 hover:text-[#141544] hover:bg-white transition-colors cursor-pointer shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo('profile')}
                title={user.fullName}
                className="cursor-pointer rounded-full"
              >
                <UserAvatar
                  name={user.fullName}
                  avatarDataUrl={user.avatarDataUrl}
                  avatarColor={user.avatarColor}
                  size="md"
                />
              </button>
              <button
                type="button"
                onClick={openLogoutConfirm}
                title="Log Out"
                className="p-1.5 rounded-lg text-[#141544]/55 hover:text-[#141544] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with Account Dropdown */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 backdrop-blur-md border-b border-[#141544]/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="lg:hidden p-2 -ml-2 rounded-xl text-[#141544] hover:bg-[#FDF7E6] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-[#141544]/55">
                <span>SEGMA.AI</span>
                <span>/</span>
                <span className="text-[#141544]/85">{breadcrumb}</span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-[#141544] truncate">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {action && <div className="hidden sm:flex items-center">{action}</div>}

            {/* Account Dropdown Trigger */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
                aria-expanded={accountMenuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full border border-[#141544]/12 bg-white hover:bg-[#FDF7E6]/65 transition-all cursor-pointer"
              >
                <UserAvatar
                  name={user.fullName}
                  avatarDataUrl={user.avatarDataUrl}
                  avatarColor={user.avatarColor}
                  size="sm"
                />
                <span className="hidden sm:inline text-xs font-bold text-[#141544] max-w-[140px] truncate">
                  {user.fullName}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#141544]/65 transition-transform duration-150 ${
                    accountMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Compact Account Dropdown Menu */}
              {accountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-[#141544]/12 shadow-xl overflow-hidden z-50"
                >
                  {/* Account Information */}
                  <div className="p-3.5 bg-[#FDF7E6]/65 border-b border-[#141544]/10 flex items-center gap-3">
                    <UserAvatar
                      name={user.fullName}
                      avatarDataUrl={user.avatarDataUrl}
                      avatarColor={user.avatarColor}
                      size="md"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#141544] truncate">
                        {user.fullName}
                      </p>
                      <p className="text-[11px] text-[#141544]/65 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  {/* Navigation Menu */}
                  <div className="p-1.5 space-y-0.5">
                    {[
                      {
                        page: 'profile' as AppPage,
                        label: 'My Profile',
                        icon: <User className="w-4 h-4" />,
                      },
                      {
                        page: 'settings' as AppPage,
                        label: 'Account Settings',
                        icon: <Settings className="w-4 h-4" />,
                      },
                      {
                        page: 'help' as AppPage,
                        label: 'Help Center',
                        icon: <LifeBuoy className="w-4 h-4" />,
                      },
                      {
                        page: 'faq' as AppPage,
                        label: 'FAQ',
                        icon: <HelpCircle className="w-4 h-4" />,
                      },
                      {
                        page: 'support' as AppPage,
                        label: 'Contact Support',
                        icon: <MessageSquare className="w-4 h-4" />,
                      },
                      {
                        page: 'feedback' as AppPage,
                        label: 'Send Feedback',
                        icon: <Send className="w-4 h-4" />,
                      },
                    ].map((item) => {
                      const active = currentPage === item.page;
                      return (
                        <button
                          key={item.page}
                          type="button"
                          role="menuitem"
                          onClick={() => handleAccountNav(item.page)}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#E9F960] text-[#141544]'
                              : 'text-[#141544]/85 hover:bg-[#FDF7E6] hover:text-[#141544]'
                          }`}
                        >
                          <span className="text-[#141544]/75 shrink-0">
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Logout Action */}
                  <div className="p-1.5 border-t border-[#141544]/10">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        openLogoutConfirm();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 shrink-0" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Mobile Contextual Page Action */}
        {action && (
          <div className="sm:hidden px-4 pt-3 flex justify-end">{action}</div>
        )}

        {/* Viewport Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#141544]/40 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-white flex flex-col justify-between p-4 shadow-xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#141544]/10">
                <Logo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Tutup menu"
                  className="p-2 rounded-xl text-[#141544]/60 hover:bg-[#FDF7E6] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {navItems.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAccountNav(item.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141544] text-white'
                          : 'text-[#141544]/80 hover:bg-[#FDF7E6]'
                      }`}
                    >
                      <span className={active ? 'text-[#E9F960]' : 'text-[#141544]/70'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-4 pt-4 border-t border-[#141544]/10 space-y-1">
                <p className="px-3.5 pb-1 text-[11px] font-bold text-[#141544]/50">
                  Akun & Bantuan
                </p>
                {[
                  { id: 'profile' as AppPage, label: 'My Profile', icon: <User className="w-4 h-4" /> },
                  { id: 'help' as AppPage, label: 'Help Center', icon: <LifeBuoy className="w-4 h-4" /> },
                  { id: 'faq' as AppPage, label: 'FAQ', icon: <HelpCircle className="w-4 h-4" /> },
                  { id: 'support' as AppPage, label: 'Contact Support', icon: <MessageSquare className="w-4 h-4" /> },
                  { id: 'feedback' as AppPage, label: 'Send Feedback', icon: <Send className="w-4 h-4" /> },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleAccountNav(sub.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                      currentPage === sub.id
                        ? 'bg-[#E9F960] text-[#141544]'
                        : 'text-[#141544]/75 hover:bg-[#FDF7E6]'
                    }`}
                  >
                    {sub.icon}
                    <span>{sub.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#141544]/10 space-y-3">
              <button
                type="button"
                onClick={() => handleAccountNav('profile')}
                className="w-full flex items-center gap-3 px-2 text-left cursor-pointer"
              >
                <UserAvatar
                  name={user.fullName}
                  avatarDataUrl={user.avatarDataUrl}
                  avatarColor={user.avatarColor}
                  size="md"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#141544] truncate">{user.fullName}</p>
                  <p className="text-xs text-[#141544]/60 truncate">{user.email}</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLogoutConfirm();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red-200 text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation (Compact <= 56px) */}
      <nav
        aria-label="Navigasi cepat mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#141544]/10 grid grid-cols-5 px-1"
      >
        {navItems.slice(0, 5).map((item) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                active ? 'text-[#141544]' : 'text-[#141544]/55'
              }`}
            >
              <span
                className={`p-1 rounded-lg ${
                  active ? 'bg-[#E9F960] text-[#141544]' : ''
                }`}
              >
                {item.icon}
              </span>
              <span className="truncate max-w-full px-1">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Centralized Logout Confirmation Modal */}
      <ConfirmDialog
        open={logoutConfirmOpen}
        onClose={closeLogoutConfirm}
        onConfirm={logout}
        title="Konfirmasi Keluar"
        description="Apakah kamu yakin ingin keluar dari akun SEGMA.AI?"
        confirmLabel="Ya, Keluar"
        danger
      />
    </div>
  );
}
