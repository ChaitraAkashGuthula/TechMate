import { GoogleGenerativeAI } from '@google/generative-ai';
import { buildSyllabusContext, GroundedSyllabusContext } from './contextBuilder';

export interface AiTutorRequest {
  userPrompt: string;
  topicId?: string;
  subjectId?: string;
  mode?: 'chat' | 'simplify' | 'concept_map' | 'practice_questions' | 'revision';
}

export interface AiTutorResult {
  text: string;
  status: 'success' | 'fallback' | 'unavailable';
  error?: string;
}

export class AiServiceProvider {
  private static getApiKey(): string | undefined {
    return process.env.AI_API_KEY || process.env.NEXT_PUBLIC_AI_API_KEY;
  }

  private static getProvider(): string {
    return process.env.AI_PROVIDER || 'gemini';
  }

  static async generateResponse(request: AiTutorRequest): Promise<AiTutorResult> {
    const context = buildSyllabusContext(request.topicId, request.subjectId);

    // If query is explicitly outside university curriculum
    const isOutofScope = request.userPrompt.toLowerCase().includes('random recipe') ||
                         request.userPrompt.toLowerCase().includes('stock market trading tips');
    if (isOutofScope) {
      return {
        text: "This topic is outside your university syllabus. As your TECH MATE AI Tutor, I prioritize your JNTUK B.Tech engineering curriculum.",
        status: 'success'
      };
    }

    const apiKey = this.getApiKey();
    if (!apiKey || apiKey === 'mock_key_or_user_key') {
      return this.generateSmartFallback(request, context);
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: process.env.AI_MODEL || 'gemini-1.5-flash' });

      const prompt = `You are an expert Engineering Tutor for TECH MATE.
Context:
University: ${context.university}
Regulation: ${context.regulation}
Programme: ${context.programme}
Branch: ${context.branch}
${context.subjectName ? `Subject: ${context.subjectName} (${context.subjectCode})` : ''}
${context.unitTitle ? `Unit: ${context.unitTitle}` : ''}
${context.topicTitle ? `Topic: ${context.topicTitle}` : ''}
${context.simpleExplanation ? `Syllabus Summary: ${context.simpleExplanation}` : ''}

Student Question: "${request.userPrompt}"

Instructions:
- Keep the response visual-first, structured, and easy to digest for B.Tech students.
- Avoid giant walls of text. Use bullet points, bold headers, and short code/math examples where helpful.
- If the question is outside JNTUK curriculum, reply: "This topic is outside your university syllabus."
- If syllabus info is missing, state: "I don't have that syllabus information in TECH MATE yet."`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      return { text, status: 'success' };
    } catch (error: any) {
      console.warn('AI API Call failed, dropping back to grounded fallback engine:', error?.message);
      return this.generateSmartFallback(request, context);
    }
  }

  private static generateSmartFallback(request: AiTutorRequest, context: GroundedSyllabusContext): AiTutorResult {
    const promptLower = request.userPrompt.toLowerCase();

    if (context.topicTitle) {
      if (promptLower.includes('simplify') || promptLower.includes('explain simply') || request.mode === 'simplify') {
        return {
          text: `### Simplified Concept: ${context.topicTitle}\n\n**Core Idea:**\n${context.simpleExplanation}\n\n**Key Takeaways:**\n${context.keyConcepts?.map(c => `- ${c}`).join('\n')}\n\n**Real-world Analogy:**\n${context.importantPoints?.[0] || 'Think of this as a core building block in system design.'}`,
          status: 'fallback'
        };
      }

      if (promptLower.includes('question') || promptLower.includes('practice') || request.mode === 'practice_questions') {
        return {
          text: `### Practice Question: ${context.topicTitle}\n\n**Question:** What is the primary purpose of ${context.topicTitle} in ${context.subjectName || 'Engineering'}?\n\n**Sample Answer Key:**\n1. Explain key components: ${context.keyConcepts?.slice(0, 2).join(' & ')}.\n2. Remember: ${context.importantPoints?.[0] || 'Enforces integrity and efficiency'}.`,
          status: 'fallback'
        };
      }

      return {
        text: `### ${context.topicTitle} (${context.subjectName || 'Syllabus Topic'})\n\n${context.simpleExplanation}\n\n#### Key Engineering Concepts:\n${context.keyConcepts?.map(k => `* **${k.split(':')[0]}**: ${k.split(':')[1] || k}`).join('\n')}\n\n#### Important Points for University Exams:\n${context.importantPoints?.map(p => `- ${p}`).join('\n')}`,
        status: 'fallback'
      };
    }

    if (context.subjectName) {
      return {
        text: `### ${context.subjectName} (${context.subjectCode})\n\nWelcome to **${context.subjectName}**! This course is a core requirement in JNTUK R23 B.Tech CSE (AI & DS). Select a specific Unit or Topic to generate targeted visual concept maps, practice quizzes, or AI tutor breakdowns.`,
        status: 'fallback'
      };
    }

    return {
      text: "AI Tutor is temporarily operating in syllabus offline mode. You can explore all official JNTUK syllabus units, interactive concept maps, and quizzes directly on TECH MATE.",
      status: 'fallback'
    };
  }
}
