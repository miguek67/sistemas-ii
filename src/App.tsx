import { useState } from 'react';
import { AppView, BlockId } from './types';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/common/Navbar';
import { DashboardView } from './components/dashboard/DashboardView';
import { TestModeView } from './components/test/TestModeView';
import { ReliabilityWorkshopView } from './components/reliability/ReliabilityWorkshopView';
import { SchematicsView } from './components/schematics/SchematicsView';
import { DevelopmentBankView } from './components/development/DevelopmentBankView';

function AppShell() {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [testBlock, setTestBlock] = useState<BlockId | 'all'>('all');
  const [testOnlyWrong, setTestOnlyWrong] = useState<boolean>(false);
  const [autoStartSignal, setAutoStartSignal] = useState<number>(0);

  const handleStartTestBlock = (block: BlockId | 'all', onlyWrong = false) => {
    setTestBlock(block);
    setTestOnlyWrong(onlyWrong);
    setAutoStartSignal((n) => n + 1);
    setActiveView('test');
  };

  const handleNavigate = (view: AppView) => {
    if (view === 'test') {
      setAutoStartSignal(0);
      setTestOnlyWrong(false);
    }
    setActiveView(view);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onStartWrongReview={() => handleStartTestBlock('all', true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeView === 'dashboard' && (
          <DashboardView
            onStartTestBlock={handleStartTestBlock}
            onNavigate={handleNavigate}
          />
        )}
        {activeView === 'test' && (
          <TestModeView
            initialBlock={testBlock}
            initialOnlyWrong={testOnlyWrong}
            autoStartSignal={autoStartSignal}
          />
        )}
        {activeView === 'reliability' && <ReliabilityWorkshopView />}
        {activeView === 'schematics' && <SchematicsView />}
        {activeView === 'development' && <DevelopmentBankView />}
      </main>

      <footer className="border-t border-slate-200 bg-white/70 py-4 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:bg-slate-950 dark:text-slate-400">
        Sistemas II · Segundo Parcial — Ingeniería Aeroespacial · Aplicación 100% estática con
        persistencia en <code className="font-mono">localStorage</code>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}
