export type QuestionType = 
  | 'fill_in_blank' 
  | 'matching' 
  | 'circle_shade'
  | 'exact_number'
  | 'nested';

export interface SubQuestion {
  id: string;
  label: string; // e.g., 'a', 'b', 'c'
  correctAnswer: string;
  studentAnswer?: string;
  isCorrect?: boolean;
}

export interface Question {
  id: string;
  number: number;
  type: QuestionType;
  correctAnswer?: string;
  studentAnswer?: string;
  isCorrect?: boolean;
  subQuestions?: SubQuestion[];
  hasNested: boolean;
}

export interface Challenge {
  id: string;
  name: string;
  level: string;
  totalQuestions: number;
  currentScore?: number;
  questions: Question[];
  maxPages: number;
}

export interface UploadedImage {
  id: string;
  url: string;
  file: File;
}

export interface ChallengeUpload {
  challengeId: string;
  images: UploadedImage[];
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'error';
}

export type ProcessingStatus = 
  | 'not_started' 
  | 'uploading' 
  | 'processing' 
  | 'ready_for_review' 
  | 'reviewing' 
  | 'completed';

export interface StudentProgress {
  studentId: string;
  selectedChallenges: Challenge[];
  uploads: ChallengeUpload[];
  status: ProcessingStatus;
  currentChallengeIndex: number;
  reviewedChallenges: number;
}

export interface Student {
  id: string;
  name: string;
  currentLevel: string;
  avatarColor: string;
  availableChallenges: Challenge[];
  progress?: StudentProgress;
}

export interface Session {
  id: string;
  name: string;
  date: string;
  students: Student[];
}

export interface ReviewState {
  sessionId: string;
  studentId: string;
  challengeIndex: number;
  challenges: Challenge[];
}
