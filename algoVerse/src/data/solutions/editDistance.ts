import type { Solution, Notes } from '../../types';

export const editDistanceSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function minDistance(word1, word2) {
    const m = word1.length, n = word2.length;
    const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
    
    // Base cases
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i-1] === word2[j-1]) {
                dp[i][j] = dp[i-1][j-1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i-1][j],    // Delete
                    dp[i][j-1],    // Insert
                    dp[i-1][j-1]   // Replace
                );
            }
        }
    }
    
    return dp[m][n];
}`,
    explanation: '2D DP tracking min operations to convert substrings. O(mn) time and space'
  },
  {
    language: 'python',
    code: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        
        # Base cases
        for i in range(m + 1):
            dp[i][0] = i
        for j in range(n + 1):
            dp[0][j] = j
        
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if word1[i-1] == word2[j-1]:
                    dp[i][j] = dp[i-1][j-1]
                else:
                    dp[i][j] = 1 + min(
                        dp[i-1][j],    # Delete
                        dp[i][j-1],    # Insert
                        dp[i-1][j-1]   # Replace
                    )
        
        return dp[m][n]`,
    explanation: 'Classic DP solution with 2D table. O(mn) time, O(mn) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        
        // Base cases
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i-1) == word2.charAt(j-1)) {
                    dp[i][j] = dp[i-1][j-1];
                } else {
                    dp[i][j] = 1 + Math.min(
                        Math.min(dp[i-1][j], dp[i][j-1]),
                        dp[i-1][j-1]
                    );
                }
            }
        }
        
        return dp[m][n];
    }
}`,
    explanation: '2D DP array with three operation choices. O(mn) time and space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    int minDistance(string word1, string word2) {
        int m = word1.length(), n = word2.length();
        vector<vector<int>> dp(m + 1, vector<int>(n + 1));
        
        // Base cases
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1[i-1] == word2[j-1]) {
                    dp[i][j] = dp[i-1][j-1];
                } else {
                    dp[i][j] = 1 + min({
                        dp[i-1][j],    // Delete
                        dp[i][j-1],    // Insert
                        dp[i-1][j-1]   // Replace
                    });
                }
            }
        }
        
        return dp[m][n];
    }
};`,
    explanation: 'Vector-based DP with min of three operations. O(mn) time and space'
  }
];

export const editDistanceNotes: Notes = {
  intuition: `Minimum operations (insert, delete, replace) to convert word1 to word2. Use DP where dp[i][j] = min operations to convert word1[0...i-1] to word2[0...j-1]. If characters match, no operation needed. Otherwise, try all three operations and take minimum.`,
  
  approaches: [
    {
      title: '2D Dynamic Programming',
      description: 'Build table of min operations for all substrings',
      timeComplexity: 'O(m × n)',
      spaceComplexity: 'O(m × n)',
      steps: [
        'dp[i][j] = min ops to convert word1[0..i-1] to word2[0..j-1]',
        'Base case: dp[i][0] = i (delete all), dp[0][j] = j (insert all)',
        'If word1[i-1] == word2[j-1]: dp[i][j] = dp[i-1][j-1]',
        'Else: dp[i][j] = 1 + min of:',
        '  dp[i-1][j] (delete from word1)',
        '  dp[i][j-1] (insert into word1)',
        '  dp[i-1][j-1] (replace)',
        'Return dp[m][n]',
        'Classic DP approach'
      ]
    },
    {
      title: 'Space Optimized 1D DP',
      description: 'Only keep two rows instead of full table',
      timeComplexity: 'O(m × n)',
      spaceComplexity: 'O(min(m, n))',
      steps: [
        'Only need previous row to compute current row',
        'Use two arrays of size n+1, alternate between them',
        'Or use single array with careful indexing',
        'Same logic as 2D but space efficient',
        'Good for large inputs',
        'Trade clarity for space'
      ]
    }
  ],
  
  keyPoints: [
    'Also called Levenshtein distance',
    'Three operations: insert, delete, replace',
    'dp[i][j] depends on three previous states',
    'Base cases crucial: empty string conversions',
    'When chars match, no operation needed',
    'Each operation costs 1',
    'Can reconstruct actual operations by backtracking',
    'Classic DP problem for string transformation'
  ],
  
  commonMistakes: [
    'Wrong base case initialization',
    'Off-by-one errors in string indexing',
    'Forgetting to check character match first',
    'Taking max instead of min',
    'Not adding 1 to operation count',
    'Confusing indices (dp uses 1-indexed, strings 0-indexed)',
    'Incorrect operation interpretations'
  ],
  
  relatedProblems: [
    'Delete Operation for Two Strings',
    'Minimum ASCII Delete Sum for Two Strings',
    'One Edit Distance',
    'Longest Common Subsequence',
    'Distinct Subsequences',
    'Interleaving String'
  ]
};
