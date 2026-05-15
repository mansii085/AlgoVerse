import type { Solution, Notes } from '../../types';

export const uniquePathsSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function uniquePaths(m, n) {
    const dp = Array(m).fill(0).map(() => Array(n).fill(1));
    
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = dp[i-1][j] + dp[i][j-1];
        }
    }
    
    return dp[m-1][n-1];
}`,
    explanation: '2D DP where dp[i][j] = paths to reach (i,j). O(m*n) time and space'
  },
  {
    language: 'python',
    code: `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        dp = [[1] * n for _ in range(m)]
        
        for i in range(1, m):
            for j in range(1, n):
                dp[i][j] = dp[i-1][j] + dp[i][j-1]
        
        return dp[m-1][n-1]`,
    explanation: 'Dynamic programming grid approach. O(m*n) time and space'
  },
  {
    language: 'java',
    code: `class Solution {
    public int uniquePaths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] += dp[j-1];
            }
        }
        
        return dp[n-1];
    }
}`,
    explanation: 'Space-optimized 1D DP array. O(m*n) time, O(n) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<int> dp(n, 1);
        
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] += dp[j-1];
            }
        }
        
        return dp[n-1];
    }
};`,
    explanation: '1D DP with rolling array optimization. O(m*n) time, O(n) space'
  }
];

export const uniquePathsNotes: Notes = {
  intuition: `Robot can only move right or down. Paths to (i,j) = paths to (i-1,j) + paths to (i,j-1). First row and column all have 1 path (straight line).`,
  
  approaches: [
    {
      title: '2D Dynamic Programming',
      description: 'Build table where dp[i][j] represents number of paths to cell (i,j)',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      steps: [
        'Create m x n grid',
        'Initialize first row and column to 1',
        'For each cell (i,j), dp[i][j] = dp[i-1][j] + dp[i][j-1]',
        'Sum paths from top and left',
        'Return dp[m-1][n-1]'
      ]
    },
    {
      title: 'Space-Optimized 1D DP',
      description: 'Use single array, update in-place since only need previous row',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(n)',
      steps: [
        'Use 1D array of size n, initialize to 1',
        'For each row, update array left to right',
        'dp[j] = current + dp[j-1]',
        'Current dp[j] represents top, dp[j-1] represents left',
        'After m-1 iterations, dp[n-1] has answer'
      ]
    },
    {
      title: 'Mathematical Combinatorics',
      description: 'Problem is choosing (m-1) downs from (m+n-2) total moves',
      timeComplexity: 'O(m) or O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Total moves = (m-1) + (n-1) = m+n-2',
        'Choose m-1 positions for down moves',
        'Answer is C(m+n-2, m-1) = (m+n-2)! / ((m-1)! * (n-1)!)',
        'Calculate efficiently to avoid overflow',
        'Result = (m+n-2) * (m+n-3) * ... * n / ((m-1)!)'
      ]
    }
  ],
  
  keyPoints: [
    'Can only move right or down - no backtracking needed',
    'First row and column all have exactly 1 path',
    'DP recurrence: dp[i][j] = dp[i-1][j] + dp[i][j-1]',
    'Can optimize space from O(m*n) to O(n) using 1D array',
    'Mathematical solution exists but DP is more intuitive',
    'Related to Pascal\'s triangle and binomial coefficients'
  ],
  
  commonMistakes: [
    'Forgetting to initialize first row/column to 1',
    'Off-by-one errors in loop bounds',
    'In 1D optimization, updating in wrong order',
    'Not handling 1x1 or 1xn grids correctly',
    'Integer overflow in combinatorial approach'
  ],
  
  relatedProblems: [
    'Unique Paths II',
    'Minimum Path Sum',
    'Dungeon Game',
    'Cherry Pickup',
    'Pascal\'s Triangle'
  ]
};