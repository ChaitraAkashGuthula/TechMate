'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SyllabusRepository } from '@/lib/db/repository';
import { useStudentProfile } from '@/lib/store/useStudentProfile';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight, BookOpen, Layers, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function SyllabusBrowserPage() {
  const { profile } = useStudentProfile();
  const [selectedYear, setSelectedYear] = useState<number>(profile.year || 2);
  const [selectedSem, setSelectedSem] = useState<number>(1);

  const semesters = SyllabusRepository.getSemesters(profile.branchId);
  const activeSemLabel = `${selectedYear}-${selectedSem}`;
  const currentSemesterObj = semesters.find(s => s.year === selectedYear && s.semNumber === selectedSem);

  const subjects = SyllabusRepository.getSubjects(profile.branchId, selectedYear, selectedSem);
  const allTopics = SyllabusRepository.getTopics();

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        {/* Header Breadcrumb */}
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
            <span>JNTUK Kakinada</span>
            <span>•</span>
            <span>R23 Regulation</span>
            <span>•</span>
            <span>B.Tech</span>
            <span>•</span>
            <span className="text-zinc-900">{profile.branchName}</span>
          </div>

          <h1 className="text-3xl font-extrabold text-zinc-900 tracking-tight">
            Curriculum Browser
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Browse verified university syllabus subjects, units, topics, and study resources.
          </p>
        </div>

        {/* Academic Year Selection Tabs */}
        <div className="bg-white p-2 rounded-2xl border border-zinc-200 shadow-card flex flex-wrap items-center gap-2">
          {[1, 2, 3, 4].map(yr => (
            <button
              key={yr}
              onClick={() => {
                setSelectedYear(yr);
                setSelectedSem(1);
              }}
              className={`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                selectedYear === yr
                  ? 'bg-zinc-900 text-white shadow-subtle'
                  : 'text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              {yr}{yr === 1 ? 'st' : yr === 2 ? 'nd' : yr === 3 ? 'rd' : 'th'} Year B.Tech
            </button>
          ))}
        </div>

        {/* Semester Toggle */}
        <div className="flex items-center justify-center gap-3">
          {[1, 2].map(sem => {
            const semCode = `${selectedYear}-${sem}`;
            const isSelected = selectedSem === sem;

            return (
              <button
                key={sem}
                onClick={() => setSelectedSem(sem)}
                className={`px-6 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                  isSelected
                    ? 'border-zinc-900 bg-zinc-900 text-white shadow-subtle'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                Semester {semCode}
              </button>
            );
          })}
        </div>

        {/* Subjects List or Unavailable State */}
        {subjects.length === 0 ? (
          <Card className="p-12 text-center max-w-xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-zinc-900">Currently unavailable</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                This curriculum has not been added to TECH MATE yet. It may be available in a future update.
              </p>
            </div>
            <div className="pt-2 text-xs text-zinc-400">
              Only verified university syllabus data is displayed. Administrators can publish updates via the Admin CMS.
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map(sub => {
              const subUnits = SyllabusRepository.getUnits(sub.id);
              const subTopics = allTopics.filter(t => t.subjectId === sub.id);

              return (
                <Card key={sub.id} hoverEffect className="p-6 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{sub.code}</span>
                      <Badge variant="neutral">{sub.credits} Credits</Badge>
                    </div>

                    <h3 className="text-xl font-bold text-zinc-900 leading-snug">{sub.name}</h3>
                    <p className="text-xs text-zinc-600 leading-relaxed line-clamp-3">
                      {sub.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs font-medium text-zinc-500 pt-2">
                      <span className="flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-zinc-400" /> {subUnits.length} Units
                      </span>
                      <span>•</span>
                      <span>{subTopics.length} Topics</span>
                    </div>
                  </div>

                  <Link href={`/subjects/${sub.id}`}>
                    <Button className="w-full justify-between font-bold gap-2 text-xs py-2.5">
                      <span>Open Subject</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </Card>
              );
            })}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
