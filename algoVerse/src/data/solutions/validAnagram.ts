import type { Solution, Notes } from '../../types';

export const validAnagramSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    
    const count = {};
    
    // Count characters in s
    for (const char of s) {
        count[char] = (count[char] || 0) + 1;
    }
    
    // Subtract characters in t
    for (const char of t) {
        if (!count[char]) return false;
        count[char]--;
    }
    
    return true;
}`,
    explanation: 'Hash map to count character frequencies. Anagrams have identical character counts.'
  },
  {
    language: 'python',
    code: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    
    from collections import Counter
    return Counter(s) == Counter(t)

# Alternative without Counter
def isAnagramManual(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    
    count = {}
    
    for char in s:
        count[char] = count.get(char, 0) + 1
    
    for char in t:
        if char not in count:
            return False
        count[char] -= 1
        if count[char] < 0:
            return False
    
    return True`,
    explanation: 'Python Counter for clean comparison, or manual hash map.'
  },
  {
    language: 'java',
    code: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    
    int[] count = new int[26]; // Only lowercase letters
    
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    
    for (int c : count) {
        if (c != 0) return false;
    }
    
    return true;
}`,
    explanation: 'Java using fixed-size array for lowercase English letters (efficient).'
  },
  {
    language: 'cpp',
    code: `bool isAnagram(string s, string t) {
    if (s.length() != t.length()) return false;
    
    unordered_map<char, int> count;
    
    for (char c : s) {
        count[c]++;
    }
    
    for (char c : t) {
        if (count[c] == 0) return false;
        count[c]--;
    }
    
    return true;
}

// Array approach for lowercase only
bool isAnagramArray(string s, string t) {
    if (s.length() != t.length()) return false;
    
    vector<int> count(26, 0);
    
    for (int i = 0; i < s.length(); i++) {
        count[s[i] - 'a']++;
        count[t[i] - 'a']--;
    }
    
    return all_of(count.begin(), count.end(), [](int c) { return c == 0; });
}`,
    explanation: 'C++ with unordered_map or array for lowercase letters.'
  }
];

export const validAnagramNotes: Notes = {
  intuition: `Anagrams have same characters with same frequencies, just rearranged. Count character frequencies in both strings - if counts match, they're anagrams. Can use hash map or, for lowercase English letters, a size-26 array. Early return if lengths differ (can't be anagrams).`,
  approaches: [
    {
      title: 'Hash Map Character Count',
      description: 'Count chars in s, subtract chars in t. All counts should be zero.',
      timeComplexity: 'O(n) where n = string length',
      spaceComplexity: 'O(1) - max 26 letters for English, O(k) for Unicode',
      steps: [
        'Check if lengths equal, return false if not',
        'Create hash map to count characters',
        'Iterate through s, increment counts',
        'Iterate through t, decrement counts',
        'If any char not in map or count < 0, return false',
        'Return true if all counts zero'
      ]
    },
    {
      title: 'Fixed Array (Lowercase Only)',
      description: 'Use size-26 array indexed by char - \'a\'. More space-efficient.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) - fixed size 26',
      steps: [
        'Check lengths',
        'Create int array of size 26',
        'For each char in s: count[char - \'a\']++',
        'For each char in t: count[char - \'a\']--',
        'Check if all counts are zero'
      ]
    },
    {
      title: 'Sorting',
      description: 'Sort both strings, compare if equal.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) or O(n) depending on sort',
      steps: [
        'Sort string s',
        'Sort string t',
        'Return s == t'
      ]
    }
  ],
  keyPoints: [
    'Anagrams have identical character frequencies',
    'Hash map works for any character set',
    'Array more efficient for limited charset (lowercase)',
    'Length check is crucial optimization',
    'Sorting works but O(n log n), worse than O(n)',
    'Can increment s and decrement t in single loop',
    'Space O(1) for English letters, O(k) for Unicode'
  ],
  commonMistakes: [
    'Not checking lengths first',
    'Using sorting when hash map is faster',
    'Not handling Unicode characters correctly',
    'Assuming only lowercase (problem may allow mixed)',
    'Creating two separate hash maps instead of one',
    'Not checking for negative counts',
    'Using O(n) extra space when O(1) possible (arrays)'
  ],
  relatedProblems: [
    'Group Anagrams',
    'Find All Anagrams in a String',
    'Permutation in String',
    'Check if One String Swap Can Make Strings Equal'
  ]
};
