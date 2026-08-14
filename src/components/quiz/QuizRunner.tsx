'use client';

import React, { useState } from 'react';
import { QuizQuestion, QuizAttempt } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle, XCircle, RotateCcw, Award, ArrowRight, HelpCircle } from 'lucide-react';

interface Props {
  questions: QuizQuestion[];
  targetTitle: string;
  quizType: 'Topic' | 'Unit' | 'Subject';
  targetId: string;
  onCompleteAttempt: (attempt: QuizAttempt) => void;
}

export function QuizRunner({ questions, targetTitle, quizType, targetId, onCompleteAttempt }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!questions || questions.length === 0) {
    return (
      <Card className="p-8 text-center">
        <HelpCircle className="w-12 h-12 mx-auto text-zinc-300 mb-3" />
        <h3 className="text-lg font-bold text-zinc-900">No Quiz Questions Available</h3>
        <p className="text-sm text-zinc-600 mt-1">
          Questions for this topic have not been added by the administrator yet.
        </p>
      </Card>
    );
  }

  const currentQ = questions[currentIndex];

  const handleOptionSelect = (optionIdx: number) => {
    if (isSubmitted) return;
    setSelectedOption(optionIdx);
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIdx;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(answers[currentIndex + 1]);
    } else {
      // Calculate score & finish quiz
      let correctCount = 0;
      const weakTopics: string[] = [];

      questions.forEach((q, idx) => {
        if (answers[idx] === q.correctAnswer) {
          correctCount += 1;
        } else {
          if (!weakTopics.includes(q.topicId)) weakTopics.push(q.topicId);
        }
      });

      const percentage = Math.round((correctCount / questions.length) * 100);

      const attempt: QuizAttempt = {
        id: `qa-${Date.now()}`,
        quizType,
        targetId,
        targetTitle,
        score: correctCount,
        totalQuestions: questions.length,
        percentage,
        timestamp: new Date().toLocaleDateString(),
        weakTopicIds: weakTopics,
      };

      setIsSubmitted(true);
      onCompleteAttempt(attempt);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers(new Array(questions.length).fill(null));
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    const score = questions.reduce((acc, q, idx) => (answers[idx] === q.correctAnswer ? acc + 1 : acc), 0);
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <Card className="p-6 max-w-2xl mx-auto shadow-card">
        <div className="text-center pb-6 border-b border-zinc-100">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
            <Award className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-zinc-900">Quiz Completed!</h2>
          <p className="text-sm text-zinc-600 mt-1">{targetTitle} • {quizType} Assessment</p>

          <div className="mt-4 flex items-center justify-center gap-6">
            <div className="text-center">
              <span className="text-3xl font-extrabold text-zinc-900">{score}/{questions.length}</span>
              <span className="block text-xs font-semibold text-zinc-500 uppercase">Correct Score</span>
            </div>
            <div className="w-px h-8 bg-zinc-200"></div>
            <div className="text-center">
              <span className={`text-3xl font-extrabold ${percentage >= 70 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {percentage}%
              </span>
              <span className="block text-xs font-semibold text-zinc-500 uppercase">Accuracy</span>
            </div>
          </div>
        </div>

        {/* Question Review Breakdown */}
        <div className="py-6 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-600">Question Breakdown & Explanations:</h3>
          {questions.map((q, idx) => {
            const isCorrect = answers[idx] === q.correctAnswer;

            return (
              <div key={q.id} className="p-4 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2">
                <div className="flex items-start gap-2">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900">
                      {idx + 1}. {q.question}
                    </h4>
                    <p className="text-xs text-zinc-600 mt-1">
                      Your answer: <span className="font-semibold">{q.options[answers[idx] ?? -1] || 'Not answered'}</span>
                    </p>
                    {!isCorrect && (
                      <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                        Correct answer: {q.options[q.correctAnswer]}
                      </p>
                    )}
                    <div className="mt-2 p-2.5 bg-white rounded-lg border border-zinc-200 text-xs text-zinc-600 leading-relaxed">
                      <span className="font-semibold text-zinc-900 block mb-0.5">Explanation:</span>
                      {q.explanation}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-zinc-100 flex justify-end gap-3">
          <Button variant="outline" onClick={handleReset} className="gap-2">
            <RotateCcw className="w-4 h-4" /> Retake Quiz
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 max-w-2xl mx-auto shadow-card">
      <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
        <div>
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{quizType} Quiz</span>
          <h3 className="text-lg font-bold text-zinc-900">{targetTitle}</h3>
        </div>
        <Badge variant={currentQ.difficulty === 'Easy' ? 'green' : currentQ.difficulty === 'Medium' ? 'amber' : 'red'}>
          Question {currentIndex + 1} of {questions.length}
        </Badge>
      </div>

      <div className="py-6">
        <h4 className="text-base font-semibold text-zinc-900 leading-snug">
          {currentQ.question}
        </h4>

        <div className="mt-6 space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full text-left p-4 rounded-xl border text-sm transition-all duration-150 flex items-center justify-between ${
                  isSelected
                    ? 'border-zinc-900 bg-zinc-900 text-white shadow-subtle'
                    : 'border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 hover:border-zinc-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center border ${
                    isSelected ? 'border-white/40 text-white' : 'border-zinc-300 text-zinc-500'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
        >
          Previous
        </Button>
        <Button
          onClick={handleNext}
          disabled={selectedOption === null}
          className="gap-2"
        >
          <span>{currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}
