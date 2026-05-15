import type { Solution, Notes } from '../../types';

export const groupAnagramsSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function groupAnagrams(strs) {
    const map = new Map();
    
    for (const str of strs) {
        // Sort string to get key
        const key = str.split('').sort().join('');
        
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key).push(str);
    }
    
    return Array.from(map.values());
}`,
    explanation: 'Uses sorted string as key in HashMap. Anagrams will have same sorted key. Groups all anagrams together.'
  },
  {
    language: 'python',
    code: `def groupAnagrams(strs: List[str]) -> List[List[str]]:
    from collections import defaultdict
    
    anagram_map = defaultdict(list)
    
    for s in strs:
        # Sort string to get key
        key = ''.join(sorted(s))
        anagram_map[key].append(s)
    
    return list(anagram_map.values())`,
    explanation: 'Python solution using defaultdict for cleaner code. Sorted string serves as grouping key.'
  },
  {
    language: 'java',
    code: `public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    
    for (String str : strs) {
        // Sort string to get key
        char[] chars = str.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        
        if (!map.containsKey(key)) {
            map.put(key, new ArrayList<>());
        }
        map.get(key).add(str);
    }
    
    return new ArrayList<>(map.values());
}`,
    explanation: 'Java implementation converting strings to char arrays for sorting. Uses HashMap for grouping.'
  },
  {
    language: 'cpp',
    code: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> map;
    
    for (const string& str : strs) {
        // Sort string to get key
        string key = str;
        sort(key.begin(), key.end());
        map[key].push_back(str);
    }
    
    vector<vector<string>> result;
    for (auto& pair : map) {
        result.push_back(pair.second);
    }
    
    return result;
}`,
    explanation: 'C++ solution using unordered_map. Sorts each string to create grouping key.'
  }
];

export const groupAnagramsNotes: Notes = {
  intuition: `Anagrams are strings with the same characters in different order. If we sort all strings, anagrams will become identical. We can use this sorted version as a key in a HashMap to group all anagrams together. All strings that produce the same key are anagrams of each other.`,
  approaches: [
    {
      title: 'Sorted String as Key',
      description: 'Sort each string and use it as HashMap key. All anagrams will have same sorted form.',
      timeComplexity: 'O(n * k log k) where n is number of strings, k is max length',
      spaceComplexity: 'O(n * k) for storing all strings',
      steps: [
        'Create a HashMap to store sorted string -> list of anagrams',
        'For each string, sort its characters',
        'Use sorted string as key in HashMap',
        'Append original string to the list at that key',
        'Return all values from HashMap as result'
      ]
    },
    {
      title: 'Character Count as Key',
      description: 'Create frequency array [26] for each string. Use this as key (more efficient than sorting).',
      timeComplexity: 'O(n * k) - better than sorting approach',
      spaceComplexity: 'O(n * k)',
      steps: [
        'For each string, create count array of size 26',
        'Count frequency of each character',
        'Convert count array to string key (e.g., "1#2#0#1...")',
        'Use this key in HashMap',
        'Group strings with same count pattern'
      ]
    }
  ],
  keyPoints: [
    'Anagrams have identical character frequencies',
    'Sorting provides easy way to create consistent key',
    'Character count method is faster for long strings',
    'HashMap allows O(1) grouping operations',
    'No need to compare strings with each other directly'
  ],
  commonMistakes: [
    'Not handling empty strings correctly',
    'Comparing every string with every other (O(n²) approach)',
    'Using array instead of HashMap (slower lookups)',
    'Not considering case sensitivity requirements',
    'Forgetting to convert sorted char array back to string for key'
  ],
  relatedProblems: [
    'Valid Anagram',
    'Find All Anagrams in a String',
    'Isomorphic Strings',
    'Sort Characters by Frequency'
  ]
};
