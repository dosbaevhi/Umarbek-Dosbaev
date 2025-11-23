import React from 'react';
import { BookOpen, PenTool, Mic, Calendar, Star, Layout, Award } from 'lucide-react';
import { LessonCardProps, StudyPlanStep, SampleContent } from './types';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Writing', href: '#writing' },
  { label: 'Speaking', href: '#speaking' },
  { label: 'Vocabulary', href: '#vocabulary' },
  { label: 'Study Plans', href: '#plans' },
  { label: 'AI Assistant', href: '#ai-assistant' },
];

export const LATEST_LESSONS: LessonCardProps[] = [
  {
    title: "Task 2: Opinion Essays",
    category: "Writing",
    description: "How to structure an agree/disagree essay for maximum coherence.",
    icon: <PenTool className="w-6 h-6 text-[#2B6CB0]" />,
  },
  {
    title: "Part 2: Describe a Person",
    category: "Speaking",
    description: "Vocabulary and idioms to describe personality and appearance.",
    icon: <Mic className="w-6 h-6 text-[#2B6CB0]" />,
  },
  {
    title: "Environment Vocabulary",
    category: "Vocabulary",
    description: "Band 8+ words for topics related to climate change and nature.",
    icon: <BookOpen className="w-6 h-6 text-[#2B6CB0]" />,
  },
  {
    title: "Complex Sentences",
    category: "Grammar",
    description: "Using relative clauses to improve your Grammatical Range score.",
    icon: <Layout className="w-6 h-6 text-[#2B6CB0]" />,
  }
];

export const WRITING_SAMPLES: SampleContent[] = [
  {
    id: 'w1',
    title: 'Technology in Education',
    band: 9.0,
    content: 'The integration of technology in educational institutions is a topic of significant debate. While some argue that traditional methods are superior, I firmly believe that technology enhances the learning experience by providing access to unlimited resources...',
    tags: ['Task 2', 'Opinion', 'Technology']
  },
  {
    id: 'w2',
    title: 'Letter of Complaint (Formal)',
    band: 8.5,
    content: 'Dear Sir or Madam, I am writing to express my dissatisfaction with the service I received at your hotel during my recent stay on July 15th. Specifically, the room was not cleaned upon arrival...',
    tags: ['Task 1', 'General Training', 'Formal Letter']
  }
];

export const STUDY_PLAN_30_DAYS: StudyPlanStep[] = [
  { day: 'Day 1-5', activity: 'Understand the Format', focus: 'Overview of all 4 skills' },
  { day: 'Day 6-10', activity: 'Listening Mastery', focus: 'Practice different accents & map labeling' },
  { day: 'Day 11-15', activity: 'Reading Strategies', focus: 'Skimming, scanning, and time management' },
  { day: 'Day 16-20', activity: 'Writing Structures', focus: 'Task 1 & Task 2 templates' },
  { day: 'Day 21-25', activity: 'Speaking Confidence', focus: 'Fluency and idiom usage' },
  { day: 'Day 26-30', activity: 'Mock Tests', focus: 'Full timed practice exams' },
];