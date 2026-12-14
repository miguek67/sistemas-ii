export type BlockId = 'ata24' | 'ata28' | 'ata27' | 'ata6x7x' | 'general';

export type AppView = 'dashboard' | 'test' | 'reliability' | 'schematics' | 'development';

export interface BlockMeta {
  id: BlockId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accentHex: string;
  badgeClasses: string;
  barClasses: string;
  borderClasses: string;
  syllabusHighlights: string[];
}

export interface TestQuestion {
  id: string;
  block: BlockId;
  topic: string;
  difficulty: 'media' | 'alta' | 'trampa';
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  trapBreakdown: [string, string, string, string];
  reference: string;
}

export interface ReliabilityQuestionCheck {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface ReliabilityExercise {
  id: string;
  title: string;
  subtitle: string;
  block: BlockId;
  scenario: string;
  components: {
    code: string;
    name: string;
    role: string;
    lambdaPerFh: number;
  }[];
  openCircuitAnalysis: {
    topology: 'Serie' | 'Paralelo' | 'Mixto (Serie + Paralelo)';
    effect: string;
    formulaTex: string;
    notes: string;
  };
  shortCircuitAnalysis: {
    topology: 'Serie' | 'Paralelo' | 'Mixto (Serie + Paralelo)';
    effect: string;
    formulaTex: string;
    notes: string;
  };
  latentFailureFormulaTex: string;
  latentFailureExplanation: string;
  defaultParams: {
    lambda1: number; // 1e-5 or 1e-4 /FH
    lambda2: number;
    flightTimeHours: number; // t
    checkIntervalHours: number; // T
  };
  checks: ReliabilityQuestionCheck[];
}

export interface EbhaComponentInfo {
  id: string;
  name: string;
  shortLabel: string;
  role: string;
  activeModes: ('normal' | 'eha-backup' | 'damping')[];
  failureEffect: string;
  examNote: string;
}

export interface SchematicNode {
  id: string;
  number: number;
  label: string;
  category: string;
  description: string;
  examTip: string;
}

export interface DevelopmentSection {
  heading: string;
  body: string;
  formulaTex?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface DevelopmentQuestion {
  id: string;
  block: BlockId;
  title: string;
  prompt: string;
  estimatedMinutes: number;
  modelAnswerSections: DevelopmentSection[];
  mandatoryChecklist: string[];
  examTips: string;
}

export interface QuestionAttemptRecord {
  attempts: number;
  correctCount: number;
  lastWrong: boolean;
  lastAnsweredAt: number;
}

export type EssayStatus = 'pending' | 'review' | 'mastered';

export interface EssayProgressRecord {
  status: EssayStatus;
  draft: string;
  checkedPoints: string[];
}

export interface UserProgressState {
  darkMode: boolean;
  questionHistory: Record<string, QuestionAttemptRecord>;
  streak: number;
  bestStreak: number;
  devProgress: Record<string, EssayProgressRecord>;
  schematicScores: {
    electricalBest?: number;
    fuelBest?: number;
  };
  reliabilityCompleted: string[];
  ebhaZonesInspected: string[];
}
