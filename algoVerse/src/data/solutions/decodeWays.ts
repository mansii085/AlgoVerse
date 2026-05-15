import type { Solution, Notes } from '../../types';

export const decodeWaysSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function numDecodings(s) {
    if (s[0] === '0') return 0;
    
    const n = s.length;
    const dp = new Array(n + 1);
    dp[0] = 1;
    dp[1] = 1;
    
    for (let i = 2; i <= n; i++) {
        dp[i] = 0;
        
        const oneDigit = parseInt(s.substring(i-1, i));
        const twoDigits = parseInt(s.substring(i-2, i));
        
        if (oneDigit >= 1) dp[i] += dp[i-1];
        if (twoDigits >= 10 && twoDigits <= 26) dp[i] += dp[i-2];
    }
    
    return dp[n];
}`,
    explanation: 'DP where dp[i] = ways to decode s[0...i-1]. O(n) time and space'
  },
  {
    language: 'python',
    code: `class Solution:
    def numDecodings(self, s: str) -> int:
        if s[0] == '0':
            return 0
        
        n = len(s)
        dp = [0] * (n + 1)
        dp[0] = 1
        dp[1] = 1
        
        for i in range(2, n + 1):
            one_digit = int(s[i-1:i])
            two_digits = int(s[i-2:i])
            
            if one_digit >= 1:
                dp[i] += dp[i-1]
            if 10 <= two_digits <= 26:
                dp[i] += dp[i-2]
        
        return dp[n]`,
    explanation: 'Dynamic programming with digit validation. O(n) time and space'
  },
  {
    language: 'java',
    code: `class Solution {
    public int numDecodings(String s) {
        if (s.charAt(0) == '0') return 0;
        
        int n = s.length();
        int[] dp = new int[n + 1];
        dp[0] = 1;
        dp[1] = 1;
        
        for (int i = 2; i <= n; i++) {
            int oneDigit = s.charAt(i-1) - '0';
            int twoDigits = Integer.parseInt(s.substring(i-2, i));
            
            if (oneDigit >= 1) {
                dp[i] += dp[i-1];
            }
            if (twoDigits >= 10 && twoDigits <= 26) {
                dp[i] += dp[i-2];
            }
        }
        
        return dp[n];
    }
}`,
    explanation: 'DP counting valid decodings. O(n) time, O(n) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    int numDecodings(string s) {
        if (s[0] == '0') return 0;
        
        int n = s.length();
        vector<int> dp(n + 1, 0);
        dp[0] = 1;
        dp[1] = 1;
        
        for (int i = 2; i <= n; i++) {
            int oneDigit = s[i-1] - '0';
            int twoDigits = stoi(s.substr(i-2, 2));
            
            if (oneDigit >= 1) {
                dp[i] += dp[i-1];
            }
            if (twoDigits >= 10 && twoDigits <= 26) {
                dp[i] += dp[i-2];
            }
        }
        
        return dp[n];
    }
};`,
    explanation: 'DP solution with range validation. O(n) time, O(n) space'
  }
];

export const decodeWaysNotes: Notes = {
  intuition: `Similar to climbing stairs but with constraints. At each position, can decode 1 digit (1-9) or 2 digits (10-26). dp[i] = ways to decode first i characters.`,
  
  approaches: [
    {
      title: 'Dynamic Programming',
      description: 'Build solution bottom-up counting ways to decode up to each position',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        'dp[i] = number of ways to decode s[0...i-1]',
        'dp[0] = 1 (empty string), dp[1] = 1 (first char if valid)',
        'For each position i from 2 to n:',
        '  Check one-digit: if s[i-1] is 1-9, add dp[i-1]',
        '  Check two-digit: if s[i-2:i] is 10-26, add dp[i-2]',
        'Return dp[n]'
      ]
    },
    {
      title: 'Space-Optimized DP',
      description: 'Only need last two values, use variables instead of array',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Use two variables: prev1 = dp[i-1], prev2 = dp[i-2]',
        'Initialize prev2 = 1, prev1 = 1',
        'For each position, calculate current',
        'Update prev2 = prev1, prev1 = current',
        'Return prev1 at end',
        'Reduces space from O(n) to O(1)'
      ]
    }
  ],
  
  keyPoints: [
    'Leading zero makes string undecodable',
    'Valid one-digit codes: 1-9 (not 0)',
    'Valid two-digit codes: 10-26',
    'Similar recurrence to Fibonacci/climbing stairs',
    'dp[i] depends on dp[i-1] and dp[i-2]',
    'Can optimize space to O(1) with two variables'
  ],
  
  commonMistakes: [
    'Not handling leading zeros correctly',
    'Allowing 00, 01-09 as valid two-digit codes',
    'Forgetting codes must be 1-26, not just positive',
    'Not checking if two-digit >= 10 (e.g., 01 invalid)',
    'Off-by-one errors in substring indices'
  ],
  
  relatedProblems: [
    'Decode Ways II',
    'Climbing Stairs',
    'Fibonacci Number',
    'Count and Say',
    'Restore IP Addresses'
  ]
};