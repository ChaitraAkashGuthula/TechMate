'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SyllabusRepository } from '@/lib/db/repository';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { FileText, Download, ShieldCheck, AlertCircle } from 'lucide-react';

function PdfsContent() {
  const searchParams = useSearchParams();
  const subjectId = searchParams.get('subjectId') || undefined;

  const resources = SyllabusRepository.getResources(subjectId).filter(
    r => r.type === 'PDF' || r.type === 'OfficialSyllabus'
  );

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="blue">PDF & Syllabus Documents</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
          PDF Resources & Syllabus Copies
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
          Download verified university syllabus copies, lecture notes, and study material.
        </p>
      </div>

      {resources.length === 0 ? (
        <Card className="p-12 text-center max-w-xl mx-auto space-y-3">
          <AlertCircle className="w-10 h-10 text-zinc-300 mx-auto" />
          <h3 className="text-lg font-bold text-zinc-900">PDF resources are currently unavailable.</h3>
          <p className="text-xs text-zinc-500">
            No official PDF documents have been uploaded for this subject yet.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map(res => (
            <Card key={res.id} hoverEffect className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {res.isOfficialSyllabus ? (
                    <Badge variant="blue" className="gap-1">
                      <ShieldCheck className="w-3 h-3" /> OFFICIAL SYLLABUS
                    </Badge>
                  ) : (
                    <Badge variant="neutral">STUDENT RESOURCE</Badge>
                  )}
                  <span className="text-xs font-semibold text-zinc-400">{res.fileSize || 'PDF'}</span>
                </div>

                <h3 className="text-base font-bold text-zinc-900 leading-snug">{res.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{res.description}</p>
                <span className="text-[10px] text-zinc-400 block font-medium">Source: {res.channelOrSource}</span>
              </div>

              <a href={res.url} target="_blank" rel="noopener noreferrer" download>
                <Button className="w-full justify-center gap-2 text-xs font-bold">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Document</span>
                </Button>
              </a>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}

export default function PdfResourcesPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs text-zinc-500">Loading document vault...</div>}>
        <PdfsContent />
      </Suspense>
      <BottomNav />
    </div>
  );
}
