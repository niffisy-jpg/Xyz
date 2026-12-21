import { BookOpen, BarChart3, ClipboardCheck, LayoutGrid, Wrench, UserCircle2, Filter, Sparkles } from 'lucide-react';
import type { AppView, StudentProfile } from '../types/study';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  activeProfile: StudentProfile;
  onOpenProfiles: () => void;
  onOpenExcluded: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'dashboard', label: 'ภาพรวม', icon: LayoutGrid },
  { id: 'subjects', label: 'รายวิชา', icon: BookOpen },
  { id: 'exam', label: 'สอบจำลอง', icon: ClipboardCheck },
  { id: 'tools', label: 'เครื่องมือ', icon: Wrench },
  { id: 'analytics', label: 'วิเคราะห์ผล', icon: BarChart3 },
  { id: 'cheatsheet', label: 'สรุปด่วน', icon: Sparkles },
];

export function TopBar({
  activeView,
  onSelectView,
  activeProfile,
  onOpenProfiles,
  onOpenExcluded,
}: TopBarProps) {
  return (
    <header className="app-topbar sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('dashboard')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16324f] rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#16324f] text-sm font-bold text-white font-display tracking-tight">
            603
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight text-slate-900">
              ติวกลางภาค ม.6/603
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block mt-0.5">
              Zero to Hero Study Studio
            </span>
          </span>
        </button>

        {/* Center: Primary Navigation */}
        <nav aria-label="เมนูหลัก" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-slate-100 text-[#16324f] font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenExcluded}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 transition-colors"
            title="ดูรายชื่อวิชาที่ตัดออก (ไม่ใช่ห้อง 603)"
          >
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            ตัดออก 10 วิชา
          </button>
          <button
            type="button"
            onClick={onOpenProfiles}
            aria-label={`จัดการโปรไฟล์นักเรียน: ${activeProfile.name}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors"
          >
            <UserCircle2 className="h-4 w-4 text-[#16324f]" aria-hidden="true" />
            <span className="max-w-[110px] truncate">{activeProfile.name}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <nav
        aria-label="เมนูหลักมือถือ"
        className="flex lg:hidden items-center gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 hide-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                isActive ? 'bg-[#16324f] text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
