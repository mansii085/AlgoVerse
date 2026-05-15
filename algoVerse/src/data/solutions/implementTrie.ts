import type { Solution, Notes } from '../../types';

export const implementTrieSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `class TrieNode {
    constructor() {
        this.children = {};
        this.isEndOfWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }
    
    insert(word) {
        let node = this.root;
        for (const char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        node.isEndOfWord = true;
    }
    
    search(word) {
        let node = this.root;
        for (const char of word) {
            if (!node.children[char]) {
                return false;
            }
            node = node.children[char];
        }
        return node.isEndOfWord;
    }
    
    startsWith(prefix) {
        let node = this.root;
        for (const char of prefix) {
            if (!node.children[char]) {
                return false;
            }
            node = node.children[char];
        }
        return true;
    }
}`,
    explanation: 'Trie with map-based children. Insert/Search/StartsWith all O(m) where m is word length'
  },
  {
    language: 'python',
    code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end_of_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    
    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end_of_word = True
    
    def search(self, word: str) -> bool:
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end_of_word
    
    def startsWith(self, prefix: str) -> bool:
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True`,
    explanation: 'Dictionary-based Trie, each operation O(m) time, O(n×m) total space'
  },
  {
    language: 'java',
    code: `class TrieNode {
    Map<Character, TrieNode> children;
    boolean isEndOfWord;
    
    TrieNode() {
        children = new HashMap<>();
        isEndOfWord = false;
    }
}

class Trie {
    private TrieNode root;
    
    public Trie() {
        root = new TrieNode();
    }
    
    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            node.children.putIfAbsent(c, new TrieNode());
            node = node.children.get(c);
        }
        node.isEndOfWord = true;
    }
    
    public boolean search(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            node = node.children.get(c);
            if (node == null) return false;
        }
        return node.isEndOfWord;
    }
    
    public boolean startsWith(String prefix) {
        TrieNode node = root;
        for (char c : prefix.toCharArray()) {
            node = node.children.get(c);
            if (node == null) return false;
        }
        return true;
    }
}`,
    explanation: 'HashMap-based Trie with separate TrieNode class. O(m) per operation'
  },
  {
    language: 'cpp',
    code: `class TrieNode {
public:
    unordered_map<char, TrieNode*> children;
    bool isEndOfWord;
    
    TrieNode() : isEndOfWord(false) {}
};

class Trie {
private:
    TrieNode* root;
    
public:
    Trie() {
        root = new TrieNode();
    }
    
    void insert(string word) {
        TrieNode* node = root;
        for (char c : word) {
            if (node->children.find(c) == node->children.end()) {
                node->children[c] = new TrieNode();
            }
            node = node->children[c];
        }
        node->isEndOfWord = true;
    }
    
    bool search(string word) {
        TrieNode* node = root;
        for (char c : word) {
            if (node->children.find(c) == node->children.end()) {
                return false;
            }
            node = node->children[c];
        }
        return node->isEndOfWord;
    }
    
    bool startsWith(string prefix) {
        TrieNode* node = root;
        for (char c : prefix) {
            if (node->children.find(c) == node->children.end()) {
                return false;
            }
            node = node->children[c];
        }
        return true;
    }
};`,
    explanation: 'Unordered_map for children, pointers for nodes. O(m) operations'
  }
];

export const implementTrieNotes: Notes = {
  intuition: `Trie (prefix tree) efficiently stores strings with shared prefixes. Each node represents a character, paths from root form words. Enables fast prefix and exact word lookups in O(m) time where m is word/prefix length.`,
  
  approaches: [
    {
      title: 'Hash Map Based Trie',
      description: 'Use hash map for children, flexible character set',
      timeComplexity: 'O(m) per operation where m is word length',
      spaceComplexity: 'O(n × m) where n is number of words',
      steps: [
        'TrieNode has children map and isEndOfWord flag',
        'Insert: traverse/create path for each character, mark end',
        'Search: traverse path, check isEndOfWord at end',
        'StartsWith: traverse path, return true if complete',
        'HashMap flexible for any character set',
        'Good default choice'
      ]
    },
    {
      title: 'Array Based Trie (lowercase a-z)',
      description: 'Fixed size array[26] for children, space-time tradeoff',
      timeComplexity: 'O(m) per operation',
      spaceComplexity: 'O(n × m × 26) - wasteful if sparse',
      steps: [
        'TrieNode has children[26] array',
        'Index = char - \'a\'',
        'Faster access than hash map (direct indexing)',
        'Wastes space if many nodes have few children',
        'Only works for fixed character set',
        'Good for dense tries, lowercase only'
      ]
    }
  ],
  
  keyPoints: [
    'Each node stores one character in path',
    'isEndOfWord distinguishes prefixes from complete words',
    'Root node represents empty string',
    'All operations O(m) independent of number of words',
    'Space efficient for words with common prefixes',
    'Can be extended for deletion, wildcard search',
    'Alternative to hash set for string storage',
    'Enables autocomplete, spell check applications'
  ],
  
  commonMistakes: [
    'Forgetting isEndOfWord flag (can\'t distinguish "app" from "apple")',
    'Not handling empty string edge case',
    'Creating new nodes in search/startsWith (should only traverse)',
    'Confusing search with startsWith',
    'Memory leaks in C++ (not deleting nodes)',
    'Using wrong index calculation for array-based trie',
    'Not initializing root node'
  ],
  
  relatedProblems: [
    'Add and Search Word - Data Structure Design',
    'Design Add and Search Words Data Structure',
    'Word Search II',
    'Replace Words',
    'Implement Magic Dictionary',
    'Longest Word in Dictionary'
  ]
};
