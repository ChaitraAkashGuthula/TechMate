'use client';

import React, { useState } from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { Navbar } from '@/components/navigation/Navbar';
import { BottomNav } from '@/components/navigation/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import {
  HelpCircle,
  Instagram,
  Mail,
  AlertTriangle,
  ChevronDown,
  Send,
  CheckCircle2,
  BookOpen,
  Bot,
  Network,
  BarChart2
} from 'lucide-react';
import { ReportItem } from '@/lib/types';

export default function HelpPortalPage() {
  const settings = SyllabusRepository.getSettings();

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const [reporterName, setReporterName] = useState('');
  const [category, setCategory] = useState<ReportItem['category']>('Incorrect syllabus');
  const [description, setDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const instagramLink = `https://instagram.com/${settings.instagramHandle.replace('@', '')}`;
  const mailtoLink = `mailto:${settings.supportEmail}`;

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    SyllabusRepository.submitReport({
      studentName: reporterName || 'Anonymous Student',
      category,
      description,
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsReportModalOpen(false);
      setDescription('');
      setReporterName('');
    }, 2000);
  };

  const faqs = [
    {
      q: 'How does TECH MATE work?',
      a: 'TECH MATE is a syllabus-driven learning platform for B.Tech students. Select your year, semester, subject, and unit to access beginner-friendly explanations, AI tutoring, concept maps, practice quizzes, and verified lectures.',
      icon: BookOpen,
    },
    {
      q: 'How does the AI Tutor work?',
      a: 'The AI Tutor retrieves grounded context from your university database (Subject, Unit, Topic) so that explanations and exam practice questions stay strictly within your JNTUK B.Tech curriculum.',
      icon: Bot,
    },
    {
      q: 'How do Concept Maps work?',
      a: 'Concept maps convert database unit hierarchies into interactive flowcharts using React Flow. You can drag, pan, zoom, click nodes for summaries, adjust map detail size (Small, Medium, Detailed), and mark topics completed.',
      icon: Network,
    },
    {
      q: 'How do Quizzes work?',
      a: 'Quizzes test your understanding using topic, unit, and subject Multiple Choice Questions (MCQs). Detailed explanations are provided for wrong answers along with weak topic tracking.',
      icon: BarChart2,
    },
    {
      q: 'How do I report incorrect syllabus or broken links?',
      a: 'Click the "Report an Issue" button below. Your report is directly logged into the Admin Portal where administrators can review, edit, and publish corrections without changing code.',
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col pb-20 md:pb-8">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        {/* Contact Banner */}
        <Card className="p-6 sm:p-8 text-center space-y-6 bg-white border-zinc-200 shadow-card">
          <div className="w-12 h-12 rounded-2xl bg-zinc-900 text-white flex items-center justify-center mx-auto shadow-subtle">
            <HelpCircle className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              Help & Support
            </h1>
            <p className="text-sm text-zinc-600 max-w-lg mx-auto leading-relaxed">
              Need help with TECH MATE? Contact our support team directly or report any syllabus discrepancies.
            </p>
          </div>

          {/* Social Contact Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold gap-2 hover:opacity-90">
                <Instagram className="w-4 h-4" />
                <span>Open Instagram ({settings.instagramHandle})</span>
              </Button>
            </a>

            <a href={mailtoLink} className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-bold gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>Contact via Email ({settings.supportEmail})</span>
              </Button>
            </a>
          </div>

          <div className="pt-4 border-t border-zinc-100 flex justify-center">
            <Button
              variant="secondary"
              onClick={() => setIsReportModalOpen(true)}
              className="gap-2 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100"
            >
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Report an Issue / Syllabus Correction</span>
            </Button>
          </div>
        </Card>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-zinc-900 tracking-tight">Frequently Asked Questions</h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaqIndex === i;
              const Icon = faq.icon;

              return (
                <Card key={i} className="p-0 overflow-hidden border-zinc-200">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-zinc-900 hover:bg-zinc-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{faq.q}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-zinc-600 leading-relaxed border-t border-zinc-100 pt-3 bg-zinc-50/50">
                      {faq.a}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </main>

      {/* Report Issue Modal */}
      <Modal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        title="Report an Issue to TECH MATE Administrators"
      >
        {isSubmitted ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="text-lg font-bold text-zinc-900">Report Submitted!</h4>
            <p className="text-xs text-zinc-600">Thank you. The admin team will review your report shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleReportSubmit} className="space-y-4">
            <Input
              label="Your Name (Optional)"
              placeholder="e.g. Akash Guthula"
              value={reporterName}
              onChange={(e) => setReporterName(e.target.value)}
            />

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                Issue Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-white border border-zinc-200 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900"
              >
                <option value="Incorrect syllabus">Incorrect syllabus information</option>
                <option value="Incorrect topic">Incorrect topic breakdown</option>
                <option value="Broken video">Broken video link</option>
                <option value="Broken PDF">Broken PDF resource</option>
                <option value="Incorrect explanation">Incorrect AI / topic explanation</option>
                <option value="Other">Other request</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                Issue Description
              </label>
              <textarea
                rows={4}
                required
                placeholder="Describe the issue or correction in detail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-zinc-200 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900"
              ></textarea>
            </div>

            <Button type="submit" className="w-full font-bold gap-2">
              <Send className="w-4 h-4" />
              <span>Submit Report</span>
            </Button>
          </form>
        )}
      </Modal>

      <BottomNav />
    </div>
  );
}
