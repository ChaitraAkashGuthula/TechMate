'use client';

import React from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { History } from 'lucide-react';

export default function AdminAuditPage() {
  const logs = SyllabusRepository.getChangeLogs();

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Audit Trail</span>
          <h1 className="text-3xl font-extrabold tracking-tight">Content Change History</h1>
          <p className="text-xs text-zinc-400 mt-0.5">Complete chronological trace of all admin content modifications.</p>
        </div>

        <Card className="bg-zinc-900 border-zinc-800 p-6 space-y-4">
          <div className="space-y-3">
            {logs.map(log => (
              <div key={log.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={log.action === 'ADD' ? 'green' : log.action === 'EDIT' ? 'amber' : 'purple'}>
                      {log.action}
                    </Badge>
                    <span className="font-bold text-white">{log.entityType}: {log.entityName}</span>
                  </div>
                  <p className="text-zinc-400">{log.details}</p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[11px] font-semibold text-emerald-400 block">{log.adminUsername}</span>
                  <span className="text-[10px] text-zinc-500">{log.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
