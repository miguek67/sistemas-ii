import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  BlockId,
  EssayProgressRecord,
  EssayStatus,
  TestQuestion,
  UserProgressState,
} from '../types';
import { ALL_TEST_QUESTIONS } from '../data/tests';

const STORAGE_KEY = 'sistemas2_progress_v1';

const DEFAULT_STATE: UserProgressState = {
  darkMode: true,
  questionHistory: {},
  streak: 0,
  bestStreak: 0,
  devProgress: {},
  schematicScores: {},
  reliabilityCompleted: [],
  ebhaZonesInspected: [],
};

interface BlockStats {
  total: number;
  attempted: number;
  correctAttempts: number;
  totalAttempts: number;
  accuracy: number;
  wrongCount: number;
}

interface ProgressContextValue {
  state: UserProgressState;
  toggleDarkMode: () => void;
  recordTestAnswer: (questionId: string, isCorrect: boolean) => void;
  markReliabilityCompleted: (exerciseId: string) => void;
  markEbhaZoneInspected: (zoneId: string) => void;
  updateSchematicScore: (kind: 'electrical' | 'fuel', scorePct: number) => void;
  updateDevDraft: (essayId: string, draft: string) => void;
  toggleDevChecklistPoint: (essayId: string, pointId: string) => void;
  setDevStatus: (essayId: string, status: EssayStatus) => void;
  resetAllProgress: () => void;
  wrongQuestionIds: string[];
  getBlockStats: (blockId: BlockId) => BlockStats;
  globalStats: {
    totalQuestions: number;
    attemptedQuestions: number;
    accuracy: number;
    wrongCount: number;
  };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadInitialState(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      questionHistory: parsed.questionHistory ?? {},
      devProgress: parsed.devProgress ?? {},
      schematicScores: parsed.schematicScores ?? {},
      reliabilityCompleted: Array.isArray(parsed.reliabilityCompleted)
        ? parsed.reliabilityCompleted
        : [],
      ebhaZonesInspected: Array.isArray(parsed.ebhaZonesInspected)
        ? parsed.ebhaZonesInspected
        : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.darkMode]);

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const recordTestAnswer = (questionId: string, isCorrect: boolean) => {
    setState((prev) => {
      const existing = prev.questionHistory[questionId] ?? {
        attempts: 0,
        correctCount: 0,
        lastWrong: false,
        lastAnsweredAt: 0,
      };
      const nextStreak = isCorrect ? prev.streak + 1 : 0;
      return {
        ...prev,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        questionHistory: {
          ...prev.questionHistory,
          [questionId]: {
            attempts: existing.attempts + 1,
            correctCount: existing.correctCount + (isCorrect ? 1 : 0),
            lastWrong: !isCorrect,
            lastAnsweredAt: Date.now(),
          },
        },
      };
    });
  };

  const markReliabilityCompleted = (exerciseId: string) => {
    setState((prev) => {
      if (prev.reliabilityCompleted.includes(exerciseId)) return prev;
      return {
        ...prev,
        reliabilityCompleted: [...prev.reliabilityCompleted, exerciseId],
      };
    });
  };

  const markEbhaZoneInspected = (zoneId: string) => {
    setState((prev) => {
      if (prev.ebhaZonesInspected.includes(zoneId)) return prev;
      return {
        ...prev,
        ebhaZonesInspected: [...prev.ebhaZonesInspected, zoneId],
      };
    });
  };

  const updateSchematicScore = (kind: 'electrical' | 'fuel', scorePct: number) => {
    setState((prev) => {
      const key = kind === 'electrical' ? 'electricalBest' : 'fuelBest';
      const current = prev.schematicScores[key] ?? 0;
      if (scorePct <= current) return prev;
      return {
        ...prev,
        schematicScores: {
          ...prev.schematicScores,
          [key]: scorePct,
        },
      };
    });
  };

  const updateEssayRecord = (
    essayId: string,
    updater: (cur: EssayProgressRecord) => EssayProgressRecord
  ) => {
    setState((prev) => {
      const current: EssayProgressRecord = prev.devProgress[essayId] ?? {
        status: 'pending',
        draft: '',
        checkedPoints: [],
      };
      return {
        ...prev,
        devProgress: {
          ...prev.devProgress,
          [essayId]: updater(current),
        },
      };
    });
  };

  const updateDevDraft = (essayId: string, draft: string) => {
    updateEssayRecord(essayId, (cur) => ({ ...cur, draft }));
  };

  const toggleDevChecklistPoint = (essayId: string, pointId: string) => {
    updateEssayRecord(essayId, (cur) => {
      const exists = cur.checkedPoints.includes(pointId);
      const nextPoints = exists
        ? cur.checkedPoints.filter((p) => p !== pointId)
        : [...cur.checkedPoints, pointId];
      return { ...cur, checkedPoints: nextPoints };
    });
  };

  const setDevStatus = (essayId: string, status: EssayStatus) => {
    updateEssayRecord(essayId, (cur) => ({ ...cur, status }));
  };

  const resetAllProgress = () => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      darkMode: prev.darkMode,
    }));
  };

  const wrongQuestionIds = useMemo(() => {
    return Object.entries(state.questionHistory)
      .filter(([, rec]) => rec.lastWrong)
      .map(([id]) => id);
  }, [state.questionHistory]);

  const questionsByBlock = useMemo(() => {
    const map: Record<BlockId, TestQuestion[]> = {
      ata24: [],
      ata28: [],
      ata27: [],
      ata6x7x: [],
      general: [],
    };
    for (const q of ALL_TEST_QUESTIONS) {
      map[q.block].push(q);
    }
    return map;
  }, []);

  const getBlockStats = (blockId: BlockId): BlockStats => {
    const list = questionsByBlock[blockId];
    let attempted = 0;
    let correctAttempts = 0;
    let totalAttempts = 0;
    let wrongCount = 0;

    for (const q of list) {
      const rec = state.questionHistory[q.id];
      if (rec && rec.attempts > 0) {
        attempted += 1;
        correctAttempts += rec.correctCount;
        totalAttempts += rec.attempts;
        if (rec.lastWrong) wrongCount += 1;
      }
    }

    return {
      total: list.length,
      attempted,
      correctAttempts,
      totalAttempts,
      accuracy: totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0,
      wrongCount,
    };
  };

  const globalStats = useMemo(() => {
    let attemptedQuestions = 0;
    let correctAttempts = 0;
    let totalAttempts = 0;

    for (const q of ALL_TEST_QUESTIONS) {
      const rec = state.questionHistory[q.id];
      if (rec && rec.attempts > 0) {
        attemptedQuestions += 1;
        correctAttempts += rec.correctCount;
        totalAttempts += rec.attempts;
      }
    }

    return {
      totalQuestions: ALL_TEST_QUESTIONS.length,
      attemptedQuestions,
      accuracy: totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0,
      wrongCount: wrongQuestionIds.length,
    };
  }, [state.questionHistory, wrongQuestionIds.length]);

  const value: ProgressContextValue = {
    state,
    toggleDarkMode,
    recordTestAnswer,
    markReliabilityCompleted,
    markEbhaZoneInspected,
    updateSchematicScore,
    updateDevDraft,
    toggleDevChecklistPoint,
    setDevStatus,
    resetAllProgress,
    wrongQuestionIds,
    getBlockStats,
    globalStats,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
