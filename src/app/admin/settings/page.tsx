'use client';

import React, { useState } from 'react';
import { SyllabusRepository } from '@/lib/db/repository';
import { AdminNav } from '@/components/navigation/AdminNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Settings, Save, CheckCircle2 } from 'lucide-react';

export default function AdminSettingsPage() {
  const currentSettings = SyllabusRepository.getSettings();

  const [instagramHandle, setInstagramHandle] = useState(currentSettings.instagramHandle);
  const [supportEmail, setSupportEmail] = useState(currentSettings.supportEmail);
  const [supportDescription, setSupportDescription] = useState(currentSettings.supportDescription);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...currentSettings,
      instagramHandle,
      supportEmail,
      supportDescription,
    };

    SyllabusRepository.saveSettings(updated);
    SyllabusRepository.logChange('EDIT', 'Settings', 'app-settings', 'Support Settings', 'Updated support Instagram handle & contact email');

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      <AdminNav />

      <main className="flex-1 p-8 space-y-6 overflow-y-auto max-w-4xl">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Dynamic Configuration</span>
          <h1 className="text-3xl font-extrabold tracking-tight">Support Settings</h1>
          <p className="text-xs text-zinc-400 mt-0.5">Edit support contact details. Changes immediately update student /help portal views.</p>
        </div>

        <Card className="bg-zinc-900 border-zinc-800 p-6 space-y-6">
          {isSaved && (
            <div className="p-3 bg-emerald-950/80 border border-emerald-800 rounded-lg text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Settings updated successfully! Student portal reflects new information.</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4 text-zinc-900">
            <Input
              label="Support Instagram Handle"
              value={instagramHandle}
              onChange={(e) => setInstagramHandle(e.target.value)}
              required
            />

            <Input
              label="Support Email Address"
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              required
            />

            <div className="space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Support Portal Description
              </label>
              <textarea
                rows={3}
                value={supportDescription}
                onChange={(e) => setSupportDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-white"
                required
              ></textarea>
            </div>

            <Button type="submit" className="bg-white text-zinc-950 hover:bg-zinc-200 font-bold gap-2 text-xs py-2.5">
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </Button>
          </form>
        </Card>
      </main>
    </div>
  );
}
