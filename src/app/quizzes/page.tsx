'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SyllabusRepository } from '@/lib/db/repository';
import { useProgress } from '@/lib/store/useProgress';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { BarChart2, Award, CheckCircle2, RotateCcw, HelpCircle } from 'lucide-react';
import { QuizAttempt } from '@/lib/types';

function QuizHubContent() {
  const searchParams = useSearchParams();
  const topicId = searchParams.get('topicId') || undefined;
  const subjectId = searchParams.get('subjectId') || undefined;

  const { recordQuizAttempt, quizHistory } = useProgress();

  const [activeTab, setActiveTab] = useState<'take' | 'history'>('take');

  const topic = topicId ? SyllabusRepository.getTopicById(topicId) : undefined;
  const subject = subjectId ? SyllabusRepository.getSubjectById(subjectId) : topic ? SyllabusRepository.getSubjectById(topic.subjectId) : undefined;

  const questions = SyllabusRepository.getQuizQuestions(subjectId, undefined, topicId);

  const targetTitle = topic ? topic.title : subject ? subject.name : 'General University Syllabus';
  const quizType = topic ? 'Topic' : subject ? 'Subject' : 'Unit';

  const handleCompleteAttempt = (attempt: QuizAttempt) => {
    recordQuizAttempt(attempt);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="green">MCQ Assessment System</Badge>
            {subject && <Badge variant="neutral">{subject.code}</Badge>}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
            Practice Quizzes
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
            Test your understanding of JNTUK syllabus concepts with explanations and weak topic feedback.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2 bg-white p-1 border border-zinc-200 rounded-xl shadow-subtle">
          <button
            onClick={() => setActiveTab('take')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeTab === 'take' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            Take Quiz
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeTab === 'history' ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            Attempt History ({quizHistory.length})
          </button>
        </div>
      </div>

      {activeTab === 'take' ? (
        <QuizRunner
          questions={questions}
          targetTitle={targetTitle}
          quizType={quizType}
          targetId={topicId || subjectId || 'general'}
          onCompleteAttempt={handleCompleteAttempt}
        />
      ) : (
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-zinc-900">Your Past Quiz Attempts</h3>
          {quizHistory.length === 0 ? (
            <p className="text-xs text-zinc-500 py-6 text-center">No quiz attempts recorded yet. Take a quiz to track your scores!</p>
          ) : (
            <div className="space-y-3">
              {quizHistory.map(att => (
                <div key={att.id} className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase">{att.quizType} Quiz • {att.timestamp}</span>
                    <h4 className="text-sm font-bold text-zinc-900">{att.targetTitle}</h4>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-extrabold ${att.percentage >= 70 ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {att.score}/{att.totalQuestions} ({att.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </main>
  );
}

export default function QuizHubPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs text-zinc-500">Loading quiz engine...</div>}>
        <QuizHubContent />
      </Suspense>
      <BottomNav />
    </div>
  );
}
