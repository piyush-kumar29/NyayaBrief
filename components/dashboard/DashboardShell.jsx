"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FolderArchive,
  Upload,
  Search,
  CalendarClock,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { CourtroomGateTransition } from "./CourtroomGateTransition";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { getUiCopy } from "@/lib/i18n";
import { useReadingLanguage } from "@/context/LanguageContext";

const CommandSearchModal = dynamic(
  () => import("./CommandSearchModal").then((mod) => mod.CommandSearchModal),
  { ssr: false }
);

const UploadJudgmentModal = dynamic(
  () => import("./UploadJudgmentModal").then((mod) => mod.UploadJudgmentModal),
  { ssr: false }
);

const NAV_ITEMS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "vault", label: "Judgment Vault", icon: FolderArchive },
  { key: "upload", label: "Upload & Analyze", icon: Upload },
  { key: "precedents", label: "Precedent Search", icon: Search },
  { key: "docket", label: "Hearing Docket", icon: CalendarClock },
];

/**
 * @param {Object} props
 * @param {string} props.activeNav
 * @param {(key: string) => void} [props.onSelectNav]
 * @param {any[]} props.judgments
 * @param {any[]} props.hearings
 * @param {(judgment: any) => void} [props.onAddJudgment]
 * @param {any} [props.user]
 * @param {any} props.children
 * @param {string} [props.pageTitle]
 */
export function DashboardShell({
  activeNav,
  onSelectNav,
  judgments,
  hearings,
  onAddJudgment,
  user: initialUser,
  children,
  pageTitle = "Judicial Chamber Workspace",
}) {
  const router = useRouter();
  const { language } = useReadingLanguage();
  const t = getUiCopy(language).dashboard;
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [fetchedUser, setFetchedUser] = useState(/** @type {any} */ (null));
  const [loggingOut, setLoggingOut] = useState(false);
  const [gateOpening, setGateOpening] = useState(false);

  const user = initialUser ?? fetchedUser;

  useEffect(() => {
    if (initialUser) return;
    let active = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.user) setFetchedUser(data.user);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [initialUser]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const handleNavClick = (key) => {
    setMobileMenuOpen(false);
    if (key === "upload") {
      setUploadOpen(true);
      return;
    }
    if (onSelectNav) {
      onSelectNav(key);
    }
  };

  const roleBadgeStyle = (role) => {
    if (role === "Admin") {
      return "bg-[#E87A00] text-[#06272B] font-semibold";
    }
    if (role === "Court Official") {
      return "bg-[#F2B863] text-[#06272B] font-semibold";
    }
    return "bg-[#F2B863]/20 text-[#F2B863] border border-[#F2B863]/30";
  };

  const navLabelMap = {
    overview: t.navOverview,
    vault: t.navVault,
    upload: t.navUpload,
    precedents: t.navPrecedents,
    docket: t.navDocket,
  };

  const renderUserCard = (isCollapsed) => {
    if (!user) return null;

    if (isCollapsed) {
      return (
        <div className="px-2.5 pt-3 border-t border-[#F2B863]/15 flex flex-col items-center gap-2">
          <span
            title={`${user.name} (${user.role})`}
            className="w-8 h-8 rounded-full bg-[#F2B863] text-[#06272B] font-mono text-xs font-semibold flex items-center justify-center"
          >
            {user.name.slice(0, 1).toUpperCase()}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title={t.logout}
            className="p-2 text-[#F2B863]/70 hover:text-[#E87A00] rounded-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      );
    }

    return (
      <div className="mx-3 p-3.5 bg-[#F2B863]/[0.08] border border-[#F2B863]/20 rounded-sm space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${roleBadgeStyle(
              user.role
            )}`}
          >
            {user.role}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F2B863]/70 hover:text-[#E87A00] transition-colors cursor-pointer"
          >
            <LogOut className="w-3 h-3" />
            <span>{loggingOut ? t.exiting : t.logout}</span>
          </button>
        </div>
        <div>
          <p className="text-xs font-medium text-[#F2B863] truncate">
            {user.name}
          </p>
          <p className="font-mono text-[10px] text-[#F2B863]/65 truncate mt-0.5">
            {user.email}
          </p>
        </div>
      </div>
    );
  };

  const renderNavItems = (isCollapsed) => (
    <nav className="px-2.5 space-y-1 flex-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeNav === item.key;
        const label = navLabelMap[item.key] || item.label;

        if (!onSelectNav && item.key !== "upload") {
          return (
            <Link
              key={item.key}
              href={`/dashboard?tab=${item.key}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors ${
                isActive
                  ? "text-[#06272B]"
                  : "text-[#F2B863]/75 hover:text-[#F2B863] hover:bg-[#F2B863]/10"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 bg-[#F2B863] rounded-sm -z-0"
                />
              )}
              <Icon className="w-4 h-4 relative z-10 shrink-0" />
              {!isCollapsed && (
                <span className="relative z-10 truncate font-medium">
                  {label}
                </span>
              )}
            </Link>
          );
        }

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => handleNavClick(item.key)}
            className={`w-full relative flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors text-left cursor-pointer ${
              isActive
                ? "text-[#06272B]"
                : "text-[#F2B863]/75 hover:text-[#F2B863] hover:bg-[#F2B863]/10"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="sidebar-active-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 bg-[#F2B863] rounded-sm -z-0"
              />
            )}
            <Icon className="w-4 h-4 relative z-10 shrink-0" />
            {!isCollapsed && (
              <span className="relative z-10 truncate font-medium">
                {label}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F2B863] text-[#06272B] relative overflow-x-clip">
      <CourtroomGateTransition
        role={user?.role}
        onOpeningStateChange={setGateOpening}
      />
      <motion.div
        initial={false}
        animate={
          gateOpening
            ? { scale: [0.96, 1], opacity: [0.45, 1] }
            : { scale: 1, opacity: 1 }
        }
        style={gateOpening ? undefined : { transform: "none" }}
        transition={{ delay: 0.24, duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
        className="min-h-screen flex"
      >
        <aside
          className={`hidden lg:flex flex-col bg-[#06272B] text-[#F2B863] shrink-0 transition-[width] duration-200 sticky top-0 h-screen ${
            collapsed ? "w-[68px]" : "w-64"
          }`}
        >
          <div className="h-16 px-4 border-b border-[#F2B863]/15 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-full bg-[#F2B863] text-[#06272B] flex items-center justify-center font-mono text-xs font-semibold shrink-0">
                N
              </span>
              {!collapsed && (
                <span className="font-light text-lg tracking-tight text-[#F2B863] truncate">
                  NyayaBrief
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="p-1.5 text-[#F2B863]/70 hover:text-[#F2B863] rounded-sm cursor-pointer"
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="py-5 flex-1 flex flex-col justify-between overflow-y-auto">
            <div>
              {!collapsed && (
                <p className="px-5 mb-2.5 font-mono text-[10px] uppercase tracking-widest text-[#F2B863]/55">
                  {t.chamberModules}
                </p>
              )}
              {renderNavItems(collapsed)}
            </div>

            {renderUserCard(collapsed)}
          </div>
        </aside>

        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden bg-[#06272B]/65 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className="w-64 h-full bg-[#06272B] text-[#F2B863] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-16 px-4 border-b border-[#F2B863]/15 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#F2B863] text-[#06272B] flex items-center justify-center font-mono text-xs font-semibold">
                    N
                  </span>
                  <span className="font-light text-lg text-[#F2B863]">
                    NyayaBrief
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-[#F2B863]/75 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="py-5 flex-1 flex flex-col justify-between">
                {renderNavItems(false)}
                {renderUserCard(false)}
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 h-16 bg-[#F2B863]/90 backdrop-blur-md editorial-border-b px-4 sm:px-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 bg-[#F7D294] editorial-border rounded-sm text-[#06272B] cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4" />
              </button>
              <h1 className="font-light text-xl sm:text-2xl tracking-tight text-[#06272B] truncate">
                {pageTitle}
              </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div>
                <LanguageSwitcher
                  layoutIdPrefix="dash-lang"
                  variant="light"
                  compact
                />
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2.5 px-3.5 py-2 bg-[#F7D294] editorial-border rounded-full text-xs text-[#06272B]/80 hover:text-[#06272B] transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.searchBtnPlaceholder}</span>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 bg-[#F2B863] editorial-border rounded text-[#06272B]">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E87A00] text-[#06272B] text-xs font-semibold hover:bg-[#d56f00] transition-colors shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.uploadBtn}</span>
                <span className="sm:hidden">{t.uploadBtnShort}</span>
              </button>
            </div>
          </header>

          <main className="flex-1">{children}</main>
        </div>

        <CommandSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          judgments={judgments}
          hearings={hearings}
        />
        <UploadJudgmentModal
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
          onCreateJudgment={(newJ) => {
            onAddJudgment?.(newJ);
          }}
        />
      </motion.div>
    </div>
  );
}
