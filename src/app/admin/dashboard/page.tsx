'use client';

import React from 'react';
import Link from 'next/link';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { BookOpen, Layers, FileText, GitBranch, AlertTriangle, Plus, Eye, History } from 'lucide-react';

export default function AdminDashboardPage() {
  const subjects = SyllabusRepository.getSubjects();
  const allTopics = SyllabusRepository.getTopics();
  const resources = SyllabusRepository.getResources();
  const versions = SyllabusRepository.getVersions();
  const reports = SyllabusRepository.getReports();
  const logs = SyllabusRepository.getChangeLogs();

  const activeVersion = versions.find(v => v.status === 'Published') || versions[0];
  const pendingReports = reports.filter(r => r.status === 'Pending' || r.status === 'In Review');

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">CMS Control Center</span>
            <h1 className="text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
            <p className="text-xs text-zinc-400 mt-1">Manage syllabus content, versioning, videos, PDFs, and student reports without source code edits.</p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/admin/subjects">
              <Button className="bg-white text-zinc-950 hover:bg-zinc-200 font-bold gap-1.5 text-xs">
                <Plus className="w-4 h-4" /> Add Subject
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-zinc-900 border-zinc-800 p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-semibold uppercase">Total Subjects</span>
              <BookOpen className="w-4 h-4 text-blue-400" />
            </div>
            <span className="text-3xl font-extrabold text-white">{subjects.length}</span>
            <span className="block text-[11px] text-zinc-500 mt-1">JNTUK R23 Courses</span>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-semibold uppercase">Total Topics</span>
              <Layers className="w-4 h-4 text-purple-400" />
            </div>
            <span className="text-3xl font-extrabold text-white">{allTopics.length}</span>
            <span className="block text-[11px] text-zinc-500 mt-1">Syllabus Learning Units</span>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-semibold uppercase">Resources</span>
              <FileText className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-3xl font-extrabold text-white">{resources.length}</span>
            <span className="block text-[11px] text-zinc-500 mt-1">Videos & PDFs</span>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-semibold uppercase">Pending Reports</span>
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
            <span className="text-3xl font-extrabold text-white">{pendingReports.length}</span>
            <span className="block text-[11px] text-zinc-500 mt-1">Student Feedback</span>
          </Card>
        </div>

        {/* Syllabus Version Indicator */}
        <Card className="bg-zinc-900 border-zinc-800 p-6 flex items-center justify-between">
          <div>
            <Badge variant="green" className="mb-1">LIVE PUBLISHED VERSION</Badge>
            <h3 className="text-xl font-bold text-white">{activeVersion?.versionName} ({activeVersion?.regulation})</h3>
            <p className="text-xs text-zinc-400 mt-1">{activeVersion?.notes}</p>
          </div>
          <Link href="/admin/versions">
            <Button variant="outline" size="sm" className="bg-zinc-800 border-zinc-700 text-zinc-200">
              Manage Versions
            </Button>
          </Link>
        </Card>

        {/* Recent Audit Logs */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <History className="w-4 h-4 text-zinc-400" /> Recent Content Change History
          </h2>

          <Card className="bg-zinc-900 border-zinc-800 p-4 space-y-3">
            {logs.slice(0, 5).map(log => (
              <div key={log.id} className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white mr-2">[{log.action}]</span>
                  <span className="text-zinc-300">{log.entityName}</span>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{log.details}</p>
                </div>
                <span className="text-[10px] text-zinc-400 shrink-0">{log.timestamp}</span>
              </div>
            ))}
          </Card>
        </div>
      </main>
    </div>
  );
}
