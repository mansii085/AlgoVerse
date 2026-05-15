import type { Company } from '../types';

export const topCompanies: Company[] = [
  {
    id: 'google',
    name: 'Google',
    problemCount: 847,
    description: 'Focuses on algorithms, system design, and problem-solving skills. Emphasis on clean code and optimization.'
  },
  {
    id: 'amazon',
    name: 'Amazon',
    problemCount: 1245,
    description: 'Tests data structures, algorithms, and leadership principles. Focus on scalability and customer-centric solutions.'
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    problemCount: 756,
    description: 'Emphasizes coding skills, system design, and behavioral questions. Tests problem-solving and collaboration.'
  },
  {
    id: 'facebook',
    name: 'Meta (Facebook)',
    problemCount: 623,
    description: 'Focuses on algorithms, data structures, and system design. Tests coding speed and communication skills.'
  },
  {
    id: 'apple',
    name: 'Apple',
    problemCount: 412,
    description: 'Tests algorithms, system design, and attention to detail. Emphasis on quality and user experience.'
  },
  {
    id: 'netflix',
    name: 'Netflix',
    problemCount: 187,
    description: 'Focuses on system design, scalability, and algorithms. Tests independent thinking and decision-making.'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    problemCount: 298,
    description: 'Tests data structures, algorithms, and system design. Focus on scalable solutions and networking concepts.'
  },
  {
    id: 'uber',
    name: 'Uber',
    problemCount: 356,
    description: 'Emphasizes algorithms, system design, and real-world problem-solving. Tests location-based algorithms.'
  },
  {
    id: 'adobe',
    name: 'Adobe',
    problemCount: 245,
    description: 'Tests algorithms, data structures, and creative problem-solving. Focus on graphics and optimization.'
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    problemCount: 189,
    description: 'Focuses on cloud computing, algorithms, and system design. Tests CRM and enterprise solutions knowledge.'
  }
];

// Company-specific problem mappings
export const companyProblems = {
  google: ['two-sum', 'three-sum', 'merge-intervals', 'lru-cache', 'word-ladder'],
  amazon: ['two-sum', 'merge-two-sorted-lists', 'number-of-islands', 'lru-cache', 'word-break'],
  microsoft: ['reverse-linked-list', 'merge-intervals', 'coin-change', 'valid-parentheses', 'binary-tree-level-order'],
  facebook: ['two-sum', 'three-sum', 'valid-parentheses', 'merge-intervals', 'binary-tree-paths'],
  apple: ['two-sum', 'reverse-linked-list', 'maximum-subarray', 'climbing-stairs', 'symmetric-tree'],
};
