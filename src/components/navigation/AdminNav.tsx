'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  FileText,
  GitBranch,
  AlertTriangle,
  History,
  Settings,
  Eye,
  LogOut,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('techmate_admin_logged_in');
    router.push('/admin/login');
  };

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/subjects', label: 'Subjects CMS', icon: BookOpen },
    { href: '/admin/units', label: 'Units & Topics', icon: Layers },
    { href: '/admin/resources', label: 'Resources (Videos & PDFs)', icon: FileText },
    { href: '/admin/versions', label: 'Versions & Diffs', icon: GitBranch },
    { href: '/admin/reports', label: 'Student Reports', icon: AlertTriangle },
    { href: '/admin/audit', label: 'Change Log History', icon: History },
    { href: '/admin/settings', label: 'Support Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col justify-between p-4 shrink-0 min-h-screen text-white">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-lg bg-white text-zinc-950 font-black flex items-center justify-center text-sm shadow-md">
            TM
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-tight text-white block">
              TECH MATE Admin
            </span>
            <span className="text-[9px] font-bold text-emerald-400 uppercase block">
              Authenticated: akash@69
            </span>
          </div>
        </div>

        {/* Links */}
        <nav className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-subtle'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-4 border-t border-zinc-800">
        <Link href="/dashboard" target="_blank">
          <Button variant="outline" size="sm" className="w-full justify-center gap-1.5 text-xs bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white">
            <Eye className="w-3.5 h-3.5" />
            <span>Preview as Student</span>
          </Button>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-950/40 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
