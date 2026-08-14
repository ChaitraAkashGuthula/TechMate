import { Branch, Semester, Subject, Unit, Topic, Resource, QuizQuestion, AppSettings, SyllabusVersion, ChangeLogItem, ReportItem } from '../types';
import {
  INITIAL_BRANCHES,
  INITIAL_SEMESTERS,
  INITIAL_SUBJECTS,
  INITIAL_UNITS,
  INITIAL_TOPICS,
  INITIAL_RESOURCES,
  INITIAL_QUIZ_QUESTIONS,
  INITIAL_SETTINGS,
  INITIAL_VERSIONS,
  INITIAL_CHANGELOG,
  INITIAL_REPORTS
} from './mockData';

// Local storage keys
const STORAGE_KEYS = {
  BRANCHES: 'techmate_db_branches',
  SEMESTERS: 'techmate_db_semesters',
  SUBJECTS: 'techmate_db_subjects',
  UNITS: 'techmate_db_units',
  TOPICS: 'techmate_db_topics',
  RESOURCES: 'techmate_db_resources',
  QUIZZES: 'techmate_db_quizzes',
  SETTINGS: 'techmate_db_settings',
  VERSIONS: 'techmate_db_versions',
  CHANGELOG: 'techmate_db_changelog',
  REPORTS: 'techmate_db_reports',
};

// Helper for local storage persistence
function getItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

// Global Repository Interface
export class SyllabusRepository {
  // Branches
  static getBranches(): Branch[] {
    return getItem<Branch[]>(STORAGE_KEYS.BRANCHES, INITIAL_BRANCHES);
  }

  static addBranch(branch: Omit<Branch, 'id'>): Branch {
    const branches = this.getBranches();
    const newBranch: Branch = { ...branch, id: `branch-${Date.now()}` };
    branches.push(newBranch);
    setItem(STORAGE_KEYS.BRANCHES, branches);
    return newBranch;
  }

  // Semesters
  static getSemesters(branchId: string = 'cse-aids'): Semester[] {
    const sems = getItem<Semester[]>(STORAGE_KEYS.SEMESTERS, INITIAL_SEMESTERS);
    return sems.filter(s => s.branchId === branchId);
  }

  // Subjects
  static getSubjects(branchId: string = 'cse-aids', year?: number, semNumber?: number): Subject[] {
    let list = getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, INITIAL_SUBJECTS);
    list = list.filter(s => s.branchId === branchId && s.status !== 'Archived');
    if (year !== undefined) list = list.filter(s => s.year === year);
    if (semNumber !== undefined) list = list.filter(s => s.semNumber === semNumber);
    return list;
  }

  static getSubjectById(id: string): Subject | undefined {
    const list = getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, INITIAL_SUBJECTS);
    return list.find(s => s.id === id);
  }

  static saveSubject(subject: Subject): Subject {
    const list = getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, INITIAL_SUBJECTS);
    const idx = list.findIndex(s => s.id === subject.id);
    if (idx >= 0) {
      list[idx] = subject;
    } else {
      list.push(subject);
    }
    setItem(STORAGE_KEYS.SUBJECTS, list);
    return subject;
  }

  static archiveSubject(id: string): void {
    const list = getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, INITIAL_SUBJECTS);
    const item = list.find(s => s.id === id);
    if (item) {
      item.status = 'Archived';
      setItem(STORAGE_KEYS.SUBJECTS, list);
    }
  }

  static restoreSubject(id: string): void {
    const list = getItem<Subject[]>(STORAGE_KEYS.SUBJECTS, INITIAL_SUBJECTS);
    const item = list.find(s => s.id === id);
    if (item) {
      item.status = 'Published';
      setItem(STORAGE_KEYS.SUBJECTS, list);
    }
  }

  // Units
  static getUnits(subjectId: string): Unit[] {
    const units = getItem<Unit[]>(STORAGE_KEYS.UNITS, INITIAL_UNITS);
    return units.filter(u => u.subjectId === subjectId).sort((a, b) => a.unitNumber - b.unitNumber);
  }

  static saveUnit(unit: Unit): Unit {
    const units = getItem<Unit[]>(STORAGE_KEYS.UNITS, INITIAL_UNITS);
    const idx = units.findIndex(u => u.id === unit.id);
    if (idx >= 0) {
      units[idx] = unit;
    } else {
      units.push(unit);
    }
    setItem(STORAGE_KEYS.UNITS, units);
    return unit;
  }

  // Topics
  static getTopics(unitId?: string, subjectId?: string): Topic[] {
    let topics = getItem<Topic[]>(STORAGE_KEYS.TOPICS, INITIAL_TOPICS);
    topics = topics.filter(t => t.status !== 'Archived');
    if (unitId) topics = topics.filter(t => t.unitId === unitId);
    if (subjectId) topics = topics.filter(t => t.subjectId === subjectId);
    return topics.sort((a, b) => a.displayOrder - b.displayOrder);
  }

  static getTopicById(id: string): Topic | undefined {
    const topics = getItem<Topic[]>(STORAGE_KEYS.TOPICS, INITIAL_TOPICS);
    return topics.find(t => t.id === id);
  }

  static saveTopic(topic: Topic): Topic {
    const topics = getItem<Topic[]>(STORAGE_KEYS.TOPICS, INITIAL_TOPICS);
    const idx = topics.findIndex(t => t.id === topic.id);
    if (idx >= 0) {
      topics[idx] = topic;
    } else {
      topics.push(topic);
    }
    setItem(STORAGE_KEYS.TOPICS, topics);
    return topic;
  }

  // Resources
  static getResources(subjectId?: string, unitId?: string, topicId?: string): Resource[] {
    let res = getItem<Resource[]>(STORAGE_KEYS.RESOURCES, INITIAL_RESOURCES);
    res = res.filter(r => r.status === 'Active');
    if (subjectId) res = res.filter(r => r.subjectId === subjectId);
    if (unitId) res = res.filter(r => r.unitId === unitId);
    if (topicId) res = res.filter(r => r.topicId === topicId);
    return res;
  }

  static saveResource(resource: Resource): Resource {
    const res = getItem<Resource[]>(STORAGE_KEYS.RESOURCES, INITIAL_RESOURCES);
    const idx = res.findIndex(r => r.id === resource.id);
    if (idx >= 0) {
      res[idx] = resource;
    } else {
      res.push(resource);
    }
    setItem(STORAGE_KEYS.RESOURCES, res);
    return resource;
  }

  // Quizzes
  static getQuizQuestions(subjectId?: string, unitId?: string, topicId?: string): QuizQuestion[] {
    let list = getItem<QuizQuestion[]>(STORAGE_KEYS.QUIZZES, INITIAL_QUIZ_QUESTIONS);
    if (subjectId) list = list.filter(q => q.subjectId === subjectId);
    if (unitId) list = list.filter(q => q.unitId === unitId);
    if (topicId) list = list.filter(q => q.topicId === topicId);
    return list;
  }

  // App Settings
  static getSettings(): AppSettings {
    return getItem<AppSettings>(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
  }

  static saveSettings(settings: AppSettings): AppSettings {
    setItem(STORAGE_KEYS.SETTINGS, settings);
    return settings;
  }

  // Versions
  static getVersions(): SyllabusVersion[] {
    return getItem<SyllabusVersion[]>(STORAGE_KEYS.VERSIONS, INITIAL_VERSIONS);
  }

  static saveVersion(version: SyllabusVersion): SyllabusVersion {
    const list = getItem<SyllabusVersion[]>(STORAGE_KEYS.VERSIONS, INITIAL_VERSIONS);
    const idx = list.findIndex(v => v.id === version.id);
    if (idx >= 0) list[idx] = version;
    else list.push(version);
    setItem(STORAGE_KEYS.VERSIONS, list);
    return version;
  }

  // Change Log
  static getChangeLogs(): ChangeLogItem[] {
    return getItem<ChangeLogItem[]>(STORAGE_KEYS.CHANGELOG, INITIAL_CHANGELOG);
  }

  static logChange(action: ChangeLogItem['action'], entityType: ChangeLogItem['entityType'], entityId: string, entityName: string, details: string): void {
    const logs = this.getChangeLogs();
    const newLog: ChangeLogItem = {
      id: `cl-${Date.now()}`,
      adminUsername: 'akash@69',
      action,
      entityType,
      entityId,
      entityName,
      details,
      timestamp: new Date().toLocaleString(),
    };
    logs.unshift(newLog);
    setItem(STORAGE_KEYS.CHANGELOG, logs);
  }

  // Reports
  static getReports(): ReportItem[] {
    return getItem<ReportItem[]>(STORAGE_KEYS.REPORTS, INITIAL_REPORTS);
  }

  static submitReport(report: Omit<ReportItem, 'id' | 'createdAt' | 'status'>): ReportItem {
    const reports = this.getReports();
    const newReport: ReportItem = {
      ...report,
      id: `rep-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toLocaleString(),
    };
    reports.unshift(newReport);
    setItem(STORAGE_KEYS.REPORTS, reports);
    return newReport;
  }

  static updateReportStatus(id: string, status: ReportItem['status']): void {
    const reports = this.getReports();
    const item = reports.find(r => r.id === id);
    if (item) {
      item.status = status;
      setItem(STORAGE_KEYS.REPORTS, reports);
    }
  }
}
