import {
  Activity,
  BookOpenCheck,
  CheckSquare,
  Cpu,
  GitBranch,
  LayoutDashboard,
  Moon,
  Plane,
  Sun,
} from 'lucide-react';
import { AppView } from '../../types';
import { useProgress } from '../../context/ProgressContext';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onStartWrongReview: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'test', label: 'Modo Test', icon: CheckSquare },
  { id: 'reliability', label: 'Fiabilidad & EBHA', icon: Activity },
  { id: 'schematics', label: 'Esquemas', icon: GitBranch },
  { id: 'development', label: 'Desarrollo', icon: BookOpenCheck },
];

export function Navbar({ activeView, onNavigate, onStartWrongReview }: NavbarProps) {
  const { state, toggleDarkMode, wrongQuestionIds } = useProgress();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm shadow-sky-600/20 transition-transform group-hover:scale-105">
            <Plane className="h-5 w-5" />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                Sistemas II
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                2º PARCIAL
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Ingeniería Aeroespacial · ATA 24/27/28/6X-7X
            </p>
          </div>
        </button>

        <nav className="flex items-center gap-1 overflow-x-auto py-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {wrongQuestionIds.length > 0 && (
            <button
              type="button"
              onClick={onStartWrongReview}
              title="Repasar preguntas falladas"
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950"
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>Fallos: {wrongQuestionIds.length}</span>
            </button>
          )}
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Cambiar tema claro u oscuro"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
