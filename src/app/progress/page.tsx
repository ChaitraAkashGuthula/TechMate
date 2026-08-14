'use client';

import React from 'react';
import Link from 'next/link';
import { useStudentProfile } from '@/lib/store/useStudentProfile';
import { useProgress } from '@/lib/store/useProgress';
import { SyllabusRepository } from '@/lib/db/repository';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { User, CheckCircle2, Flame, Award, BookOpen, ArrowRight, RotateCcw } from 'lucide-react';

export default function StudentProgressPage() {
  const { profile } = useStudentProfile();
  const { topicProgress, getSubjectProgress, quizHistory } = useProgress();

  const subjects = SyllabusRepository.getSubjects(profile.branchId, profile.year);
  const allTopics = SyllabusRepository.getTopics();

  const completedTopicIds = Object.keys(topicProgress).filter(id => topicProgress[id] === 'Completed');
  const completedCount = completedTopicIds.length;
  const totalTopicsCount = allTopics.length;
  const overallPct = totalTopicsCount > 0 ? Math.round((completedCount / totalTopicsCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-zinc-200 shadow-card">
          <div>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Academic Tracker</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              Progress & Mastery Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">
              Student: <span className="font-bold text-zinc-900">{profile.name}</span> ({profile.branchName} • Year {profile.year})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-center min-w-[120px]">
              <Flame className="w-5 h-5 text-amber-600 fill-amber-500 mx-auto mb-0.5" />
              <span className="text-base font-extrabold text-amber-900 block leading-tight">{profile.streakDays} Days</span>
              <span className="text-[10px] font-semibold text-amber-700 uppercase">Streak</span>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-center min-w-[120px]">
              <CheckCircle2 className="w-5 h-5 text-blue-600 mx-auto mb-0.5" />
              <span className="text-base font-extrabold text-blue-900 block leading-tight">{overallPct}%</span>
              <span className="text-[10px] font-semibold text-blue-700 uppercase">Overall Done</span>
            </div>
          </div>
        </div>

        {/* Subject-Wise Progress Cards */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-zinc-900">Subject Completion Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subjects.map(sub => {
              const subTopics = allTopics.filter(t => t.subjectId === sub.id);
              const subTopicIds = subTopics.map(t => t.id);
              const pct = getSubjectProgress(subTopicIds);
              const doneSubCount = subTopics.filter(t => topicProgress[t.id] === 'Completed').length;

              return (
                <Card key={sub.id} className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{sub.code}</span>
                      <h3 className="text-base font-bold text-zinc-900 mt-0.5">{sub.name}</h3>
                    </div>
                    <Badge variant={pct >= 80 ? 'green' : pct >= 40 ? 'amber' : 'neutral'}>
                      {pct}% Done
                    </Badge>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-zinc-600 font-semibold mb-1">
                      <span>Completed Topics</span>
                      <span>{doneSubCount} / {subTopics.length}</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-900 transition-all duration-300" style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>

                  <Link href={`/subjects/${sub.id}`}>
                    <Button variant="outline" size="sm" className="w-full justify-between gap-1 text-xs">
                      <span>Open Subject Topics</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quiz Performance Log */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-zinc-900">Quiz Performance History</h2>
          <Card className="p-6">
            {quizHistory.length === 0 ? (
              <p className="text-xs text-zinc-500 text-center py-4">No quiz scores recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {quizHistory.map(att => (
                  <div key={att.id} className="p-3.5 rounded-xl border border-zinc-200 bg-zinc-50/50 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-zinc-900 block">{att.targetTitle}</span>
                      <span className="text-zinc-500">{att.quizType} Assessment • {att.timestamp}</span>
                    </div>
                    <span className={`font-extrabold text-sm ${att.percentage >= 70 ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {att.score}/{att.totalQuestions} ({att.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
