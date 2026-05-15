import type { Problem } from '../types';

/**
 * Company-wise problem categorization
 * This file maps each major tech company to their most frequently asked interview problems
 */

export const companyProblems = {
  google: [
    'two-sum',
    'longest-substring-without-repeating',
    'median-of-two-sorted-arrays',
    'trapping-rain-water',
    'clone-graph',
    'word-ladder',
    'group-anagrams',
    'lru-cache',
    'merge-two-sorted-lists',
    'reverse-linked-list',
    'valid-parentheses',
    'best-time-to-buy-and-sell-stock'
  ],
  amazon: [
    'two-sum',
    'longest-substring-without-repeating',
    'group-anagrams',
    'trapping-rain-water',
    'merge-two-sorted-lists',
    'lru-cache',
    'word-ladder',
    'clone-graph',
    'median-of-two-sorted-arrays',
    'reverse-linked-list',
    'valid-parentheses',
    'best-time-to-buy-and-sell-stock'
  ],
  microsoft: [
    'two-sum',
    'reverse-linked-list',
    'merge-two-sorted-lists',
    'valid-parentheses',
    'lru-cache',
    'longest-substring-without-repeating',
    'group-anagrams',
    'trapping-rain-water',
    'clone-graph',
    'median-of-two-sorted-arrays',
    'best-time-to-buy-and-sell-stock',
    'word-ladder'
  ],
  facebook: [
    'two-sum',
    'valid-parentheses',
    'merge-two-sorted-lists',
    'clone-graph',
    'group-anagrams',
    'longest-substring-without-repeating',
    'trapping-rain-water',
    'lru-cache',
    'word-ladder',
    'median-of-two-sorted-arrays',
    'reverse-linked-list',
    'best-time-to-buy-and-sell-stock'
  ],
  apple: [
    'two-sum',
    'reverse-linked-list',
    'valid-parentheses',
    'merge-two-sorted-lists',
    'best-time-to-buy-and-sell-stock',
    'trapping-rain-water',
    'median-of-two-sorted-arrays',
    'longest-substring-without-repeating',
    'group-anagrams',
    'lru-cache',
    'clone-graph',
    'word-ladder'
  ],
  netflix: [
    'two-sum',
    'valid-parentheses',
    'best-time-to-buy-and-sell-stock',
    'reverse-linked-list',
    'longest-substring-without-repeating',
    'lru-cache',
    'group-anagrams',
    'merge-two-sorted-lists',
    'trapping-rain-water',
    'clone-graph',
    'median-of-two-sorted-arrays',
    'word-ladder'
  ],
  linkedin: [
    'two-sum',
    'valid-parentheses',
    'merge-two-sorted-lists',
    'reverse-linked-list',
    'longest-substring-without-repeating',
    'group-anagrams',
    'clone-graph',
    'lru-cache',
    'word-ladder',
    'best-time-to-buy-and-sell-stock',
    'trapping-rain-water',
    'median-of-two-sorted-arrays'
  ],
  uber: [
    'two-sum',
    'valid-parentheses',
    'reverse-linked-list',
    'longest-substring-without-repeating',
    'group-anagrams',
    'merge-two-sorted-lists',
    'clone-graph',
    'lru-cache',
    'trapping-rain-water',
    'best-time-to-buy-and-sell-stock',
    'word-ladder',
    'median-of-two-sorted-arrays'
  ],
  adobe: [
    'two-sum',
    'valid-parentheses',
    'reverse-linked-list',
    'longest-substring-without-repeating',
    'best-time-to-buy-and-sell-stock',
    'merge-two-sorted-lists',
    'group-anagrams',
    'lru-cache',
    'trapping-rain-water',
    'clone-graph',
    'median-of-two-sorted-arrays',
    'word-ladder'
  ],
  salesforce: [
    'two-sum',
    'valid-parentheses',
    'reverse-linked-list',
    'best-time-to-buy-and-sell-stock',
    'merge-two-sorted-lists',
    'longest-substring-without-repeating',
    'group-anagrams',
    'lru-cache',
    'clone-graph',
    'trapping-rain-water',
    'median-of-two-sorted-arrays',
    'word-ladder'
  ]
};

/**
 * Get problems for a specific company
 */
export function getCompanyProblems(companyId: string, allProblems: Problem[]): Problem[] {
  const problemIds = companyProblems[companyId as keyof typeof companyProblems] || [];
  return allProblems.filter(p => problemIds.includes(p.id));
}

/**
 * Get all companies that ask a specific problem
 */
export function getCompaniesForProblem(problemId: string): string[] {
  const companies: string[] = [];
  
  for (const [company, problems] of Object.entries(companyProblems)) {
    if (problems.includes(problemId)) {
      companies.push(company);
    }
  }
  
  return companies;
}

/**
 * Problem difficulty distribution by company
 */
export const companyDifficultyPreference = {
  google: { easy: 20, medium: 50, hard: 30 },
  amazon: { easy: 25, medium: 50, hard: 25 },
  microsoft: { easy: 30, medium: 45, hard: 25 },
  facebook: { easy: 20, medium: 55, hard: 25 },
  apple: { easy: 30, medium: 50, hard: 20 },
  netflix: { easy: 25, medium: 50, hard: 25 },
  linkedin: { easy: 25, medium: 55, hard: 20 },
  uber: { easy: 25, medium: 50, hard: 25 },
  adobe: { easy: 30, medium: 50, hard: 20 },
  salesforce: { easy: 30, medium: 50, hard: 20 }
};

/**
 * Most frequently asked topics by company
 */
export const companyTopicPreference = {
  google: ['Arrays & Hashing', 'Binary Search', 'Graph', 'Dynamic Programming', 'Trees'],
  amazon: ['Arrays & Hashing', 'Strings', 'Trees', 'Graph', 'Dynamic Programming'],
  microsoft: ['Arrays & Hashing', 'Linked Lists', 'Strings', 'Trees', 'Dynamic Programming'],
  facebook: ['Arrays & Hashing', 'Graph', 'Trees', 'Dynamic Programming', 'Design'],
  apple: ['Arrays & Hashing', 'Linked Lists', 'Trees', 'Strings', 'Dynamic Programming'],
  netflix: ['Design', 'Arrays & Hashing', 'Strings', 'Dynamic Programming', 'Graph'],
  linkedin: ['Graph', 'Design', 'Arrays & Hashing', 'Trees', 'Strings'],
  uber: ['Arrays & Hashing', 'Graph', 'Design', 'Trees', 'Dynamic Programming'],
  adobe: ['Arrays & Hashing', 'Strings', 'Dynamic Programming', 'Trees', 'Design'],
  salesforce: ['Arrays & Hashing', 'Strings', 'Trees', 'Design', 'Dynamic Programming']
};
