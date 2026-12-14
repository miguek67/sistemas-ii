import { useState } from 'react';
import { Activity, Cpu } from 'lucide-react';
import { ReliabilityExercisesTab } from './ReliabilityExercisesTab';
import { EbhaInteractiveTab } from './EbhaInteractiveTab';

export function ReliabilityWorkshopView() {
  const [activeTab, setActiveTab] = useState<'reliability' | 'ebha'>('reliability');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Taller Práctico de Fiabilidad y Actuador EBHA
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Entrenamiento de ejercicios numéricos (CA vs CC, fallo latente P = λT/2) y análisis
            funcional/FTA/RBD del EBHA
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setActiveTab('reliability')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'reliability'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>A. Fiabilidad (CA / CC / Latente)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ebha')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === 'ebha'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>B. Actuador EBHA Interactivo</span>
          </button>
        </div>
      </div>

      {activeTab === 'reliability' ? <ReliabilityExercisesTab /> : <EbhaInteractiveTab />}
    </div>
  );
}
