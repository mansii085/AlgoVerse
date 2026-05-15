// Types and interfaces for AlgoVerse

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Language = 'javascript' | 'python' | 'java' | 'cpp' | 'typescript';

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface Solution {
  language: Language;
  code: string;
  explanation: string;
}

export interface Approach {
  title: string;
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  steps: string[];
}

export interface Notes {
  intuition: string;
  approaches: Approach[];
  keyPoints: string[];
  commonMistakes: string[];
  relatedProblems: string[];
  visualAid?: string; // URL or description for diagram
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  category: string;
  tags: string[];
  examples: Example[];
  constraints?: string[];
  acceptance?: string;
  solved?: boolean;
  solutions?: Solution[];
  notes?: Notes;
  companies?: string[]; // Companies that ask this question
  frequency?: 'Very High' | 'High' | 'Medium' | 'Low';
  isPremium?: boolean;
  youtubeQuery?: string; // Query for fetching video solutions from YouTube
}

export interface VideoSolution {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  duration: string;
  viewCount?: string;
  publishedAt?: string;
  url: string;
}

export interface ProblemType {
  id: string;
  name: string;
  description: string;
  problemCount: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  problemTypes: ProblemType[];
  color: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  problemCount: number;
  description: string;
}
