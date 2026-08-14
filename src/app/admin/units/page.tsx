'use client';

import React, { useState } from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Plus, Edit2, Layers, BookOpen, Check } from 'lucide-react';
import { Unit, Topic } from '@/lib/types';

export default function AdminUnitsPage() {
  const subjects = SyllabusRepository.getSubjects();
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0]?.id || 'sub-dbms');

  const units = SyllabusRepository.getUnits(selectedSubjectId);
  const topics = SyllabusRepository.getTopics(undefined, selectedSubjectId);

  const [isTopicModalOpen, setIsTopicModalOpen] = useState(false);
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);

  const [topicTitle, setTopicTitle] = useState('');
  const [simpleExplanation, setSimpleExplanation] = useState('');
  const [keyConceptsStr, setKeyConceptsStr] = useState('');
  const [example, setExample] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [targetUnitId, setTargetUnitId] = useState(units[0]?.id || '');

  const handleOpenAddTopic = (unitId: string) => {
    setEditingTopic(null);
    setTargetUnitId(unitId);
    setTopicTitle('');
    setSimpleExplanation('');
    setKeyConceptsStr('');
    setExample('');
    setDifficulty('Medium');
    setIsTopicModalOpen(true);
  };

  const handleSaveTopic = (e: React.FormEvent) => {
    e.preventDefault();
    const keyConcepts = keyConceptsStr.split('\n').filter(s => s.trim().length > 0);

    const newTopic: Topic = {
      id: editingTopic ? editingTopic.id : `topic-${Date.now()}`,
      unitId: targetUnitId,
      subjectId: selectedSubjectId,
      title: topicTitle,
      simpleExplanation,
      keyConcepts: keyConcepts.length > 0 ? keyConcepts : ['Core concept point'],
      example,
      importantPoints: ['Exam focused key point'],
      difficulty,
      displayOrder: editingTopic ? editingTopic.displayOrder : topics.length + 1,
      status: 'Published',
    };

    SyllabusRepository.saveTopic(newTopic);
    SyllabusRepository.logChange(
      editingTopic ? 'EDIT' : 'ADD',
      'Topic',
      newTopic.id,
      newTopic.title,
      `${editingTopic ? 'Updated' : 'Added'} topic "${newTopic.title}"`
    );

    setIsTopicModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-6 overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">CMS Topic Hierarchy</span>
            <h1 className="text-3xl font-extrabold tracking-tight">Units & Topics CMS</h1>
            <p className="text-xs text-zinc-400 mt-0.5">Manage unit modules, topics, explanations, and subtopics for concept maps.</p>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-zinc-400 font-semibold">Filter Subject:</label>
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-xs font-bold text-white"
            >
              {subjects.map(s => <option key={s.id} value={s.id}>{s.code} — {s.name}</option>)}
            </select>
          </div>
        </div>

        {/* Units List */}
        <div className="space-y-6">
          {units.map(unit => {
            const unitTopics = topics.filter(t => t.unitId === unit.id);

            return (
              <Card key={unit.id} className="bg-zinc-900 border-zinc-800 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div>
                    <span className="text-xs font-bold text-blue-400 uppercase">Unit {unit.unitNumber}</span>
                    <h3 className="text-lg font-bold text-white">{unit.title}</h3>
                  </div>

                  <Button onClick={() => handleOpenAddTopic(unit.id)} size="sm" className="bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-bold gap-1">
                    <Plus className="w-3.5 h-3.5" /> Add Topic
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {unitTopics.map(t => (
                    <div key={t.id} className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800 flex items-center justify-between">
                      <div>
                        <Badge variant={t.difficulty === 'Easy' ? 'green' : t.difficulty === 'Medium' ? 'amber' : 'red'}>
                          {t.difficulty}
                        </Badge>
                        <h4 className="text-sm font-bold text-white mt-1">{t.title}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </main>

      {/* Add / Edit Topic Modal */}
      <Modal
        isOpen={isTopicModalOpen}
        onClose={() => setIsTopicModalOpen(false)}
        title="Add / Edit Topic Content"
      >
        <form onSubmit={handleSaveTopic} className="space-y-4">
          <Input label="Topic Title" placeholder="e.g. Relational Algebra Operations" value={topicTitle} onChange={(e) => setTopicTitle(e.target.value)} required />

          <div className="space-y-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Difficulty</label>
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as any)} className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900">
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Simple Beginner Explanation</label>
            <textarea rows={3} value={simpleExplanation} onChange={(e) => setSimpleExplanation(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900" required></textarea>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">Key Concepts (One per line)</label>
            <textarea rows={3} value={keyConceptsStr} onChange={(e) => setKeyConceptsStr(e.target.value)} placeholder="Selection: Filters rows&#10;Projection: Selects columns" className="w-full px-3 py-2 border rounded-lg text-sm text-zinc-900"></textarea>
          </div>

          <Input label="Concrete Example (Optional)" value={example} onChange={(e) => setExample(e.target.value)} />

          <Button type="submit" className="w-full font-bold">Save Topic</Button>
        </form>
      </Modal>
    </div>
  );
}
