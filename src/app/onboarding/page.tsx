'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStudentProfile } from '@/lib/store/useStudentProfile';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ArrowRight, BookOpen, UserCheck, Sparkles } from 'lucide-react';
import { INITIAL_BRANCHES } from '@/lib/db/mockData';

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, saveProfile } = useStudentProfile();

  const [name, setName] = useState(profile.name === 'Student' ? '' : profile.name);
  const [year, setYear] = useState<number>(profile.year || 2);
  const [branchId, setBranchId] = useState<string>(profile.branchId || 'cse-aids');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedBranch = INITIAL_BRANCHES.find(b => b.id === branchId);

    saveProfile({
      name: name.trim() || 'Student',
      year,
      branchId,
      branchName: selectedBranch ? selectedBranch.code : 'CSE (AI & DS)',
    });

    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-zinc-900 text-white font-black flex items-center justify-center text-xl mx-auto shadow-subtle">
            TM
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 tracking-tight">
            TECH MATE
          </h1>
          <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">
            LEARN • BUILD • SUCCEED
          </p>
        </div>

        {/* Onboarding Card */}
        <Card className="p-6 sm:p-8 shadow-2xl border-zinc-200">
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Fast Onboarding
            </div>
            <h2 className="text-xl font-extrabold text-zinc-900">Welcome to TECH MATE</h2>
            <p className="text-xs text-zinc-600 mt-1">
              Select your academic year and branch to customize your university syllabus view. No password required.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Student Name */}
            <Input
              label="Your Name"
              placeholder="e.g. Akash Guthula"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            {/* B.Tech Year */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                B.Tech Academic Year
              </label>

              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map(y => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setYear(y)}
                    className={`py-2.5 rounded-lg border text-sm font-semibold transition-all ${
                      year === y
                        ? 'border-zinc-900 bg-zinc-900 text-white shadow-subtle'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    {y}{y === 1 ? 'st' : y === 2 ? 'nd' : y === 3 ? 'rd' : 'th'} Year
                  </button>
                ))}
              </div>
            </div>

            {/* Course / Branch */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600">
                Course / Branch
              </label>

              <select
                value={branchId}
                onChange={(e) => setBranchId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-zinc-200 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900"
              >
                {INITIAL_BRANCHES.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.code} — {b.name}
                  </option>
                ))}
              </select>
            </div>

            <Button type="submit" size="lg" className="w-full gap-2 font-bold py-3 text-base mt-2">
              <span>Continue to Syllabus</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </Card>

        <p className="text-center text-xs text-zinc-500">
          Your profile and progress are saved locally on your device.
        </p>
      </div>
    </div>
  );
}
