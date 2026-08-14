'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SyllabusRepository } from '@/lib/db/repository';
import { useProgress } from '@/lib/store/useProgress';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Bot, Network, BarChart2, Video, ArrowLeft, ArrowRight, Layers, CheckCircle2, FileText, ChevronRight } from 'lucide-react';

export default function SubjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { topicProgress, getTopicStatus } = useProgress();

  const subject = SyllabusRepository.getSubjectById(id);
  const units = SyllabusRepository.getUnits(id);
  const allTopics = SyllabusRepository.getTopics(undefined, id);
  const resources = SyllabusRepository.getResources(id);

  if (!subject) {
    return (
      <div className="min-h-screen bg-zinc-50 flex flex-col">
        <Navbar />
        <main className="max-w-md mx-auto my-auto p-6 text-center">
          <h2 className="text-xl font-bold text-zinc-900">Subject Not Found</h2>
          <p className="text-xs text-zinc-600 mt-1">This subject does not exist in the database repository.</p>
          <Button onClick={() => router.push('/syllabus')} className="mt-4">Back to Syllabus</Button>
        </main>
      </div>
    );
  }

  const completedCount = allTopics.filter(t => getTopicStatus(t.id) === 'Completed').length;
  const progressPct = allTopics.length > 0 ? Math.round((completedCount / allTopics.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        {/* Top Back Navigation */}
        <Link href="/syllabus" className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Curriculum Browser
        </Link>

        {/* Subject Header Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-card space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{subject.code}</span>
                <Badge variant="blue">{subject.category}</Badge>
                <Badge variant="neutral">{subject.credits} Credits</Badge>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
                {subject.name}
              </h1>
              <p className="text-sm text-zinc-600 mt-2 max-w-3xl leading-relaxed">
                {subject.description}
              </p>
            </div>

            {/* Overall Progress Counter */}
            <div className="shrink-0 bg-zinc-50 p-4 rounded-xl border border-zinc-200 text-center min-w-[160px]">
              <span className="text-2xl font-extrabold text-zinc-900">{progressPct}%</span>
              <span className="block text-[11px] font-semibold text-zinc-500 uppercase">Subject Completed</span>
              <span className="text-xs text-zinc-600 mt-1 block">
                {completedCount} of {allTopics.length} Topics
              </span>
            </div>
          </div>

          {/* Primary Quick Action Buttons */}
          <div className="pt-4 border-t border-zinc-100 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link href={`/ai-tutor?subjectId=${subject.id}`}>
              <Button variant="outline" className="w-full justify-center gap-2 text-xs font-bold py-2.5">
                <Bot className="w-4 h-4 text-blue-600" />
                <span>AI Tutor</span>
              </Button>
            </Link>

            <Link href={`/concept-map?subjectId=${subject.id}`}>
              <Button variant="outline" className="w-full justify-center gap-2 text-xs font-bold py-2.5">
                <Network className="w-4 h-4 text-purple-600" />
                <span>Concept Map</span>
              </Button>
            </Link>

            <Link href={`/quizzes?subjectId=${subject.id}`}>
              <Button variant="outline" className="w-full justify-center gap-2 text-xs font-bold py-2.5">
                <BarChart2 className="w-4 h-4 text-emerald-600" />
                <span>Subject Quiz</span>
              </Button>
            </Link>

            <Link href={`/videos?subjectId=${subject.id}`}>
              <Button variant="outline" className="w-full justify-center gap-2 text-xs font-bold py-2.5">
                <Video className="w-4 h-4 text-rose-600" />
                <span>Video Resources ({resources.filter(r => r.type === 'YouTube').length})</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Units & Topics Accordion Hierarchy */}
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-zinc-900 tracking-tight flex items-center gap-2">
            <Layers className="w-5 h-5 text-zinc-700" />
            <span>Syllabus Units ({units.length})</span>
          </h2>

          <div className="space-y-4">
            {units.map(unit => {
              const unitTopics = allTopics.filter(t => t.unitId === unit.id);

              return (
                <Card key={unit.id} className="p-6 space-y-4">
                  <div className="border-b border-zinc-100 pb-4">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Unit {unit.unitNumber}</span>
                    <h3 className="text-lg font-bold text-zinc-900 mt-0.5">{unit.title}</h3>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed">{unit.description}</p>
                  </div>

                  {/* Topics List */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block">
                      Topics ({unitTopics.length}):
                    </span>

                    {unitTopics.length === 0 ? (
                      <p className="text-xs text-zinc-400 italic">No topics added under this unit yet.</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {unitTopics.map(topic => {
                          const status = getTopicStatus(topic.id);
                          const isDone = status === 'Completed';

                          return (
                            <Link key={topic.id} href={`/topics/${topic.id}`}>
                              <div className={`p-3.5 rounded-xl border transition-all flex items-center justify-between group ${
                                isDone
                                  ? 'bg-emerald-50/50 border-emerald-200'
                                  : 'bg-white border-zinc-200 hover:border-zinc-300 hover:shadow-subtle'
                              }`}>
                                <div className="flex items-center gap-3">
                                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isDone ? 'text-emerald-600' : 'text-zinc-300'}`} />
                                  <div>
                                    <h4 className="text-xs font-bold text-zinc-900 group-hover:text-blue-600 transition-colors">
                                      {topic.title}
                                    </h4>
                                    <span className="text-[10px] text-zinc-500 font-medium">Difficulty: {topic.difficulty}</span>
                                  </div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
