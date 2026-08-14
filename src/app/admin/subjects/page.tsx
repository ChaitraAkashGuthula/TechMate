'use client';

import React, { useState } from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Plus, Edit2, Archive, RotateCcw, BookOpen, Check } from 'lucide-react';
import { Subject } from '@/lib/types';

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>(SyllabusRepository.getSubjects());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [credits, setCredits] = useState<number>(3);
  const [category, setCategory] = useState('Professional Core');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState<number>(2);
  const [semNumber, setSemNumber] = useState<number>(1);

  const refreshList = () => {
    setSubjects(SyllabusRepository.getSubjects());
  };

  const handleOpenAdd = () => {
    setEditingSubject(null);
    setCode('');
    setName('');
    setCredits(3);
    setCategory('Professional Core');
    setDescription('');
    setYear(2);
    setSemNumber(1);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sub: Subject) => {
    setEditingSubject(sub);
    setCode(sub.code);
    setName(sub.name);
    setCredits(sub.credits);
    setCategory(sub.category);
    setDescription(sub.description);
    setYear(sub.year);
    setSemNumber(sub.semNumber);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newSubject: Subject = {
      id: editingSubject ? editingSubject.id : `sub-${Date.now()}`,
      code,
      name,
      credits,
      category,
      description,
      year,
      semNumber,
      semesterId: `sem-${year}-${semNumber}`,
      branchId: 'cse-aids',
      displayOrder: editingSubject ? editingSubject.displayOrder : subjects.length + 1,
      status: 'Published',
    };

    SyllabusRepository.saveSubject(newSubject);
    SyllabusRepository.logChange(
      editingSubject ? 'EDIT' : 'ADD',
      'Subject',
      newSubject.id,
      newSubject.name,
      `${editingSubject ? 'Updated' : 'Added'} ${newSubject.code} (${newSubject.name})`
    );

    refreshList();
    setIsModalOpen(false);
  };

  const handleArchive = (id: string, name: string) => {
    SyllabusRepository.archiveSubject(id);
    SyllabusRepository.logChange('ARCHIVE', 'Subject', id, name, `Archived subject ${name}`);
    refreshList();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">CMS Syllabus Management</span>
            <h1 className="text-3xl font-extrabold tracking-tight">Subjects CMS</h1>
            <p className="text-xs text-zinc-400 mt-0.5">Add, edit, or archive university subjects without altering application code.</p>
          </div>

          <Button onClick={handleOpenAdd} className="bg-white text-zinc-950 hover:bg-zinc-200 font-bold gap-1.5 text-xs">
            <Plus className="w-4 h-4" /> Add New Subject
          </Button>
        </div>

        {/* Subjects Table / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subjects.map(sub => (
            <Card key={sub.id} className="bg-zinc-900 border-zinc-800 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400 uppercase">{sub.code} • Year {sub.year}-{sub.semNumber}</span>
                <Badge variant={sub.status === 'Published' ? 'green' : 'neutral'}>{sub.status}</Badge>
              </div>

              <h3 className="text-lg font-bold text-white leading-snug">{sub.name}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">{sub.description}</p>

              <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-zinc-500">{sub.credits} Credits • {sub.category}</span>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleOpenEdit(sub)} className="bg-zinc-800 border-zinc-700 text-white gap-1 text-xs">
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleArchive(sub.id, sub.name)} className="gap-1 text-xs">
                    <Archive className="w-3.5 h-3.5" /> Archive
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingSubject ? 'Edit Subject Details' : 'Add New Curriculum Subject'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Subject Code" placeholder="e.g. R2321051" value={code} onChange={(e) => setCode(e.target.value)} required />
            <Input label="Credits" type="number" value={credits} onChange={(e) => setCredits(Number(e.target.value))} required />
          </div>

          <Input label="Subject Name" placeholder="e.g. Database Management Systems" value={name} onChange={(e) => setName(e.target.value)} required />

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Year</label>
              <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900">
                {[1, 2, 3, 4].map(y => <option key={y} value={y}>{y} Year</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Semester</label>
              <select value={semNumber} onChange={(e) => setSemNumber(Number(e.target.value))} className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900">
                <option value={1}>1st Sem (X-1)</option>
                <option value={2}>2nd Sem (X-2)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900"
              required
            ></textarea>
          </div>

          <Button type="submit" className="w-full font-bold">
            {editingSubject ? 'Save Changes' : 'Publish Subject'}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
