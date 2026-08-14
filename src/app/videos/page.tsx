'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SyllabusRepository } from '@/lib/db/repository';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Video, ExternalLink, AlertCircle, BookOpen } from 'lucide-react';

function VideosContent() {
  const searchParams = useSearchParams();
  const subjectId = searchParams.get('subjectId') || undefined;

  const resources = SyllabusRepository.getResources(subjectId).filter(r => r.type === 'YouTube');
  const subjects = SyllabusRepository.getSubjects();

  const selectedSubject = subjectId ? subjects.find(s => s.id === subjectId) : undefined;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="red">Verified Faculty Videos</Badge>
          {selectedSubject && <Badge variant="neutral">{selectedSubject.code}</Badge>}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
          Video Resources {selectedSubject ? `for ${selectedSubject.name}` : ''}
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
          Admin-curated YouTube video lectures mapped directly to university syllabus topics.
        </p>
      </div>

      {resources.length === 0 ? (
        <Card className="p-12 text-center max-w-xl mx-auto space-y-3">
          <AlertCircle className="w-10 h-10 text-zinc-300 mx-auto" />
          <h3 className="text-lg font-bold text-zinc-900">Video resources are currently unavailable.</h3>
          <p className="text-xs text-zinc-500">
            This feature may be updated by administrators in the future. No synthetic video links are generated.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map(res => (
            <Card key={res.id} hoverEffect className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-rose-600" />
                  <span className="text-[11px] font-bold text-zinc-500 uppercase">{res.channelOrSource || 'Verified Faculty'}</span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 leading-snug">{res.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{res.description}</p>
              </div>

              <a href={res.url} target="_blank" rel="noopener noreferrer" className="pt-2">
                <Button className="w-full justify-center gap-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white">
                  <span>Watch Lecture on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </a>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}

export default function VideoResourcesPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs text-zinc-500">Loading video directory...</div>}>
        <VideosContent />
      </Suspense>
      <BottomNav />
    </div>
  );
}
