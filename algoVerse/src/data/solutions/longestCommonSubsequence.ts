import type { Solution, Notes } from '../../types';

export const longestCommonSubsequenceSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function longestCommonSubsequence(text1, text2) {
    const m = text1.length;
    const n = text2.length;
    const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    return dp[m][n];
}`,
    explanation: 'DP table: if chars match, add 1 to diagonal. Else take max from top or left. O(m×n).'
  },
  {
    language: 'python',
    code: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    
    return dp[m][n]`,
    explanation: 'Python 2D DP for classic LCS problem.'
  },
  {
    language: 'java',
    code: `public int longestCommonSubsequence(String text1, String text2) {
    int m = text1.length();
    int n = text2.length();
    int[][] dp = new int[m + 1][n + 1];
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    return dp[m][n];
}`,
    explanation: 'Java bottom-up DP with 2D table.'
  },
  {
    language: 'cpp',
    code: `int longestCommonSubsequence(string text1, string text2) {
    int m = text1.length();
    int n = text2.length();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    return dp[m][n];
}`,
    explanation: 'C++ efficient 2D DP solution.'
  }
];

export const longestCommonSubsequenceNotes: Notes = {
  intuition: `LCS is classic 2D DP. dp[i][j] = LCS of text1[0..i-1] and text2[0..j-1]. If chars match: dp[i][j] = 1 + dp[i-1][j-1] (extend previous LCS). If don't match: dp[i][j] = max(dp[i-1][j], dp[i][j-1]) (skip one char from either string, take better result). Base case: dp[0][j] = dp[i][0] = 0 (empty string has LCS 0).`,
  approaches: [
    {
      title: '2D DP',
      description: 'Build table bottom-up comparing all pairs of characters.',
      timeComplexity: 'O(m × n) where m, n are string lengths',
      spaceComplexity: 'O(m × n) for DP table',
      steps: [
        'Create (m+1) × (n+1) DP table, initialize with 0',
        'For i from 1 to m',
        'For j from 1 to n',
        'If text1[i-1] == text2[j-1]: dp[i][j] = dp[i-1][j-1] + 1',
        'Else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])',
        'Return dp[m][n]'
      ]
    },
    {
      title: 'Space-Optimized DP',
      description: 'Use two rows instead of full table.',
      timeComplexity: 'O(m × n)',
      spaceComplexity: 'O(min(m, n))',
      steps: [
        'Keep only current and previous row',
        'Update current row based on previous',
        'Swap rows after each iteration',
        'Reduces space to O(n)'
      ]
    },
    {
      title: 'Memoization',
      description: 'Top-down recursive with cache.',
      timeComplexity: 'O(m × n)',
      spaceComplexity: 'O(m × n) + recursion',
      steps: [
        'Recursive function lcs(i, j)',
        'Base: if i or j is 0, return 0',
        'If match: 1 + lcs(i-1, j-1)',
        'Else: max(lcs(i-1, j), lcs(i, j-1))',
        'Memoize results'
      ]
    }
  ],
  keyPoints: [
    'Classic 2D DP problem',
    'dp[i][j] = LCS of text1[0..i-1] and text2[0..j-1]',
    'If match: extend diagonal',
    'If no match: max of skip from either',
    'Base case: empty string LCS is 0',
    'Can optimize space to O(n)',
    'Answer in dp[m][n]'
  ],
  commonMistakes: [
    'Wrong indexing (dp[i] vs text[i-1])',
    'Not initializing base cases',
    'Using min instead of max when skipping',
    'Confusing with longest common substring (different problem)',
    'Off-by-one in array dimensions',
    'Not handling empty strings',
    'Wrong DP recurrence relation',
    'Forgetting +1 when chars match'
  ],
  relatedProblems: [
    'Longest Common Substring',
    'Edit Distance',
    'Delete Operation for Two Strings',
    'Minimum ASCII Delete Sum'
  ]
};
