import type { Solution, Notes } from '../../types';

export const climbingStairsSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function climbStairs(n) {
    if (n <= 2) return n;
    
    let prev2 = 1; // n=1
    let prev1 = 2; // n=2
    
    for (let i = 3; i <= n; i++) {
        const current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}`,
    explanation: 'Space-optimized DP: store only last two values. Each step = sum of previous two (Fibonacci pattern).'
  },
  {
    language: 'python',
    code: `def climbStairs(n: int) -> int:
    if n <= 2:
        return n
    
    prev2, prev1 = 1, 2  # n=1, n=2
    
    for i in range(3, n + 1):
        current = prev1 + prev2
        prev2, prev1 = prev1, current
    
    return prev1`,
    explanation: 'Python tuple unpacking for clean state updates in DP.'
  },
  {
    language: 'java',
    code: `public int climbStairs(int n) {
    if (n <= 2) return n;
    
    int prev2 = 1; // n=1
    int prev1 = 2; // n=2
    
    for (int i = 3; i <= n; i++) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}`,
    explanation: 'Java iterative DP with O(1) space optimization.'
  },
  {
    language: 'cpp',
    code: `int climbStairs(int n) {
    if (n <= 2) return n;
    
    int prev2 = 1; // n=1
    int prev1 = 2; // n=2
    
    for (int i = 3; i <= n; i++) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}`,
    explanation: 'C++ efficient Fibonacci-like computation with constant space.'
  }
];

export const climbingStairsNotes: Notes = {
  intuition: `Classic DP problem with Fibonacci pattern. To reach step n, you can come from step n-1 (take 1 step) or step n-2 (take 2 steps). So f(n) = f(n-1) + f(n-2). Base cases: f(1)=1, f(2)=2. Can optimize space from O(n) array to O(1) by keeping only last two values.`,
  approaches: [
    {
      title: 'Space-Optimized DP (Optimal)',
      description: 'Iterate from 3 to n, maintain only last two values.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) - only two variables',
      steps: [
        'Handle base cases: n=1 return 1, n=2 return 2',
        'Initialize prev2=1, prev1=2',
        'For i from 3 to n',
        'Calculate current = prev1 + prev2',
        'Update prev2=prev1, prev1=current',
        'Return prev1'
      ]
    },
    {
      title: 'DP Array',
      description: 'Use array dp[i] = ways to reach step i.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) - DP array',
      steps: [
        'Create dp array of size n+1',
        'dp[1]=1, dp[2]=2',
        'For i from 3 to n: dp[i] = dp[i-1] + dp[i-2]',
        'Return dp[n]'
      ]
    },
    {
      title: 'Recursion with Memoization',
      description: 'Top-down recursive approach with cache.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) - recursion stack + cache',
      steps: [
        'Base cases: if n<=2 return n',
        'Check memo cache',
        'Recursively compute f(n-1) + f(n-2)',
        'Store in cache and return'
      ]
    }
  ],
  keyPoints: [
    'Fibonacci-like pattern: f(n) = f(n-1) + f(n-2)',
    'Space optimization: only need last 2 values',
    'Bottom-up DP more efficient than recursion',
    'Base cases crucial: f(1)=1, f(2)=2',
    'Each position is sum of previous two',
    'Can also solve with matrix exponentiation in O(log n)'
  ],
  commonMistakes: [
    'Not handling base cases correctly',
    'Off-by-one errors in loop',
    'Using O(n) space when O(1) possible',
    'Forgetting to update pointers in optimization',
    'Incorrect base case values',
    'Recursion without memoization (exponential time)'
  ],
  relatedProblems: [
    'Min Cost Climbing Stairs',
    'Fibonacci Number',
    'House Robber',
    'Decode Ways'
  ]
};
