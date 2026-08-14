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
import { BookOpen, Bot, Network, BarChart2, ArrowRight, CheckCircle2, Flame, Layers } from 'lucide-react';

export default function DashboardPage() {
  const { profile } = useStudentProfile();
  const { topicProgress, getSubjectProgress, recentTopicIds } = useProgress();

  const currentYearSubjects = SyllabusRepository.getSubjects(profile.branchId, profile.year);
  const allTopics = SyllabusRepository.getTopics();
  const completedTopicsCount = Object.values(topicProgress).filter(s => s === 'Completed').length;

  const recentTopics = recentTopicIds
    .map(id => SyllabusRepository.getTopicById(id))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-zinc-200 shadow-card">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                JNTUK R23 • {profile.branchName}
              </span>
              <Badge variant="blue">
                {profile.year}{profile.year === 1 ? 'st' : profile.year === 2 ? 'nd' : profile.year === 3 ? 'rd' : 'th'} Year Student
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              Welcome back, {profile.name}!
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">
              Track your B.Tech syllabus progress, generate concept maps, and practice engineering quizzes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-xl border border-amber-200 text-amber-800">
              <Flame className="w-5 h-5 text-amber-600 fill-amber-500" />
              <div>
                <span className="text-sm font-extrabold block leading-none">{profile.streakDays || 3} Days</span>
                <span className="text-[10px] font-semibold text-amber-700 uppercase">Study Streak</span>
              </div>
            </div>

            <Link href="/onboarding">
              <Button variant="outline" size="sm">Edit Profile</Button>
            </Link>
          </div>
        </div>

        {/* Quick Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link href="/syllabus">
            <Card hoverEffect className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 leading-tight">Curriculum</h4>
                <span className="text-xs text-zinc-500">4-Year Browser</span>
              </div>
            </Card>
          </Link>

          <Link href="/ai-tutor">
            <Card hoverEffect className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 leading-tight">AI Tutor</h4>
                <span className="text-xs text-zinc-500">Syllabus Aware</span>
              </div>
            </Card>
          </Link>

          <Link href="/concept-map">
            <Card hoverEffect className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0">
                <Network className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 leading-tight">Concept Maps</h4>
                <span className="text-xs text-zinc-500">Visual Flowcharts</span>
              </div>
            </Card>
          </Link>

          <Link href="/quizzes">
            <Card hoverEffect className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <BarChart2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900 leading-tight">Practice Quiz</h4>
                <span className="text-xs text-zinc-500">MCQ Tests</span>
              </div>
            </Card>
          </Link>
        </div>

        {/* Current Year Subjects */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-zinc-900 tracking-tight">
                {profile.year}{profile.year === 1 ? 'st' : profile.year === 2 ? 'nd' : profile.year === 3 ? 'rd' : 'th'} Year Subjects
              </h2>
              <p className="text-xs text-zinc-500">Official syllabus courses currently in your curriculum</p>
            </div>
            <Link href="/syllabus">
              <Button variant="ghost" size="sm" className="gap-1">
                <span>View All Semesters</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentYearSubjects.map(sub => {
              const subTopics = allTopics.filter(t => t.subjectId === sub.id);
              const subTopicIds = subTopics.map(t => t.id);
              const progressPct = getSubjectProgress(subTopicIds);

              return (
                <Card key={sub.id} hoverEffect className="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{sub.code}</span>
                      <Badge variant="neutral">{sub.credits} Credits</Badge>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-900 leading-snug">{sub.name}</h3>
                    <p className="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed">
                      {sub.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-100 space-y-3">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-zinc-600 mb-1">
                        <span>Completion Progress</span>
                        <span>{progressPct}%</span>
                      </div>
                      <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-zinc-900 transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        ></div>
                      </div>
                    </div>

                    <Link href={`/subjects/${sub.id}`}>
                      <Button variant="outline" className="w-full justify-between gap-2 text-xs font-bold">
                        <span>Open Subject Syllabus</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recently Studied Topics */}
        {recentTopics.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-zinc-900">Recently Studied Topics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentTopics.map((topic: any) => (
                <Link key={topic.id} href={`/topics/${topic.id}`}>
                  <Card hoverEffect className="p-4 flex items-center justify-between">
                    <div className="space-y-1">
                      <Badge variant={topic.difficulty === 'Easy' ? 'green' : topic.difficulty === 'Medium' ? 'amber' : 'red'}>
                        {topic.difficulty}
                      </Badge>
                      <h4 className="text-sm font-bold text-zinc-900">{topic.title}</h4>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-400" />
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
