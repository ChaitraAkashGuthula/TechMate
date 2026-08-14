import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'TECH MATE — LEARN • BUILD • SUCCEED',
  description: 'Official syllabus-driven educational web application for B.Tech students (JNTUK R23 CSE AI & Data Science). Includes syllabus navigation, visual concept maps, AI tutor, quizzes, and faculty resources.',
  keywords: ['TECH MATE', 'JNTUK R23', 'B.Tech Syllabus', 'AI & Data Science', 'Engineering Tutor', 'Concept Maps'],
  authors: [{ name: 'TECH MATE Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans antialiased bg-zinc-50 text-zinc-900 selection:bg-zinc-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
