import type { Solution, Notes } from '../../types';

export const wordBreakSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);
    const dp = new Array(s.length + 1).fill(false);
    dp[0] = true; // Empty string
    
    for (let i = 1; i <= s.length; i++) {
        for (let j = 0; j < i; j++) {
            if (dp[j] && wordSet.has(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }
    
    return dp[s.length];
}`,
    explanation: 'DP where dp[i] = can segment s[0...i-1]. O(n²m) time where m is average word length, O(n) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        word_set = set(wordDict)
        dp = [False] * (len(s) + 1)
        dp[0] = True
        
        for i in range(1, len(s) + 1):
            for j in range(i):
                if dp[j] and s[j:i] in word_set:
                    dp[i] = True
                    break
        
        return dp[len(s)]`,
    explanation: 'Bottom-up DP with set for O(1) word lookup. O(n²) time, O(n + m) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> wordSet = new HashSet<>(wordDict);
        boolean[] dp = new boolean[s.length() + 1];
        dp[0] = true;
        
        for (int i = 1; i <= s.length(); i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && wordSet.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        
        return dp[s.length()];
    }
}`,
    explanation: 'DP with HashSet for fast word checking. O(n²m) time, O(n + m) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> wordSet(wordDict.begin(), wordDict.end());
        vector<bool> dp(s.length() + 1, false);
        dp[0] = true;
        
        for (int i = 1; i <= s.length(); i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && wordSet.find(s.substr(j, i - j)) != wordSet.end()) {
                    dp[i] = true;
                    break;
                }
            }
        }
        
        return dp[s.length()];
    }
};`,
    explanation: 'Unordered_set for O(1) lookup, DP array for segmentation. O(n²m) time, O(n) space'
  }
];

export const wordBreakNotes: Notes = {
  intuition: `Determine if string can be segmented into dictionary words. Use DP where dp[i] represents whether s[0...i-1] can be segmented. For each position, check all previous positions to see if we can form valid segmentation.`,
  
  approaches: [
    {
      title: 'Dynamic Programming',
      description: 'Build solution from smaller subproblems',
      timeComplexity: 'O(n² × m) where m is average word length',
      spaceComplexity: 'O(n + m) for DP array and set',
      steps: [
        'dp[i] = true if s[0...i-1] can be segmented',
        'dp[0] = true (empty string always valid)',
        'For each position i from 1 to n:',
        '  For each position j from 0 to i-1:',
        '    If dp[j] is true AND s[j...i-1] in dictionary:',
        '      dp[i] = true, break',
        'Return dp[n]',
        'Use HashSet for O(1) word lookup'
      ]
    },
    {
      title: 'BFS Approach',
      description: 'Treat as graph, find path from start to end',
      timeComplexity: 'O(n² × m)',
      spaceComplexity: 'O(n)',
      steps: [
        'Use queue starting with index 0',
        'Track visited indices to avoid cycles',
        'For each index in queue:',
        '  Try all possible word endings',
        '  If word found, add end index to queue',
        '  If reach string length, return true',
        'Alternative perspective on same problem'
      ]
    },
    {
      title: 'Trie Optimization',
      description: 'Use Trie for efficient prefix checking',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(total characters in dictionary)',
      steps: [
        'Build Trie from dictionary',
        'DP similar to approach 1',
        'Use Trie to avoid checking invalid prefixes',
        'Can prune search space effectively',
        'Better when dictionary is large'
      ]
    }
  ],
  
  keyPoints: [
    'DP bottom-up from position 0 to n',
    'dp[i] depends on dp[j] for all j < i',
    'HashSet crucial for O(1) word lookup',
    'Can break inner loop early when dp[i] = true',
    'Words can be reused multiple times',
    'Empty string considered valid segmentation',
    'Similar to coin change problem structure'
  ],
  
  commonMistakes: [
    'Not using HashSet (O(n) lookup makes it O(n³))',
    'Incorrect substring indices (j to i, not j to i-1)',
    'Not initializing dp[0] = true',
    'Thinking words can only be used once',
    'Off-by-one errors in loop bounds',
    'Not handling empty string case'
  ],
  
  relatedProblems: [
    'Word Break II',
    'Concatenated Words',
    'Extra Characters in a String',
    'Decode String',
    'Minimum Number of Refueling Stops'
  ]
};
