'use client';

import React, { useState } from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AlertTriangle, CheckCircle, Archive } from 'lucide-react';
import { ReportItem } from '@/lib/types';

export default function AdminReportsPage() {
  const [reports, setReports] = useState<ReportItem[]>(SyllabusRepository.getReports());

  const handleUpdateStatus = (id: string, status: ReportItem['status']) => {
    SyllabusRepository.updateReportStatus(id, status);
    setReports(SyllabusRepository.getReports());
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Student Feedback</span>
          <h1 className="text-3xl font-extrabold tracking-tight">Issue Reports</h1>
          <p className="text-xs text-zinc-400 mt-0.5">Review student submissions regarding syllabus corrections or broken resources.</p>
        </div>

        <div className="space-y-4">
          {reports.length === 0 ? (
            <Card className="bg-zinc-900 border-zinc-800 p-8 text-center text-xs text-zinc-500">
              No reports submitted by students.
            </Card>
          ) : (
            reports.map(rep => (
              <Card key={rep.id} className="bg-zinc-900 border-zinc-800 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant={rep.status === 'Resolved' ? 'green' : rep.status === 'In Review' ? 'amber' : 'red'}>
                      {rep.status}
                    </Badge>
                    <span className="text-xs font-bold text-white">{rep.category}</span>
                  </div>
                  <span className="text-xs text-zinc-500">{rep.createdAt}</span>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-950/60 p-3 rounded-lg border border-zinc-800">
                  {rep.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                  <span className="text-[11px] text-zinc-500">Submitted by: {rep.studentName || 'Anonymous'}</span>

                  <div className="flex items-center gap-2">
                    {rep.status !== 'Resolved' && (
                      <Button size="sm" onClick={() => handleUpdateStatus(rep.id, 'Resolved')} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Mark Resolved
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
