import type { Solution, Notes } from '../../types';

export const longestSubstringSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function lengthOfLongestSubstring(s) {
    const charSet = new Set();
    let left = 0;
    let maxLength = 0;
    
    for (let right = 0; right < s.length; right++) {
        // Shrink window until no duplicate
        while (charSet.has(s[right])) {
            charSet.delete(s[left]);
            left++;
        }
        
        charSet.add(s[right]);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
    explanation: 'Uses sliding window with a Set to track unique characters. Expands window by moving right pointer, shrinks when duplicate found.'
  },
  {
    language: 'python',
    code: `def lengthOfLongestSubstring(s: str) -> int:
    char_set = set()
    left = 0
    max_length = 0
    
    for right in range(len(s)):
        # Shrink window until no duplicate
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1
        
        char_set.add(s[right])
        max_length = max(max_length, right - left + 1)
    
    return max_length`,
    explanation: 'Python implementation using set for O(1) lookups. Maintains window of unique characters.'
  },
  {
    language: 'java',
    code: `public int lengthOfLongestSubstring(String s) {
    Set<Character> charSet = new HashSet<>();
    int left = 0;
    int maxLength = 0;
    
    for (int right = 0; right < s.length(); right++) {
        // Shrink window until no duplicate
        while (charSet.contains(s.charAt(right))) {
            charSet.remove(s.charAt(left));
            left++;
        }
        
        charSet.add(s.charAt(right));
        maxLength = Math.max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
    explanation: 'Java solution with HashSet. Efficiently handles character tracking with sliding window.'
  },
  {
    language: 'cpp',
    code: `int lengthOfLongestSubstring(string s) {
    unordered_set<char> charSet;
    int left = 0;
    int maxLength = 0;
    
    for (int right = 0; right < s.length(); right++) {
        // Shrink window until no duplicate
        while (charSet.find(s[right]) != charSet.end()) {
            charSet.erase(s[left]);
            left++;
        }
        
        charSet.insert(s[right]);
        maxLength = max(maxLength, right - left + 1);
    }
    
    return maxLength;
}`,
    explanation: 'C++ implementation using unordered_set for O(1) average operations. Classic sliding window pattern.'
  }
];

export const longestSubstringNotes: Notes = {
  intuition: `The key insight is to use a sliding window that maintains unique characters. We expand the window by moving the right pointer and shrink it when we encounter a duplicate character. The window always contains a valid substring without repeating characters.`,
  approaches: [
    {
      title: 'Sliding Window with Set',
      description: 'Maintain a window of unique characters using a Set. Expand right, shrink left when duplicate found.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(n, m)) where m is charset size',
      steps: [
        'Initialize a Set to track characters in current window',
        'Use two pointers (left, right) to maintain window',
        'Expand window by moving right pointer',
        'If duplicate found, shrink window from left until duplicate removed',
        'Update maximum length at each step',
        'Return the maximum length found'
      ]
    },
    {
      title: 'Optimized with HashMap',
      description: 'Store character indices to skip duplicates faster. When duplicate found, jump left pointer directly.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(n, m))',
      steps: [
        'Use HashMap to store character -> index mapping',
        'When duplicate found, jump left to max(left, lastIndex + 1)',
        'Update character index in map',
        'Track maximum window size'
      ]
    }
  ],
  keyPoints: [
    'Sliding window is perfect for substring problems',
    'Set provides O(1) add, remove, and contains operations',
    'No need to check every substring - window expands/contracts efficiently',
    'Maximum length can only increase or stay same, never decreases',
    'Left pointer only moves forward, never backwards'
  ],
  commonMistakes: [
    'Forgetting to remove characters from Set when shrinking window',
    'Not handling empty string edge case',
    'Using nested loops instead of two-pointer approach (inefficient)',
    'Not updating maxLength inside the loop',
    'Trying to use array instead of Set for character tracking'
  ],
  relatedProblems: [
    'Longest Repeating Character Replacement',
    'Minimum Window Substring',
    'Permutation in String',
    'Substring with Concatenation of All Words'
  ]
};
