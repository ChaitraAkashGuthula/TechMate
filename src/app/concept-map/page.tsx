'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SyllabusRepository } from '@/lib/db/repository';
import { useProgress } from '@/lib/store/useProgress';
import { useStudentProfile } from '@/lib/store/useStudentProfile';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { InteractiveConceptMap } from '@/components/concept-map/InteractiveConceptMap';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Network, Layers, Sparkles, BookOpen } from 'lucide-react';

function ConceptMapWorkspaceContent() {
  const searchParams = useSearchParams();
  const { profile } = useStudentProfile();
  const { topicProgress, setTopicStatus } = useProgress();

  const activeSubjectId = searchParams.get('subjectId') || 'sub-dbms';
  const subjects = SyllabusRepository.getSubjects(profile.branchId);
  const currentSubject = subjects.find(s => s.id === activeSubjectId) || subjects[0];

  const units = SyllabusRepository.getUnits(currentSubject?.id || '');
  const topics = SyllabusRepository.getTopics(undefined, currentSubject?.id || '');

  const completedTopicIds = Object.keys(topicProgress).filter(id => topicProgress[id] === 'Completed');

  const handleToggleComplete = (topicId: string) => {
    const isCompleted = completedTopicIds.includes(topicId);
    setTopicStatus(topicId, isCompleted ? 'Not Started' : 'Completed');
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="purple">React Flow Visual Map</Badge>
            <span className="text-xs text-zinc-500 font-semibold uppercase">{profile.branchName}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
            Interactive Concept Maps
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
            Visualize syllabus dependencies, explore units, and track topic completion visually.
          </p>
        </div>

        {/* Subject Selector Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-zinc-500 shrink-0">Subject:</label>
          <select
            value={currentSubject?.id}
            onChange={(e) => {
              window.location.href = `/concept-map?subjectId=${e.target.value}`;
            }}
            className="px-3 py-2 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 shadow-subtle"
          >
            {subjects.map(sub => (
              <option key={sub.id} value={sub.id}>
                {sub.code} — {sub.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Concept Map Canvas */}
      {currentSubject ? (
        <InteractiveConceptMap
          subject={currentSubject}
          units={units}
          topics={topics}
          completedTopicIds={completedTopicIds}
          onToggleComplete={handleToggleComplete}
        />
      ) : (
        <Card className="p-8 text-center text-xs text-zinc-500">
          No subject selected for concept map generation.
        </Card>
      )}
    </main>
  );
}

export default function ConceptMapWorkspacePage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs text-zinc-500">Loading concept map canvas...</div>}>
        <ConceptMapWorkspaceContent />
      </Suspense>
      <BottomNav />
    </div>
  );
}
