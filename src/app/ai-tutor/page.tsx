'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SyllabusRepository } from '@/lib/db/repository';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Bot, Send, Sparkles, RefreshCw, BookOpen, CheckCircle, HelpCircle } from 'lucide-react';
import { AiChatMessage } from '@/lib/types';

function AiTutorContent() {
  const searchParams = useSearchParams();
  const topicId = searchParams.get('topicId') || undefined;
  const subjectId = searchParams.get('subjectId') || undefined;

  const topic = topicId ? SyllabusRepository.getTopicById(topicId) : undefined;
  const subject = subjectId ? SyllabusRepository.getSubjectById(subjectId) : topic ? SyllabusRepository.getSubjectById(topic.subjectId) : undefined;

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hello! I am your TECH MATE AI Tutor grounded in JNTUK R23 engineering curriculum. ${
        topic ? `We are currently focused on **${topic.title}** (${subject?.name || ''}).` : subject ? `We are currently studying **${subject.name}**.` : 'Ask me any engineering concept or revision question!'
      }`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickActions = [
    { label: 'Explain simply', prompt: `Explain ${topic?.title || subject?.name || 'this concept'} simply with beginner friendly terms.` },
    { label: 'Step-by-step breakdown', prompt: `Give me a step-by-step breakdown of ${topic?.title || 'the process'}.` },
    { label: 'Exam Practice Questions', prompt: `Generate 3 JNTUK university practice questions on ${topic?.title || subject?.name || 'this topic'}.` },
    { label: 'Key Revision Notes', prompt: `Summarize essential exam revision points for ${topic?.title || subject?.name || 'this subject'}.` },
  ];

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = customPrompt || inputPrompt;
    if (!promptToSend.trim() || isLoading) return;

    const userMsg: AiChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: promptToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customPrompt) setInputPrompt('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: promptToSend,
          topicId: topic?.id,
          subjectId: subject?.id,
        }),
      });

      const data = await res.json();

      const aiMsg: AiChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.text || 'Unable to generate response.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      const errorMsg: AiChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: 'AI Tutor is temporarily unavailable. Please try again later.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="blue">Visual-First AI Tutor</Badge>
            {subject && <Badge variant="neutral">{subject.code}</Badge>}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
            AI Engineering Tutor
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
            Syllabus-aware context retrieval for JNTUK B.Tech courses.
          </p>
        </div>

        {topic && (
          <Card className="p-3 bg-zinc-900 text-white border-zinc-800 text-xs">
            <span className="text-zinc-400 block text-[10px] uppercase tracking-wider font-semibold">Active Syllabus Topic:</span>
            <span className="font-bold text-sm">{topic.title}</span>
          </Card>
        )}
      </div>

      {/* Quick Action Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {quickActions.map((qa, i) => (
          <button
            key={i}
            onClick={() => handleSend(qa.prompt)}
            disabled={isLoading}
            className="px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 shrink-0 transition-colors shadow-subtle flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>{qa.label}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Feed */}
      <Card className="p-4 sm:p-6 min-h-[450px] max-h-[600px] overflow-y-auto flex flex-col justify-between space-y-4 shadow-card">
        <div className="space-y-4">
          {messages.map(m => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-subtle">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-zinc-900 text-white rounded-br-none'
                  : 'bg-zinc-100 text-zinc-900 border border-zinc-200/80 rounded-bl-none font-sans whitespace-pre-wrap'
              }`}>
                {m.text}
                <span className={`block text-[9px] mt-1 font-medium ${m.sender === 'user' ? 'text-zinc-400 text-right' : 'text-zinc-400'}`}>
                  {m.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-zinc-400 font-semibold p-2">
              <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
              <span>Grounded AI is reading syllabus context...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="pt-4 border-t border-zinc-100 flex gap-2"
        >
          <input
            type="text"
            placeholder="Ask a question about your university syllabus..."
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-white border border-zinc-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
          <Button type="submit" disabled={isLoading || !inputPrompt.trim()} className="gap-2 font-bold px-5">
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default function AiTutorPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs text-zinc-500">Loading AI Tutor workspace...</div>}>
        <AiTutorContent />
      </Suspense>
      <BottomNav />
    </div>
  );
}
