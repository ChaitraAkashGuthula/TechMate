'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SyllabusRepository } from '@/lib/db/repository';
import { Topic } from '@/lib/types';
import { useProgress } from '@/lib/store/useProgress';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import {
  ArrowLeft,
  CheckCircle2,
  Bot,
  Network,
  Video,
  FileText,
  Sparkles,
  BookOpen,
  Send,
  HelpCircle,
  BarChart2
} from 'lucide-react';

export default function TopicLearningPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { getTopicStatus, setTopicStatus, markTopicStudied } = useProgress();

  const topic = SyllabusRepository.getTopicById(id);
  const subject = topic ? SyllabusRepository.getSubjectById(topic.subjectId) : undefined;
  const resources = SyllabusRepository.getResources(topic?.subjectId, topic?.unitId, topic?.id);

  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponses, setAiResponses] = useState<{ query: string; answer: string }[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    if (id) markTopicStudied(id);
  }, [id, markTopicStudied]);

  if (!topic) {
    return (
      <div className="min-h-screen bg-zinc-50 flex flex-col">
        <Navbar />
        <main className="max-w-md mx-auto my-auto p-6 text-center">
          <h2 className="text-xl font-bold text-zinc-900">Topic Not Found</h2>
          <p className="text-xs text-zinc-600 mt-1">This syllabus topic does not exist in the database.</p>
          <Button onClick={() => router.push('/syllabus')} className="mt-4">Back to Syllabus</Button>
        </main>
      </div>
    );
  }

  const currentStatus = getTopicStatus(topic.id);
  const isDone = currentStatus === 'Completed';

  const toggleCompletion = () => {
    setTopicStatus(topic.id, isDone ? 'Not Started' : 'Completed');
  };

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || isAiLoading) return;

    const query = aiQuestion;
    setAiQuestion('');
    setIsAiLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: query,
          topicId: topic.id,
          subjectId: topic.subjectId,
        }),
      });
      const data = await res.json();
      setAiResponses(prev => [{ query, answer: data.text || 'Unable to load response' }, ...prev]);
    } catch (err) {
      setAiResponses(prev => [{ query, answer: 'AI Tutor is temporarily unavailable. Please try again later.' }, ...prev]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const relatedTopics: Topic[] = (topic.relatedTopicIds || [])
    .map(relId => SyllabusRepository.getTopicById(relId))
    .filter((t): t is Topic => Boolean(t));

  const videoResources = resources.filter(r => r.type === 'YouTube');

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        {/* Top Back Navigation */}
        <Link href={subject ? `/subjects/${subject.id}` : "/syllabus"} className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to {subject?.name || 'Subject'}
        </Link>

        {/* Topic Header Card */}
        <Card className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{subject?.code}</span>
                <Badge variant={topic.difficulty === 'Easy' ? 'green' : topic.difficulty === 'Medium' ? 'amber' : 'red'}>
                  Difficulty: {topic.difficulty}
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
                {topic.title}
              </h1>
            </div>

            <Button
              onClick={toggleCompletion}
              variant={isDone ? 'secondary' : 'primary'}
              size="lg"
              className="gap-2 font-bold shrink-0"
            >
              <CheckCircle2 className={`w-5 h-5 ${isDone ? 'text-emerald-600' : ''}`} />
              <span>{isDone ? 'Topic Completed' : 'Mark Completed'}</span>
            </Button>
          </div>

          {/* 1. Simple Explanation */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> Simple Explanation
            </h3>
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 text-sm text-zinc-800 leading-relaxed">
              {topic.simpleExplanation}
            </div>
          </div>

          {/* 2. Key Concepts */}
          {topic.keyConcepts && topic.keyConcepts.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-600">Key Concepts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {topic.keyConcepts.map((concept, i) => (
                  <div key={i} className="p-3 bg-zinc-50 rounded-xl border border-zinc-200 text-xs text-zinc-800 font-medium leading-normal">
                    • {concept}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Example */}
          {topic.example && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-600">Concrete Example</h3>
              <div className="p-4 bg-purple-50/50 border border-purple-100 rounded-xl text-xs text-zinc-800 leading-relaxed font-mono">
                {topic.example}
              </div>
            </div>
          )}

          {/* 4. Important Points */}
          {topic.importantPoints && topic.importantPoints.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700">Important Exam Revision Points</h3>
              <ul className="space-y-2">
                {topic.importantPoints.map((pt, i) => (
                  <li key={i} className="p-3 bg-amber-50/50 border border-amber-200/80 rounded-xl text-xs text-amber-900 font-medium">
                    ✓ {pt}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* Quick Tools Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href={`/concept-map?topicId=${topic.id}&subjectId=${topic.subjectId}`}>
            <Card hoverEffect className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Concept Map Generator</h4>
                  <span className="text-xs text-zinc-500">Visual Flowchart for {topic.title}</span>
                </div>
              </div>
              <Button size="sm" variant="outline">View Map</Button>
            </Card>
          </Link>

          <Link href={`/quizzes?topicId=${topic.id}&subjectId=${topic.subjectId}`}>
            <Card hoverEffect className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <BarChart2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Topic Practice Quiz</h4>
                  <span className="text-xs text-zinc-500">Test understanding with MCQs</span>
                </div>
              </div>
              <Button size="sm" variant="outline">Start Quiz</Button>
            </Card>
          </Link>
        </div>

        {/* Video Resources Section */}
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
            <Video className="w-5 h-5 text-rose-600" />
            <span>Video Learning Resources</span>
          </h3>

          {videoResources.length === 0 ? (
            <div className="p-6 text-center bg-zinc-50 rounded-xl border border-zinc-200">
              <p className="text-xs font-semibold text-zinc-600">Video resources are currently unavailable.</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">This feature may be updated by administrators in the future.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {videoResources.map(res => (
                <a
                  key={res.id}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-zinc-200 hover:border-rose-300 bg-white transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                      <Video className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-900 group-hover:text-rose-600 transition-colors">{res.title}</h4>
                      <span className="text-[10px] text-zinc-500">{res.channelOrSource || 'Verified Faculty'}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">Watch Video</Button>
                </a>
              ))}
            </div>
          )}
        </Card>

        {/* AI Tutor Widget */}
        <Card className="p-6 space-y-4 shadow-card border-zinc-200">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <Bot className="w-5 h-5 text-blue-600" />
              <span>Ask AI Tutor about {topic.title}</span>
            </h3>
            <Badge variant="blue">Syllabus Grounded</Badge>
          </div>

          <form onSubmit={handleAiAsk} className="flex gap-2">
            <Input
              placeholder={`Ask a question (e.g. "Explain ${topic.title} step-by-step with an example")`}
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              disabled={isAiLoading}
              className="text-xs"
            />
            <Button type="submit" disabled={isAiLoading || !aiQuestion.trim()} className="gap-1 font-bold">
              <Send className="w-4 h-4" />
              <span>Ask</span>
            </Button>
          </form>

          {/* AI Response History */}
          {aiResponses.length > 0 && (
            <div className="space-y-3 pt-2">
              {aiResponses.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2 text-xs">
                  <div className="font-bold text-zinc-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Q: {item.query}
                  </div>
                  <div className="text-zinc-700 whitespace-pre-wrap leading-relaxed font-sans border-t border-zinc-200/60 pt-2">
                    {item.answer}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Related Topics */}
        {relatedTopics.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Related Syllabus Topics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedTopics.map(rel => (
                <Link key={rel.id} href={`/topics/${rel.id}`}>
                  <Card hoverEffect className="p-3.5 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-zinc-900">{rel.title}</h4>
                      <span className="text-[10px] text-zinc-500">Difficulty: {rel.difficulty}</span>
                    </div>
                    <Button size="sm" variant="ghost">Study</Button>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
