import type { Solution, Notes } from '../../types';

export const wordLadderSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function ladderLength(beginWord, endWord, wordList) {
    const wordSet = new Set(wordList);
    if (!wordSet.has(endWord)) return 0;
    
    const queue = [[beginWord, 1]];
    
    while (queue.length > 0) {
        const [word, level] = queue.shift();
        
        if (word === endWord) return level;
        
        // Try all possible transformations
        for (let i = 0; i < word.length; i++) {
            for (let c = 97; c <= 122; c++) { // 'a' to 'z'
                const newWord = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
                
                if (wordSet.has(newWord)) {
                    queue.push([newWord, level + 1]);
                    wordSet.delete(newWord); // Mark as visited
                }
            }
        }
    }
    
    return 0;
}`,
    explanation: 'BFS explores all words one transformation away. Queue stores [word, level]. Try all 26 letters at each position.'
  },
  {
    language: 'python',
    code: `def ladderLength(beginWord: str, endWord: str, wordList: List[str]) -> int:
    word_set = set(wordList)
    if endWord not in word_set:
        return 0
    
    queue = deque([(beginWord, 1)])
    
    while queue:
        word, level = queue.popleft()
        
        if word == endWord:
            return level
        
        # Try all possible transformations
        for i in range(len(word)):
            for c in 'abcdefghijklmnopqrstuvwxyz':
                new_word = word[:i] + c + word[i+1:]
                
                if new_word in word_set:
                    queue.append((new_word, level + 1))
                    word_set.remove(new_word)  # Mark as visited
    
    return 0`,
    explanation: 'Python BFS with deque. Removes words from set after visiting to avoid cycles.'
  },
  {
    language: 'java',
    code: `public int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> wordSet = new HashSet<>(wordList);
    if (!wordSet.contains(endWord)) return 0;
    
    Queue<Pair<String, Integer>> queue = new LinkedList<>();
    queue.offer(new Pair<>(beginWord, 1));
    
    while (!queue.isEmpty()) {
        Pair<String, Integer> current = queue.poll();
        String word = current.getKey();
        int level = current.getValue();
        
        if (word.equals(endWord)) return level;
        
        // Try all possible transformations
        char[] wordArray = word.toCharArray();
        for (int i = 0; i < wordArray.length; i++) {
            char original = wordArray[i];
            
            for (char c = 'a'; c <= 'z'; c++) {
                wordArray[i] = c;
                String newWord = new String(wordArray);
                
                if (wordSet.contains(newWord)) {
                    queue.offer(new Pair<>(newWord, level + 1));
                    wordSet.remove(newWord);
                }
            }
            
            wordArray[i] = original; // Restore
        }
    }
    
    return 0;
}`,
    explanation: 'Java BFS with Queue and HashSet. Modifies char array for efficiency.'
  },
  {
    language: 'cpp',
    code: `int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
    unordered_set<string> wordSet(wordList.begin(), wordList.end());
    if (wordSet.find(endWord) == wordSet.end()) return 0;
    
    queue<pair<string, int>> q;
    q.push({beginWord, 1});
    
    while (!q.empty()) {
        auto [word, level] = q.front();
        q.pop();
        
        if (word == endWord) return level;
        
        // Try all possible transformations
        for (int i = 0; i < word.length(); i++) {
            char original = word[i];
            
            for (char c = 'a'; c <= 'z'; c++) {
                word[i] = c;
                
                if (wordSet.find(word) != wordSet.end()) {
                    q.push({word, level + 1});
                    wordSet.erase(word);
                }
            }
            
            word[i] = original; // Restore
        }
    }
    
    return 0;
}`,
    explanation: 'C++ BFS with queue of pairs. Structured bindings for clean code.'
  }
];

export const wordLadderNotes: Notes = {
  intuition: `This is a shortest path problem in an unweighted graph where each word is a node and edges exist between words differing by one letter. BFS guarantees shortest path. For each word, try changing each character to all 26 letters and check if result is in dictionary. Mark visited words to avoid cycles. First time we reach endWord gives shortest transformation sequence.`,
  approaches: [
    {
      title: 'BFS with Character Replacement',
      description: 'Use BFS to explore words level by level. Try all 26 letters at each position.',
      timeComplexity: 'O(M² × N) where M is word length, N is dictionary size',
      spaceComplexity: 'O(N) for queue and set',
      steps: [
        'Check if endWord is in dictionary',
        'Initialize queue with [beginWord, level=1]',
        'While queue not empty, dequeue word',
        'If word equals endWord, return level',
        'For each character position in word',
        'Try replacing with all 26 letters',
        'If new word in dictionary, enqueue with level+1',
        'Remove from dictionary to mark visited',
        'Return 0 if no path found'
      ]
    },
    {
      title: 'Bidirectional BFS',
      description: 'Search from both begin and end simultaneously. Meet in middle for faster search.',
      timeComplexity: 'O(M² × N) but faster in practice',
      spaceComplexity: 'O(N)',
      steps: [
        'Maintain two sets: beginSet and endSet',
        'Always expand smaller set',
        'Generate neighbors for current set',
        'If neighbor in other set, path found',
        'Otherwise add to temp set',
        'Swap current set with temp set',
        'Continue until sets meet or empty'
      ]
    }
  ],
  keyPoints: [
    'BFS guarantees shortest path in unweighted graph',
    'Try all 26 letters at each position (M × 26 combinations)',
    'Remove words from dictionary after visiting (marks as visited)',
    'Level in queue tracks transformation count',
    'Early termination when endWord found',
    'Bidirectional BFS can significantly speed up search'
  ],
  commonMistakes: [
    'Using DFS instead of BFS (won\'t find shortest path)',
    'Not checking if endWord exists in dictionary',
    'Not marking words as visited (infinite loops)',
    'Comparing against all dictionary words (too slow)',
    'Creating separate visited set (unnecessary, remove from wordSet)',
    'Not handling case where no transformation exists',
    'Modifying dictionary list instead of using set'
  ],
  relatedProblems: [
    'Word Ladder II',
    'Minimum Genetic Mutation',
    'Open the Lock',
    'Shortest Path in Binary Matrix'
  ]
};
