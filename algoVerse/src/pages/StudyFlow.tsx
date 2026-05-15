import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { problems } from '../data/problems';
import ProblemCard from '../components/ProblemCard';

interface RoadmapStep {
  id: string;
  level: string;
  title: string;
  description: string;
  topics: string[];
  duration: string;
  problems: number;
  categoryLink?: string;
  icon: string;
  color: string;
  categoryTags: string[]; // Tags to filter problems
}

const roadmapSteps: RoadmapStep[] = [
  {
    id: 'step1',
    level: 'Level 1',
    title: 'Foundation: Arrays & Strings',
    description: 'Start your journey with the most fundamental data structures. Arrays and Strings are the building blocks of programming and appear in 40% of interview questions.',
    topics: ['Array Manipulation', 'Two Pointers', 'Sliding Window', 'String Operations', 'Prefix Sum'],
    duration: '2-3 weeks',
    problems: 50,
    categoryLink: '/category/arrays',
    icon: 'grid_on',
    color: '#3b82f6',
    categoryTags: ['Array', 'String', 'Two Pointers', 'Sliding Window']
  },
  {
    id: 'step2',
    level: 'Level 2',
    title: 'Hash Tables & Sets',
    description: 'Master O(1) lookups with Hash Tables. Learn to optimize solutions and solve problems efficiently using hash maps and sets.',
    topics: ['HashMap', 'HashSet', 'Frequency Counting', 'Two Sum Variations', 'Anagram Problems'],
    duration: '1-2 weeks',
    problems: 30,
    categoryLink: '/category/hash-table',
    icon: 'tag',
    color: '#8b5cf6',
    categoryTags: ['Hash Table', 'HashMap', 'HashSet', 'Hashing']
  },
  {
    id: 'step3',
    level: 'Level 3',
    title: 'Linked Lists',
    description: 'Understand pointer manipulation and linked data structures. Essential for understanding more complex data structures.',
    topics: ['Singly Linked List', 'Doubly Linked List', 'Fast & Slow Pointers', 'Reversal', 'Cycle Detection'],
    duration: '1-2 weeks',
    problems: 25,
    categoryLink: '/category/linked-list',
    icon: 'link',
    color: '#10b981',
    categoryTags: ['Linked List']
  },
  {
    id: 'step4',
    level: 'Level 4',
    title: 'Stack & Queue',
    description: 'Learn LIFO and FIFO data structures. Master monotonic stacks and queues for optimization problems.',
    topics: ['Stack Operations', 'Queue Operations', 'Monotonic Stack', 'Deque', 'Next Greater Element'],
    duration: '1-2 weeks',
    problems: 30,
    categoryLink: '/category/stack',
    icon: 'layers',
    color: '#f59e0b',
    categoryTags: ['Stack', 'Queue', 'Monotonic Stack']
  },
  {
    id: 'step5',
    level: 'Level 5',
    title: 'Binary Search',
    description: 'Master the art of halving your search space. Binary search is crucial for optimization and appears in many advanced problems.',
    topics: ['Classic Binary Search', 'Search in Rotated Array', 'Find Peak Element', 'Search 2D Matrix', 'Minimize/Maximize Problems'],
    duration: '2 weeks',
    problems: 35,
    categoryLink: '/category/binary-search',
    icon: 'search',
    color: '#ef4444',
    categoryTags: ['Binary Search']
  },
  {
    id: 'step6',
    level: 'Level 6',
    title: 'Trees - Part 1 (Basics)',
    description: 'Enter the world of hierarchical data structures. Start with binary trees and traversals.',
    topics: ['Tree Traversal (Inorder, Preorder, Postorder)', 'Level Order', 'DFS & BFS', 'Binary Search Trees', 'Tree Properties'],
    duration: '2-3 weeks',
    problems: 40,
    categoryLink: '/category/tree',
    icon: 'account_tree',
    color: '#06b6d4',
    categoryTags: ['Tree', 'Binary Tree', 'Binary Search Tree', 'Tree Traversal', 'DFS', 'BFS']
  },
  {
    id: 'step7',
    level: 'Level 7',
    title: 'Recursion & Backtracking',
    description: 'Learn to solve problems by breaking them into smaller subproblems. Master backtracking for combinatorial problems.',
    topics: ['Recursion Basics', 'Backtracking', 'Permutations', 'Combinations', 'Subsets', 'N-Queens'],
    duration: '2-3 weeks',
    problems: 35,
    categoryLink: '/category/backtracking',
    icon: 'autorenew',
    color: '#ec4899',
    categoryTags: ['Recursion', 'Backtracking']
  },
  {
    id: 'step8',
    level: 'Level 8',
    title: 'Graphs - Fundamentals',
    description: 'Master graph representations and basic algorithms. Essential for solving real-world problems.',
    topics: ['Graph Representation', 'BFS', 'DFS', 'Connected Components', 'Cycle Detection', 'Bipartite Check'],
    duration: '3 weeks',
    problems: 40,
    categoryLink: '/category/graph',
    icon: 'hub',
    color: '#14b8a6',
    categoryTags: ['Graph', 'BFS', 'DFS']
  },
  {
    id: 'step9',
    level: 'Level 9',
    title: 'Dynamic Programming - Basics',
    description: 'Start with the most powerful technique for optimization. Learn to identify and solve DP problems.',
    topics: ['1D DP', 'Fibonacci Pattern', 'Climbing Stairs', 'House Robber', 'Coin Change', 'Kadane\'s Algorithm'],
    duration: '3-4 weeks',
    problems: 45,
    categoryLink: '/category/dynamic-programming',
    icon: 'timeline',
    color: '#8b5cf6',
    categoryTags: ['Dynamic Programming', 'DP']
  },
  {
    id: 'step10',
    level: 'Level 10',
    title: 'Heaps & Priority Queue',
    description: 'Learn heap data structure for finding top K elements and median problems.',
    topics: ['Min Heap', 'Max Heap', 'Top K Elements', 'K-way Merge', 'Median of Stream'],
    duration: '2 weeks',
    problems: 25,
    categoryLink: '/category/heap',
    icon: 'trending_up',
    color: '#f97316',
    categoryTags: ['Heap', 'Priority Queue']
  },
  {
    id: 'step11',
    level: 'Level 11',
    title: 'Trees - Part 2 (Advanced)',
    description: 'Master advanced tree problems including LCA, diameter, and serialization.',
    topics: ['Lowest Common Ancestor', 'Tree Diameter', 'Serialize/Deserialize', 'Path Sum', 'Tree Construction'],
    duration: '2 weeks',
    problems: 30,
    categoryLink: '/category/tree',
    icon: 'park',
    color: '#06b6d4',
    categoryTags: ['Tree', 'Binary Tree']
  },
  {
    id: 'step12',
    level: 'Level 12',
    title: 'Graphs - Advanced',
    description: 'Master advanced graph algorithms including shortest paths and topological sort.',
    topics: ['Dijkstra', 'Topological Sort', 'Union Find', 'Minimum Spanning Tree', 'Strongly Connected Components'],
    duration: '3 weeks',
    problems: 35,
    categoryLink: '/category/graph',
    icon: 'device_hub',
    color: '#14b8a6',
    categoryTags: ['Graph', 'Topological Sort', 'Union Find']
  },
  {
    id: 'step13',
    level: 'Level 13',
    title: 'Dynamic Programming - Advanced',
    description: 'Master complex DP patterns including 2D DP, knapsack variants, and LCS problems.',
    topics: ['2D DP', '0/1 Knapsack', 'Unbounded Knapsack', 'LCS', 'LIS', 'Edit Distance', 'Partition Problems'],
    duration: '4 weeks',
    problems: 50,
    categoryLink: '/category/dynamic-programming',
    icon: 'insights',
    color: '#8b5cf6',
    categoryTags: ['Dynamic Programming', 'DP']
  },
  {
    id: 'step14',
    level: 'Level 14',
    title: 'Tries & Advanced Strings',
    description: 'Master trie data structure for efficient string operations and prefix matching.',
    topics: ['Trie Implementation', 'Autocomplete', 'Word Search', 'Prefix Matching', 'Suffix Arrays'],
    duration: '2 weeks',
    problems: 20,
    categoryLink: '/category/trie',
    icon: 'psychology',
    color: '#a855f7',
    categoryTags: ['Trie', 'String']
  },
  {
    id: 'step15',
    level: 'Level 15',
    title: 'Advanced Techniques',
    description: 'Master specialized algorithms and optimization techniques for competitive programming.',
    topics: ['Bit Manipulation', 'Math & Number Theory', 'Greedy Algorithms', 'Segment Trees', 'Binary Indexed Trees'],
    duration: '3 weeks',
    problems: 40,
    categoryLink: '/problems',
    icon: 'military_tech',
    color: '#ef4444',
    categoryTags: ['Bit Manipulation', 'Math', 'Greedy']
  },
  {
    id: 'step16',
    level: 'Final Step',
    title: 'Mock Interviews & Practice',
    description: 'Apply everything you\'ve learned. Practice with company-specific problems and mock interviews.',
    topics: ['FAANG Problems', 'System Design Basics', 'Behavioral Questions', 'Code Optimization', 'Time Management'],
    duration: 'Ongoing',
    problems: 100,
    categoryLink: '/interview',
    icon: 'emoji_events',
    color: '#eab308',
    categoryTags: [] // All problems for interview prep
  }
];

function StudyFlow() {
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [visibleSteps, setVisibleSteps] = useState<Set<string>>(new Set());

  // Get problems for a specific step based on its categoryTags
  const getProblemsForStep = (step: RoadmapStep) => {
    if (step.categoryTags.length === 0) {
      // For final step (mock interviews), return all problems
      return problems;
    }

    return problems.filter(problem => {
      // Check if problem has any matching tags
      const hasMatchingTag = step.categoryTags.some(categoryTag =>
        problem.tags?.some(tag => 
          tag.toLowerCase().includes(categoryTag.toLowerCase()) ||
          categoryTag.toLowerCase().includes(tag.toLowerCase())
        ) ||
        problem.category?.toLowerCase().includes(categoryTag.toLowerCase())
      );
      return hasMatchingTag;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const steps = document.querySelectorAll('[data-step]');
      const windowHeight = window.innerHeight;
      const newVisibleSteps = new Set<string>();

      steps.forEach((step) => {
        const rect = step.getBoundingClientRect();
        const isVisible = rect.top < windowHeight * 0.75 && rect.bottom > windowHeight * 0.25;
        
        if (isVisible) {
          const stepId = step.getAttribute('data-step');
          if (stepId) {
            newVisibleSteps.add(stepId);
          }
        }
      });

      setVisibleSteps(newVisibleSteps);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalWeeks = roadmapSteps.reduce((acc, step) => {
    const weeks = step.duration.includes('-') 
      ? parseInt(step.duration.split('-')[1]) 
      : step.duration.includes('week') 
        ? parseInt(step.duration) 
        : 0;
    return acc + weeks;
  }, 0);

  return (
    <div className='bg-background-light dark:bg-background-dark min-h-screen'>
      {/* Hero Section */}
      <div className='bg-gradient-to-br from-primary via-blue-600 to-purple-600 py-20 px-4'>
        <div className='max-w-7xl mx-auto text-center'>
          <span className='inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold mb-4'>
            🎯 Your Complete Learning Path
          </span>
          <h1 className='text-4xl md:text-6xl font-black text-white mb-6'>
            DSA Study Flow
          </h1>
          <p className='text-xl text-blue-100 max-w-3xl mx-auto mb-8'>
            A structured roadmap to master Data Structures & Algorithms from scratch to advanced level. 
            Follow this proven path used by thousands of successful engineers.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
            <div className='flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg'>
              <span className='material-symbols-outlined text-white text-3xl'>schedule</span>
              <div className='text-left'>
                <p className='text-white font-semibold'>{totalWeeks}+ Weeks</p>
                <p className='text-blue-200 text-sm'>Estimated Time</p>
              </div>
            </div>
            <div className='flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg'>
              <span className='material-symbols-outlined text-white text-3xl'>code</span>
              <div className='text-left'>
                <p className='text-white font-semibold'>500+ Problems</p>
                <p className='text-blue-200 text-sm'>Total Questions</p>
              </div>
            </div>
            <div className='flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg'>
              <span className='material-symbols-outlined text-white text-3xl'>stairs</span>
              <div className='text-left'>
                <p className='text-white font-semibold'>16 Levels</p>
                <p className='text-blue-200 text-sm'>Step by Step</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className='py-16 px-4 bg-gray-50 dark:bg-gray-900'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-3xl font-bold text-center text-text-light dark:text-text-dark mb-12'>
            How This Roadmap Works
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='text-center'>
              <div className='w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4'>
                <span className='material-symbols-outlined text-white text-3xl'>looks_one</span>
              </div>
              <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                Follow the Order
              </h3>
              <p className='text-subtext-light dark:text-subtext-dark'>
                Each level builds upon the previous one. Start from Level 1 and progress sequentially for best results.
              </p>
            </div>
            <div className='text-center'>
              <div className='w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4'>
                <span className='material-symbols-outlined text-white text-3xl'>looks_two</span>
              </div>
              <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                Complete Practice
              </h3>
              <p className='text-subtext-light dark:text-subtext-dark'>
                Solve the recommended number of problems in each level before moving to the next.
              </p>
            </div>
            <div className='text-center'>
              <div className='w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4'>
                <span className='material-symbols-outlined text-white text-3xl'>looks_3</span>
              </div>
              <h3 className='text-xl font-bold text-text-light dark:text-text-dark mb-2'>
                Track Progress
              </h3>
              <p className='text-subtext-light dark:text-subtext-dark'>
                Monitor your completion rate and revisit topics as needed to strengthen your understanding.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Timeline */}
      <div className='py-16 px-4'>
        <div className='max-w-5xl mx-auto'>
          <h2 className='text-3xl font-bold text-center text-text-light dark:text-text-dark mb-4'>
            Your Learning Journey
          </h2>
          <p className='text-center text-subtext-light dark:text-subtext-dark mb-16 max-w-2xl mx-auto'>
            Scroll down to explore each level. Click on any step to see detailed topics and start learning.
          </p>

          {/* Timeline */}
          <div className='relative'>
            {/* Vertical line */}
            <div className='absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 transform md:-translate-x-1/2' />

            {/* Steps */}
            {roadmapSteps.map((step, index) => {
              const isLeft = index % 2 === 0;
              const isVisible = visibleSteps.has(step.id);
              const isActive = activeStep === step.id;
              const stepProblems = getProblemsForStep(step);

              return (
                <div
                  key={step.id}
                  data-step={step.id}
                  className={`relative mb-16 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div className={`flex flex-col md:flex-row items-start gap-8 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                    {/* Content Card */}
                    <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'} pl-20 md:pl-0 w-full`}>
                      <div
                        className={`bg-background-light dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${
                          isActive ? 'border-primary' : 'border-transparent'
                        }`}
                      >
                        <div
                          className='cursor-pointer'
                          onClick={() => setActiveStep(isActive ? null : step.id)}
                        >
                          <div className='flex items-center gap-3 mb-3'>
                            <span 
                              className='material-symbols-outlined text-4xl'
                              style={{ color: step.color }}
                            >
                              {step.icon}
                            </span>
                            <div className={`flex-1 ${isLeft ? 'md:text-right' : ''}`}>
                              <span className='text-sm font-semibold text-primary'>{step.level}</span>
                              <h3 className='text-2xl font-bold text-text-light dark:text-text-dark'>
                                {step.title}
                              </h3>
                            </div>
                            <span className='material-symbols-outlined text-2xl text-subtext-light dark:text-subtext-dark'>
                              {isActive ? 'expand_less' : 'expand_more'}
                            </span>
                          </div>

                          <p className='text-subtext-light dark:text-subtext-dark mb-4'>
                            {step.description}
                          </p>

                          <div className='flex flex-wrap gap-2 mb-4'>
                            {step.topics.map((topic) => (
                              <span
                                key={topic}
                                className='text-xs px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-subtext-light dark:text-subtext-dark'
                              >
                                {topic}
                              </span>
                            ))}
                          </div>

                          <div className='flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700'>
                            <div className='flex items-center gap-4 text-sm text-subtext-light dark:text-subtext-dark'>
                              <span className='flex items-center gap-1'>
                                <span className='material-symbols-outlined text-sm'>schedule</span>
                                {step.duration}
                              </span>
                              <span className='flex items-center gap-1'>
                                <span className='material-symbols-outlined text-sm'>code</span>
                                {stepProblems.length} problems
                              </span>
                            </div>
                            {step.categoryLink && (
                              <Link
                                to={step.categoryLink}
                                className='flex items-center gap-1 text-primary hover:text-blue-600 font-semibold transition-colors'
                                onClick={(e) => e.stopPropagation()}
                              >
                                Start Learning
                                <span className='material-symbols-outlined text-sm'>arrow_forward</span>
                              </Link>
                            )}
                          </div>
                        </div>

                        {/* Expandable Problems Section */}
                        {isActive && (
                          <div className='mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 animate-fadeIn'>
                            <div className='flex items-center justify-between mb-4'>
                              <h4 className='text-lg font-bold text-text-light dark:text-text-dark'>
                                Problems for this Level ({stepProblems.length})
                              </h4>
                            </div>
                            {stepProblems.length > 0 ? (
                              <div className='grid grid-cols-1 gap-4 max-h-96 overflow-y-auto pr-2'>
                                {stepProblems.map((problem) => (
                                  <ProblemCard key={problem.id} problem={problem} />
                                ))}
                              </div>
                            ) : (
                              <div className='text-center py-8 text-subtext-light dark:text-subtext-dark'>
                                <span className='material-symbols-outlined text-4xl mb-2'>search_off</span>
                                <p>No problems found for this level yet.</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Timeline Node */}
                    <div className='absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-16 h-16 rounded-full flex items-center justify-center z-10'>
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold transition-all duration-500 ${
                          isVisible ? 'scale-100' : 'scale-0'
                        }`}
                        style={{ backgroundColor: step.color }}
                      >
                        {index + 1}
                      </div>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className='hidden md:block flex-1' />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className='py-16 px-4 bg-gray-50 dark:bg-gray-900'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-3xl font-bold text-center text-text-light dark:text-text-dark mb-12'>
            Pro Tips for Success
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            <div className='bg-background-light dark:bg-gray-800 p-6 rounded-xl'>
              <span className='material-symbols-outlined text-4xl text-blue-500 mb-3'>lightbulb</span>
              <h3 className='text-lg font-bold text-text-light dark:text-text-dark mb-2'>
                Understand First
              </h3>
              <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                Don't just memorize solutions. Understand the underlying concepts and patterns.
              </p>
            </div>
            <div className='bg-background-light dark:bg-gray-800 p-6 rounded-xl'>
              <span className='material-symbols-outlined text-4xl text-green-500 mb-3'>repeat</span>
              <h3 className='text-lg font-bold text-text-light dark:text-text-dark mb-2'>
                Practice Daily
              </h3>
              <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                Consistency is key. Aim for 2-3 problems daily to build muscle memory.
              </p>
            </div>
            <div className='bg-background-light dark:bg-gray-800 p-6 rounded-xl'>
              <span className='material-symbols-outlined text-4xl text-purple-500 mb-3'>update</span>
              <h3 className='text-lg font-bold text-text-light dark:text-text-dark mb-2'>
                Revisit Topics
              </h3>
              <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                Review previous topics weekly to reinforce learning and prevent forgetting.
              </p>
            </div>
            <div className='bg-background-light dark:bg-gray-800 p-6 rounded-xl'>
              <span className='material-symbols-outlined text-4xl text-orange-500 mb-3'>timer</span>
              <h3 className='text-lg font-bold text-text-light dark:text-text-dark mb-2'>
                Time Yourself
              </h3>
              <p className='text-sm text-subtext-light dark:text-subtext-dark'>
                Practice under time constraints to prepare for real interview conditions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className='py-16 px-4'>
        <div className='max-w-4xl mx-auto text-center'>
          <div className='bg-gradient-to-r from-primary to-purple-600 rounded-2xl p-12 shadow-xl'>
            <h2 className='text-3xl md:text-4xl font-bold text-white mb-4'>
              Ready to Begin Your Journey?
            </h2>
            <p className='text-blue-100 text-lg mb-8'>
              Start with Level 1 and work your way up to become an DSA expert!
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link
                to='/category/arrays'
                className='px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg inline-flex items-center justify-center gap-2'
              >
                <span className='material-symbols-outlined'>play_arrow</span>
                Start Level 1
              </Link>
              <Link
                to='/problems'
                className='px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2'
              >
                <span className='material-symbols-outlined'>list_alt</span>
                Browse All Problems
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudyFlow;
