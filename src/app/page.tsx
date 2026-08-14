'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Bot, Network, Shield, Sparkles, CheckCircle2, FileText, Video } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      {/* Background Subtle Ambient Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800/40 via-zinc-950 to-zinc-950 pointer-events-none"></div>

      {/* Top Bar */}
      <header className="relative z-10 border-b border-zinc-800/80 px-6 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-zinc-950 font-black flex items-center justify-center text-lg shadow-lg">
            TM
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-tight text-white leading-none">
              TECH MATE
            </h1>
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase block mt-0.5">
              LEARN • BUILD • SUCCEED
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/help" className="text-xs text-zinc-400 hover:text-white transition-colors">
            Help & Support
          </Link>
          <Link href="/admin/login">
            <Button variant="outline" size="sm" className="bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center flex-1 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 text-xs font-semibold text-zinc-300 mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Official JNTUK R23 B.Tech Curriculum Platform</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]">
          Syllabus-Driven Learning Built For Engineering Students.
        </h1>

        <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed font-normal">
          Explore complete 4-year B.Tech course structures, ask syllabus-grounded AI Tutors, generate visual interactive concept maps, watch verified faculty lectures, and practice topic quizzes.
        </p>

        {/* Primary Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link href="/onboarding" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto bg-white text-zinc-950 hover:bg-zinc-200 text-base font-bold px-8 py-3.5 rounded-xl gap-2 shadow-2xl">
              <span>Start Learning Now</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>

          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800 text-base font-semibold px-8 py-3.5 rounded-xl">
              Quick Syllabus View
            </Button>
          </Link>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left w-full">
          <div className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm">
            <BookOpen className="w-6 h-6 text-blue-400 mb-3" />
            <h3 className="text-base font-bold text-white">4-Year Curriculum Hierarchy</h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              JNTUK R23 CSE (AI & DS) structure covering Years 1–4, 8 Semesters, Units, and Topics without invented data.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm">
            <Bot className="w-6 h-6 text-emerald-400 mb-3" />
            <h3 className="text-base font-bold text-white">Syllabus-Aware AI Tutor</h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Get grounded, step-by-step explanations, practice questions, and exam preparation assistance without hallucination.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm">
            <Network className="w-6 h-6 text-purple-400 mb-3" />
            <h3 className="text-base font-bold text-white">Interactive Concept Maps</h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Visualize topic hierarchies with React Flow maps, customizable size nodes, and mobile gesture support.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-900 px-6 py-6 text-center text-xs text-zinc-500 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-semibold text-zinc-400">TECH MATE</span> — LEARN • BUILD • SUCCEED
        </div>
        <div className="flex items-center gap-4 text-zinc-400">
          <span>Official JNTUK R23 Curriculum</span>
          <span>•</span>
          <Link href="/help" className="hover:text-white transition-colors">Support Portal</Link>
        </div>
      </footer>
    </div>
  );
}
