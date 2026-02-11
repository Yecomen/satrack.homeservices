export type Language = 'es' | 'en';

export type Screen = 'landing' | 'quiz' | 'results' | 'audit' | 'thankyou';

export type QuestionId = 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6';

export type OperatorProfile =
'ruta-first' |
'tech-constraint' |
'tool-dependent' |
'reactive-survivor' |
'balanced';

export interface Option {
  value: string;
  label: {
    es: string;
    en: string;
  };
  scoreWeight: number; // 1-5 scale impact
  profileWeight?: OperatorProfile;
}

export interface Question {
  id: QuestionId;
  text: {
    es: string;
    en: string;
  };
  options: Option[];
}

export interface QuizResult {
  score: number; // 1.0 to 5.0
  profile: OperatorProfile;
  quickWins: {
    es: string[];
    en: string[];
  };
}

export interface AuditData {
  file: File | null;
  hideNames: boolean;
  contact: string;
  trade: string;
  teamSize: string;
}

export interface AppState {
  currentScreen: Screen;
  language: Language;
  answers: Record<QuestionId, string>;
  auditData?: AuditData;
  cid: string;
}