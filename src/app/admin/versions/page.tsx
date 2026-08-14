'use client';

import React, { useState } from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GitBranch, Plus, Check, ArrowRight } from 'lucide-react';
import { SyllabusVersion } from '@/lib/types';

export default function AdminVersionsPage() {
  const [versions, setVersions] = useState<SyllabusVersion[]>(SyllabusRepository.getVersions());

  const handlePublish = (v: SyllabusVersion) => {
    const updated = { ...v, status: 'Published' as const, publishedAt: new Date().toISOString() };
    SyllabusRepository.saveVersion(updated);
    SyllabusRepository.logChange('PUBLISH', 'Version', v.id, v.versionName, `Published syllabus version ${v.versionName}`);
    setVersions(SyllabusRepository.getVersions());
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Draft & Publish Pipeline</span>
          <h1 className="text-3xl font-extrabold tracking-tight">Syllabus Versions & Comparisons</h1>
          <p className="text-xs text-zinc-400 mt-0.5">Control draft versions, preview updates, and publish official curriculum releases.</p>
        </div>

        <div className="space-y-4">
          {versions.map(v => (
            <Card key={v.id} className="bg-zinc-900 border-zinc-800 p-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant={v.status === 'Published' ? 'green' : 'amber'}>{v.status}</Badge>
                  <span className="text-xs text-zinc-400 font-bold">{v.regulation}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{v.versionName}</h3>
                <p className="text-xs text-zinc-400 mt-1">{v.notes}</p>
                <span className="text-[10px] text-zinc-500 block mt-2">Created: {v.createdAt}</span>
              </div>

              <div>
                {v.status !== 'Published' && (
                  <Button onClick={() => handlePublish(v)} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1 text-xs">
                    <Check className="w-4 h-4" /> Publish Version
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Version Diff Comparison Section */}
        <Card className="bg-zinc-900 border-zinc-800 p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-blue-400" />
            <span>Version Comparison: R23 v1.0 vs R23 v1.1 (Draft)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="font-bold text-emerald-400 uppercase text-[10px]">ADDED IN DRAFT:</span>
              <ul className="space-y-1 text-zinc-300">
                <li>+ Topic: Generative AI & Large Language Models</li>
                <li>+ Topic: MLOps Infrastructure & Pipeline Automation</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <span className="font-bold text-blue-400 uppercase text-[10px]">MODIFIED UNITS:</span>
              <ul className="space-y-1 text-zinc-300">
                <li>~ DBMS Unit III: Expanded 4NF normalization examples</li>
              </ul>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
