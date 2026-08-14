export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type TopicStatus = 'Not Started' | 'Learning' | 'Completed';
export type ResourceType = 'YouTube' | 'PDF' | 'External' | 'Article' | 'OfficialSyllabus';
export type SyllabusVersionStatus = 'Draft' | 'Review' | 'Published' | 'Archived';
export type ReportStatus = 'Pending' | 'In Review' | 'Resolved' | 'Archived';

export interface Branch {
  id: string;
  code: string;
  name: string;
  isPrimary: boolean;
  description: string;
}

export interface Semester {
  id: string;
  year: number; // 1, 2, 3, 4
  semNumber: number; // 1 or 2 (e.g. 1-1, 1-2, 2-1...)
  label: string; // e.g. "1-1"
  isAvailable: boolean;
  branchId: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  credits: number;
  category: string; // Core, Professional Elective, Open Elective, Lab, etc.
  description: string;
  year: number;
  semNumber: number;
  semesterId: string;
  branchId: string;
  displayOrder: number;
  status: 'Published' | 'Draft' | 'Archived';
  unitCount?: number;
  topicCount?: number;
}

export interface Unit {
  id: string;
  subjectId: string;
  unitNumber: number;
  title: string;
  description: string;
  displayOrder: number;
  topicCount?: number;
}

export interface Subtopic {
  id: string;
  topicId: string;
  title: string;
  description?: string;
  displayOrder: number;
}

export interface Topic {
  id: string;
  unitId: string;
  subjectId: string;
  title: string;
  simpleExplanation: string;
  keyConcepts: string[];
  example?: string;
  importantPoints: string[];
  difficulty: Difficulty;
  displayOrder: number;
  status: 'Published' | 'Draft' | 'Archived';
  subtopics?: Subtopic[];
  relatedTopicIds?: string[];
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  url: string;
  fileSize?: string;
  channelOrSource?: string;
  subjectId: string;
  unitId?: string;
  topicId?: string;
  displayOrder: number;
  isOfficialSyllabus?: boolean;
  effectiveDate?: string;
  status: 'Active' | 'Archived';
  createdDate: string;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  unitId: string;
  subjectId: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
  difficulty: Difficulty;
}

export interface QuizAttempt {
  id: string;
  quizType: 'Topic' | 'Unit' | 'Subject';
  targetId: string; // topicId, unitId, or subjectId
  targetTitle: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  timestamp: string;
  weakTopicIds: string[];
}

export interface StudentProfile {
  name: string;
  year: number; // 1, 2, 3, 4
  branchId: string;
  branchName: string;
  createdDate: string;
  streakDays: number;
  lastActiveDate: string;
}

export interface TopicCompletionState {
  topicId: string;
  status: TopicStatus;
  updatedAt: string;
}

export interface SyllabusVersion {
  id: string;
  versionName: string; // e.g. "R23 v1.0"
  regulation: string; // JNTUK R23
  branchId: string;
  effectiveDate: string;
  status: SyllabusVersionStatus;
  notes: string;
  createdAt: string;
  publishedAt?: string;
}

export interface ChangeLogItem {
  id: string;
  adminUsername: string;
  action: 'ADD' | 'EDIT' | 'ARCHIVE' | 'RESTORE' | 'PUBLISH';
  entityType: 'Subject' | 'Unit' | 'Topic' | 'Resource' | 'Version' | 'Settings';
  entityId: string;
  entityName: string;
  details: string;
  timestamp: string;
}

export interface ReportItem {
  id: string;
  studentName?: string;
  category: 'Incorrect syllabus' | 'Incorrect topic' | 'Broken video' | 'Broken PDF' | 'Incorrect explanation' | 'Other';
  subjectId?: string;
  topicId?: string;
  description: string;
  status: ReportStatus;
  createdAt: string;
}

export interface AppSettings {
  instagramHandle: string;
  supportEmail: string;
  supportDescription: string;
  currentSyllabusVersion: string;
  aiEnabled: boolean;
}

export interface ConceptNodeData {
  label: string;
  topicId?: string;
  unitId?: string;
  difficulty?: Difficulty;
  completed?: boolean;
  nodeType?: 'root' | 'subject' | 'unit' | 'topic' | 'subtopic';
  description?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  conceptMapSuggestion?: any;
  practiceQuestions?: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  }[];
}
