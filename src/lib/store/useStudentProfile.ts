'use client';

import { useState, useEffect } from 'react';
import { StudentProfile } from '../types';

const PROFILE_KEY = 'techmate_student_profile';

const DEFAULT_PROFILE: StudentProfile = {
  name: 'Student',
  year: 2,
  branchId: 'cse-aids',
  branchName: 'CSE (AI & DS)',
  createdDate: new Date().toISOString(),
  streakDays: 3,
  lastActiveDate: new Date().toISOString(),
};

export function useStudentProfile() {
  const [profile, setProfileState] = useState<StudentProfile>(DEFAULT_PROFILE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(PROFILE_KEY);
      if (stored) {
        setProfileState(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load profile:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const saveProfile = (newProfile: Partial<StudentProfile>) => {
    const updated = { ...profile, ...newProfile };
    setProfileState(updated);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save profile:', e);
    }
  };

  const isProfileComplete = Boolean(profile.name && profile.name !== 'Student' && profile.year && profile.branchId);

  return { profile, saveProfile, isLoaded, isProfileComplete };
}
