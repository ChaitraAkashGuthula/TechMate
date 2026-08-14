'use client';

import { useState, useEffect } from 'react';
import { TopicStatus, QuizAttempt } from '../types';

const PROGRESS_KEY = 'techmate_student_progress';
const RECENT_KEY = 'techmate_recently_studied';
const QUIZ_HISTORY_KEY = 'techmate_quiz_history';

interface TopicProgressState {
  [topicId: string]: TopicStatus;
}

export function useProgress() {
  const [topicProgress, setTopicProgress] = useState<TopicProgressState>({});
  const [recentTopicIds, setRecentTopicIds] = useState<string[]>([]);
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedProgress = localStorage.getItem(PROGRESS_KEY);
      if (storedProgress) setTopicProgress(JSON.parse(storedProgress));

      const storedRecent = localStorage.getItem(RECENT_KEY);
      if (storedRecent) setRecentTopicIds(JSON.parse(storedRecent));

      const storedQuiz = localStorage.getItem(QUIZ_HISTORY_KEY);
      if (storedQuiz) setQuizHistory(JSON.parse(storedQuiz));
    } catch (e) {
      console.error('Failed to load progress state:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const setTopicStatus = (topicId: string, status: TopicStatus) => {
    const updated = { ...topicProgress, [topicId]: status };
    setTopicProgress(updated);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
  };

  const markTopicStudied = (topicId: string) => {
    const filtered = recentTopicIds.filter(id => id !== topicId);
    const updated = [topicId, ...filtered].slice(0, 8);
    setRecentTopicIds(updated);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  };

  const recordQuizAttempt = (attempt: QuizAttempt) => {
    const updated = [attempt, ...quizHistory];
    setQuizHistory(updated);
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(updated));
  };

  const getTopicStatus = (topicId: string): TopicStatus => {
    return topicProgress[topicId] || 'Not Started';
  };

  const getSubjectProgress = (subjectTopicIds: string[]): number => {
    if (!subjectTopicIds || subjectTopicIds.length === 0) return 0;
    const completedCount = subjectTopicIds.filter(id => topicProgress[id] === 'Completed').length;
    return Math.round((completedCount / subjectTopicIds.length) * 100);
  };

  return {
    topicProgress,
    setTopicStatus,
    getTopicStatus,
    getSubjectProgress,
    recentTopicIds,
    markTopicStudied,
    quizHistory,
    recordQuizAttempt,
    isLoaded,
  };
}
