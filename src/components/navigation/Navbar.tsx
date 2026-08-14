'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Bot, Network, HelpCircle, User, Shield, HelpCircle as HelpIcon, BarChart2 } from 'lucide-react';
import { useStudentProfile } from '@/lib/store/useStudentProfile';

export function Navbar() {
  const pathname = usePathname();
  const { profile } = useStudentProfile();
  const isAdmin = pathname.startsWith('/admin');

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: BookOpen },
    { href: '/syllabus', label: 'Syllabus', icon: BookOpen },
    { href: '/ai-tutor', label: 'AI Tutor', icon: Bot },
    { href: '/concept-map', label: 'Concept Maps', icon: Network },
    { href: '/quizzes', label: 'Quizzes', icon: BarChart2 },
    { href: '/progress', label: 'Progress', icon: User },
    { href: '/help', label: 'Help & Support', icon: HelpIcon },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-zinc-900 flex items-center justify-center text-white font-bold text-base shadow-subtle group-hover:scale-105 transition-transform">
            TM
          </div>
          <div>
            <span className="font-extrabold text-lg text-zinc-900 tracking-tight block leading-tight">
              TECH MATE
            </span>
            <span className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase block">
              LEARN • BUILD • SUCCEED
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        {!isAdmin && (
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => {
              const Icon = link.icon;
              const isActive = pathname === link.href || (link.href !== '/dashboard' && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-900 text-white shadow-subtle'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {!isAdmin && (
            <Link
              href="/onboarding"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>{profile.name} ({profile.branchName.split(' ')[0]})</span>
            </Link>
          )}

          <Link
            href={isAdmin ? "/dashboard" : "/admin/login"}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-800 hover:bg-zinc-200 transition-colors"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{isAdmin ? "Student View" : "Admin CMS"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
