export enum SectionType {
  HOME = 'HOME',
  WRITING = 'WRITING',
  SPEAKING = 'SPEAKING',
  VOCABULARY = 'VOCABULARY',
  PLANS = 'PLANS',
  AI_GENERATOR = 'AI_GENERATOR'
}

export interface LessonCardProps {
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
}

export interface StudyPlanStep {
  day: string;
  activity: string;
  focus: string;
}

export interface SampleContent {
  id: string;
  title: string;
  band: number;
  content: string;
  tags: string[];
}