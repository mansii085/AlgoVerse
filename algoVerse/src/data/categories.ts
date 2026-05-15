import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    description: 'Master the art of breaking down complex problems into simpler, overlapping subproblems.',
    icon: 'timeline',
    color: '#4f46e5',
    problemTypes: [
      {
        id: '01-knapsack',
        name: '0/1 Knapsack',
        description: 'Problems involving making a selection of items to maximize value within a weight constraint.',
        problemCount: 12
      },
      {
        id: 'unbounded-knapsack',
        name: 'Unbounded Knapsack',
        description: 'Similar to 0/1 Knapsack but items can be used multiple times.',
        problemCount: 8
      },
      {
        id: 'fibonacci',
        name: 'Fibonacci Numbers',
        description: 'Classic problems based on the Fibonacci sequence pattern.',
        problemCount: 6
      },
      {
        id: 'lcs',
        name: 'Longest Common Subsequence',
        description: 'Finding the longest subsequence common to all sequences in a set.',
        problemCount: 10
      },
      {
        id: 'lis',
        name: 'Longest Increasing Subsequence',
        description: 'Find the longest subsequence of a sequence in which elements are in sorted order.',
        problemCount: 9
      },
      {
        id: 'mcm',
        name: 'Matrix Chain Multiplication',
        description: 'Optimize the order of matrix multiplications to minimize operations.',
        problemCount: 7
      },
      {
        id: 'memoization',
        name: 'Memoization',
        description: 'Top-down approach to dynamic programming using recursion with caching.',
        problemCount: 15
      },
      {
        id: 'tabulation',
        name: 'Tabulation',
        description: 'Bottom-up approach to dynamic programming using iterative methods.',
        problemCount: 14
      }
    ]
  },
  {
    id: 'graphs',
    name: 'Graphs',
    description: 'Explore the world of nodes and edges, and learn to solve problems on networks and relationships.',
    icon: 'share',
    color: '#10b981',
    problemTypes: [
      {
        id: 'bfs',
        name: 'Breadth-First Search',
        description: 'Traverse or search tree or graph data structures level by level.',
        problemCount: 10
      },
      {
        id: 'dfs',
        name: 'Depth-First Search',
        description: 'Explore as far as possible along each branch before backtracking.',
        problemCount: 12
      },
      {
        id: 'shortest-path',
        name: 'Shortest Path',
        description: 'Find the shortest path between nodes using algorithms like Dijkstra and Bellman-Ford.',
        problemCount: 8
      },
      {
        id: 'mst',
        name: 'Minimum Spanning Tree',
        description: 'Find a subset of edges that connects all vertices with minimum total edge weight.',
        problemCount: 6
      },
      {
        id: 'topological-sort',
        name: 'Topological Sort',
        description: 'Linear ordering of vertices in a directed acyclic graph.',
        problemCount: 7
      }
    ]
  },
  {
    id: 'arrays-hashing',
    name: 'Arrays & Hashing',
    description: 'Master array manipulation and hash table operations for efficient data retrieval.',
    icon: 'grid_on',
    color: '#f59e0b',
    problemTypes: [
      {
        id: 'two-pointers',
        name: 'Two Pointers',
        description: 'Use two pointers to solve array problems efficiently.',
        problemCount: 15
      },
      {
        id: 'sliding-window',
        name: 'Sliding Window',
        description: 'Efficiently solve problems involving contiguous subarrays.',
        problemCount: 12
      },
      {
        id: 'hash-maps',
        name: 'Hash Maps',
        description: 'Use hash tables for O(1) lookups and frequency counting.',
        problemCount: 18
      }
    ]
  },
  {
    id: 'trees',
    name: 'Trees',
    description: 'Navigate hierarchical data structures and master tree traversal algorithms.',
    icon: 'account_tree',
    color: '#8b5cf6',
    problemTypes: [
      {
        id: 'binary-trees',
        name: 'Binary Trees',
        description: 'Problems involving binary tree traversal and manipulation.',
        problemCount: 20
      },
      {
        id: 'bst',
        name: 'Binary Search Trees',
        description: 'Leverage BST properties for efficient searching and sorting.',
        problemCount: 14
      },
      {
        id: 'tree-dfs',
        name: 'Tree DFS',
        description: 'Depth-first traversal techniques for trees.',
        problemCount: 16
      },
      {
        id: 'tree-bfs',
        name: 'Tree BFS',
        description: 'Level-order traversal and breadth-first techniques.',
        problemCount: 10
      }
    ]
  },
  {
    id: 'linked-lists',
    name: 'Linked Lists',
    description: 'Master pointer manipulation and sequential data structure operations.',
    icon: 'link',
    color: '#ec4899',
    problemTypes: [
      {
        id: 'singly-linked-list',
        name: 'Singly Linked List',
        description: 'Basic linked list operations and manipulations.',
        problemCount: 12
      },
      {
        id: 'doubly-linked-list',
        name: 'Doubly Linked List',
        description: 'Two-way linked list problems.',
        problemCount: 8
      },
      {
        id: 'fast-slow-pointers',
        name: 'Fast & Slow Pointers',
        description: 'Detect cycles and find middle elements efficiently.',
        problemCount: 10
      }
    ]
  },
  {
    id: 'tle-sheet',
    name: 'TLE Sheet',
    description: 'Conquer challenging problems and avoid the dreaded "Time Limit Exceeded" error.',
    icon: 'timer_off',
    color: '#ef4444',
    problemTypes: [
      {
        id: 'optimization',
        name: 'Optimization Problems',
        description: 'Learn to optimize your solutions for better time complexity.',
        problemCount: 25
      },
      {
        id: 'hard-challenges',
        name: 'Hard Challenges',
        description: 'Most difficult problems requiring advanced techniques.',
        problemCount: 30
      }
    ]
  }
];
