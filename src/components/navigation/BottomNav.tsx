'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Bot, Network, BarChart2, User, HelpCircle } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  const links = [
    { href: '/dashboard', label: 'Home', icon: BookOpen },
    { href: '/syllabus', label: 'Syllabus', icon: BookOpen },
    { href: '/ai-tutor', label: 'AI Tutor', icon: Bot },
    { href: '/concept-map', label: 'Concept', icon: Network },
    { href: '/quizzes', label: 'Quizzes', icon: BarChart2 },
    { href: '/help', label: 'Help', icon: HelpCircle },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200 px-2 py-1.5 shadow-lg">
      <div className="grid grid-cols-6 items-center">
        {links.map(link => {
          const Icon = link.icon;
          const isActive = pathname === link.href || (link.href !== '/dashboard' && pathname.startsWith(link.href));

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center justify-center py-1 rounded-lg transition-colors ${
                isActive ? 'text-zinc-950 font-bold' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              <span className="text-[10px] mt-0.5 font-medium leading-none">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
