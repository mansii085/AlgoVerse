import type { Solution, Notes } from '../../types';

export const longestPalindromicSubstringSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function longestPalindrome(s) {
    let start = 0, maxLen = 0;
    
    function expandAroundCenter(left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return right - left - 1;
    }
    
    for (let i = 0; i < s.length; i++) {
        // Odd length palindrome
        const len1 = expandAroundCenter(i, i);
        // Even length palindrome
        const len2 = expandAroundCenter(i, i + 1);
        const len = Math.max(len1, len2);
        
        if (len > maxLen) {
            maxLen = len;
            start = i - Math.floor((len - 1) / 2);
        }
    }
    
    return s.substring(start, start + maxLen);
}`,
    explanation: 'Expand around center for each position. O(n²) time, O(1) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        if len(s) < 2:
            return s
        
        def expand_around_center(left, right):
            while left >= 0 and right < len(s) and s[left] == s[right]:
                left -= 1
                right += 1
            return right - left - 1
        
        start, max_len = 0, 0
        
        for i in range(len(s)):
            # Odd length
            len1 = expand_around_center(i, i)
            # Even length
            len2 = expand_around_center(i, i + 1)
            length = max(len1, len2)
            
            if length > max_len:
                max_len = length
                start = i - (length - 1) // 2
        
        return s[start:start + max_len]`,
    explanation: 'Two-pointer expansion from each center. O(n²) time, O(1) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public String longestPalindrome(String s) {
        if (s.length() < 2) return s;
        
        int start = 0, maxLen = 0;
        
        for (int i = 0; i < s.length(); i++) {
            int len1 = expandAroundCenter(s, i, i);
            int len2 = expandAroundCenter(s, i, i + 1);
            int len = Math.max(len1, len2);
            
            if (len > maxLen) {
                maxLen = len;
                start = i - (len - 1) / 2;
            }
        }
        
        return s.substring(start, start + maxLen);
    }
    
    private int expandAroundCenter(String s, int left, int right) {
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        return right - left - 1;
    }
}`,
    explanation: 'Helper method for expansion, track longest palindrome. O(n²) time, O(1) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    string longestPalindrome(string s) {
        if (s.length() < 2) return s;
        
        int start = 0, maxLen = 0;
        
        for (int i = 0; i < s.length(); i++) {
            int len1 = expandAroundCenter(s, i, i);
            int len2 = expandAroundCenter(s, i, i + 1);
            int len = max(len1, len2);
            
            if (len > maxLen) {
                maxLen = len;
                start = i - (len - 1) / 2;
            }
        }
        
        return s.substr(start, maxLen);
    }
    
private:
    int expandAroundCenter(const string& s, int left, int right) {
        while (left >= 0 && right < s.length() && s[left] == s[right]) {
            left--;
            right++;
        }
        return right - left - 1;
    }
};`,
    explanation: 'Expand from each center, maintain start and length. O(n²) time, O(1) space'
  }
];

export const longestPalindromicSubstringNotes: Notes = {
  intuition: `Find longest substring that reads same forwards and backwards. Key insight: palindromes expand around center. Check each position as potential center (odd length) and each pair as center (even length).`,
  
  approaches: [
    {
      title: 'Expand Around Center',
      description: 'Treat each position as potential palindrome center',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      steps: [
        'For each position i:',
        '  Expand around i for odd-length palindrome',
        '  Expand around i and i+1 for even-length',
        'Expansion: compare characters moving outward',
        'Track longest palindrome found',
        'Return substring using start index and length',
        'Clean and space-efficient'
      ]
    },
    {
      title: 'Dynamic Programming',
      description: 'Build solution using smaller palindromes',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n²)',
      steps: [
        'dp[i][j] = true if s[i...j] is palindrome',
        'Base case: single characters are palindromes',
        'Two characters: s[i] == s[i+1]',
        'Longer: dp[i][j] = (s[i] == s[j]) && dp[i+1][j-1]',
        'Fill table diagonally by length',
        'Track longest palindrome during fill',
        'More space but systematic'
      ]
    },
    {
      title: 'Manacher\'s Algorithm',
      description: 'Linear time using palindrome properties',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        'Transform string: insert # between chars',
        'Track center and right boundary of palindrome',
        'Use mirror property to skip expansions',
        'For positions within boundary, reuse known info',
        'Expand only when necessary',
        'Most efficient but complex to implement',
        'Overkill for most interviews'
      ]
    }
  ],
  
  keyPoints: [
    'Palindromes have two types of centers: single char or pair',
    'Must check both odd and even length palindromes',
    'Expand around center is simplest and space-efficient',
    'DP uses O(n²) space but systematic',
    'Manacher\'s is O(n) but rarely asked in interviews',
    'Start index calculation: i - (len - 1) / 2',
    'Length from expansion: right - left - 1',
    'Single character is valid palindrome'
  ],
  
  commonMistakes: [
    'Only checking odd-length palindromes',
    'Incorrect start index calculation',
    'Off-by-one in expansion boundaries',
    'Not handling single character edge case',
    'Confusing substring vs subsequence',
    'Wrong length calculation after expansion',
    'Comparing indices instead of characters'
  ],
  
  relatedProblems: [
    'Palindromic Substrings',
    'Longest Palindromic Subsequence',
    'Palindrome Partitioning',
    'Valid Palindrome II',
    'Shortest Palindrome',
    'Palindrome Pairs'
  ]
};
