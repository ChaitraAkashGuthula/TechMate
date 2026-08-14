'use client';

import React, { useState } from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Plus, Video, FileText, ExternalLink, Archive, ShieldCheck } from 'lucide-react';
import { Resource } from '@/lib/types';

export default function AdminResourcesPage() {
  const [resources, setResources] = useState<Resource[]>(SyllabusRepository.getResources());
  const subjects = SyllabusRepository.getSubjects();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<Resource['type']>('YouTube');
  const [url, setUrl] = useState('');
  const [channelOrSource, setChannelOrSource] = useState('');
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || 'sub-dbms');
  const [isOfficialSyllabus, setIsOfficialSyllabus] = useState(false);

  const refreshList = () => {
    setResources(SyllabusRepository.getResources());
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newRes: Resource = {
      id: `res-${Date.now()}`,
      title,
      description,
      type,
      url,
      channelOrSource,
      subjectId,
      isOfficialSyllabus,
      fileSize: type === 'PDF' ? '2.1 MB' : undefined,
      displayOrder: resources.length + 1,
      status: 'Active',
      createdDate: new Date().toISOString().split('T')[0],
    };

    SyllabusRepository.saveResource(newRes);
    SyllabusRepository.logChange('ADD', 'Resource', newRes.id, newRes.title, `Added ${type} resource "${newRes.title}"`);
    refreshList();
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Resource CMS</span>
            <h1 className="text-3xl font-extrabold tracking-tight">YouTube & PDF Resources</h1>
            <p className="text-xs text-zinc-400 mt-0.5">Attach verified YouTube video links and official syllabus PDFs to subjects.</p>
          </div>

          <Button onClick={() => setIsModalOpen(true)} className="bg-white text-zinc-950 hover:bg-zinc-200 font-bold gap-1.5 text-xs">
            <Plus className="w-4 h-4" /> Add New Resource
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map(res => (
            <Card key={res.id} className="bg-zinc-900 border-zinc-800 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant={res.type === 'YouTube' ? 'red' : res.isOfficialSyllabus ? 'blue' : 'neutral'}>
                  {res.type === 'OfficialSyllabus' ? 'OFFICIAL SYLLABUS' : res.type}
                </Badge>
                <span className="text-xs text-zinc-500">{res.createdDate}</span>
              </div>

              <h3 className="text-base font-bold text-white leading-snug">{res.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{res.description}</p>
              <span className="text-[10px] text-zinc-500 block">Source: {res.channelOrSource}</span>

              <div className="pt-2 border-t border-zinc-800 flex justify-end">
                <a href={res.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="bg-zinc-800 border-zinc-700 text-white text-xs gap-1">
                    <span>Open Resource</span>
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Learning Resource">
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="Resource Title" placeholder="e.g. Complete ER Diagram Tutorial" value={title} onChange={(e) => setTitle(e.target.value)} required />

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Type</label>
              <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900">
                <option value="YouTube">YouTube Video</option>
                <option value="PDF">PDF Material</option>
                <option value="OfficialSyllabus">Official Syllabus Copy</option>
                <option value="External">External Link</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Attach to Subject</label>
              <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900">
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <Input label="Verified Resource URL" placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} required />
          <Input label="Channel / Faculty Source" placeholder="e.g. Gate Smashers / JNTU Kakinada" value={channelOrSource} onChange={(e) => setChannelOrSource(e.target.value)} required />

          <div className="space-y-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Description</label>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900" required></textarea>
          </div>

          {type === 'PDF' && (
            <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700">
              <input type="checkbox" checked={isOfficialSyllabus} onChange={(e) => setIsOfficialSyllabus(e.target.checked)} className="rounded" />
              <span>Mark explicitly as OFFICIAL SYLLABUS PDF</span>
            </label>
          )}

          <Button type="submit" className="w-full font-bold">Add Resource</Button>
        </form>
      </Modal>
    </div>
  );
}
