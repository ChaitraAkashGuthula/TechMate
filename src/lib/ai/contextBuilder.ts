import { SyllabusRepository } from '../db/repository';

export interface GroundedSyllabusContext {
  university: string;
  regulation: string;
  programme: string;
  branch: string;
  year?: number;
  semesterLabel?: string;
  subjectName?: string;
  subjectCode?: string;
  unitTitle?: string;
  topicTitle?: string;
  simpleExplanation?: string;
  keyConcepts?: string[];
  importantPoints?: string[];
  isFoundInDatabase: boolean;
}

export function buildSyllabusContext(
  topicId?: string,
  subjectId?: string
): GroundedSyllabusContext {
  const context: GroundedSyllabusContext = {
    university: 'JNTUK (Jawaharlal Nehru Technological University Kakinada)',
    regulation: 'R23',
    programme: 'B.Tech',
    branch: 'Computer Science & Engineering (AI & Data Science)',
    isFoundInDatabase: false,
  };

  if (topicId) {
    const topic = SyllabusRepository.getTopicById(topicId);
    if (topic) {
      context.isFoundInDatabase = true;
      context.topicTitle = topic.title;
      context.simpleExplanation = topic.simpleExplanation;
      context.keyConcepts = topic.keyConcepts;
      context.importantPoints = topic.importantPoints;

      const subject = SyllabusRepository.getSubjectById(topic.subjectId);
      if (subject) {
        context.subjectName = subject.name;
        context.subjectCode = subject.code;
        context.year = subject.year;
        context.semesterLabel = `${subject.year}-${subject.semNumber}`;
      }

      const units = SyllabusRepository.getUnits(topic.subjectId);
      const unit = units.find(u => u.id === topic.unitId);
      if (unit) {
        context.unitTitle = `Unit ${unit.unitNumber}: ${unit.title}`;
      }
    }
  } else if (subjectId) {
    const subject = SyllabusRepository.getSubjectById(subjectId);
    if (subject) {
      context.isFoundInDatabase = true;
      context.subjectName = subject.name;
      context.subjectCode = subject.code;
      context.year = subject.year;
      context.semesterLabel = `${subject.year}-${subject.semNumber}`;
    }
  }

  return context;
}
