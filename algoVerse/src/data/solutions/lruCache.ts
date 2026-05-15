import type { Solution, Notes } from '../../types';

export const lruCacheSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }
    
    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }
        
        // Move to end (most recently used)
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }
    
    put(key, value) {
        // Remove if exists (will re-add at end)
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }
        
        this.cache.set(key, value);
        
        // Remove least recently used (first item)
        if (this.cache.size > this.capacity) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
    }
}`,
    explanation: 'JavaScript Map maintains insertion order. Delete and re-insert to move to end. First item is LRU.'
  },
  {
    language: 'python',
    code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.cache = OrderedDict()
        self.capacity = capacity
    
    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        
        # Move to end (most recently used)
        self.cache.move_to_end(key)
        return self.cache[key]
    
    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            # Update and move to end
            self.cache.move_to_end(key)
        
        self.cache[key] = value
        
        # Remove least recently used (first item)
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`,
    explanation: 'Python OrderedDict provides move_to_end() for O(1) reordering. popitem(last=False) removes LRU.'
  },
  {
    language: 'java',
    code: `class LRUCache {
    private class Node {
        int key, value;
        Node prev, next;
        
        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }
    
    private Map<Integer, Node> cache;
    private int capacity;
    private Node head, tail;
    
    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.cache = new HashMap<>();
        
        // Dummy head and tail
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }
    
    public int get(int key) {
        if (!cache.containsKey(key)) {
            return -1;
        }
        
        Node node = cache.get(key);
        remove(node);
        addToHead(node);
        return node.value;
    }
    
    public void put(int key, int value) {
        if (cache.containsKey(key)) {
            remove(cache.get(key));
        }
        
        Node node = new Node(key, value);
        cache.put(key, node);
        addToHead(node);
        
        if (cache.size() > capacity) {
            Node lru = tail.prev;
            remove(lru);
            cache.remove(lru.key);
        }
    }
    
    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    private void addToHead(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }
}`,
    explanation: 'Doubly linked list with HashMap. Head is MRU, tail is LRU. O(1) for all operations.'
  },
  {
    language: 'cpp',
    code: `class LRUCache {
private:
    struct Node {
        int key, value;
        Node* prev;
        Node* next;
        Node(int k, int v) : key(k), value(v), prev(nullptr), next(nullptr) {}
    };
    
    unordered_map<int, Node*> cache;
    int capacity;
    Node* head;
    Node* tail;
    
    void remove(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }
    
    void addToHead(Node* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }
    
public:
    LRUCache(int capacity) : capacity(capacity) {
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head->next = tail;
        tail->prev = head;
    }
    
    int get(int key) {
        if (cache.find(key) == cache.end()) {
            return -1;
        }
        
        Node* node = cache[key];
        remove(node);
        addToHead(node);
        return node->value;
    }
    
    void put(int key, int value) {
        if (cache.find(key) != cache.end()) {
            remove(cache[key]);
            delete cache[key];
        }
        
        Node* node = new Node(key, value);
        cache[key] = node;
        addToHead(node);
        
        if (cache.size() > capacity) {
            Node* lru = tail->prev;
            remove(lru);
            cache.erase(lru->key);
            delete lru;
        }
    }
}`,
    explanation: 'C++ implementation with custom doubly linked list and unordered_map for O(1) operations.'
  }
];

export const lruCacheNotes: Notes = {
  intuition: `LRU Cache needs O(1) get and put operations. Use HashMap for O(1) lookups and doubly linked list for O(1) reordering. When accessed, move node to head (most recent). When full, remove tail (least recent). HashMap stores key -> node mapping for quick access. Doubly linked list maintains usage order.`,
  approaches: [
    {
      title: 'HashMap + Doubly Linked List',
      description: 'Combine HashMap for O(1) access and DLL for O(1) reordering. Head is MRU, tail is LRU.',
      timeComplexity: 'O(1) for both get and put',
      spaceComplexity: 'O(capacity) for storing key-value pairs',
      steps: [
        'Create doubly linked list with dummy head and tail',
        'HashMap stores key -> node reference',
        'Get: lookup in map, move node to head, return value',
        'Put: if exists, remove old node',
        'Create new node, add to head',
        'If over capacity, remove tail node',
        'Update HashMap accordingly'
      ]
    },
    {
      title: 'OrderedDict (Python) / LinkedHashMap (Java)',
      description: 'Use built-in ordered dictionary that maintains insertion order with O(1) operations.',
      timeComplexity: 'O(1) for both operations',
      spaceComplexity: 'O(capacity)',
      steps: [
        'Initialize OrderedDict with capacity',
        'Get: check if exists, move to end, return value',
        'Put: if exists, update and move to end',
        'Add new key-value pair',
        'If over capacity, pop first item (LRU)'
      ]
    }
  ],
  keyPoints: [
    'Doubly linked list allows O(1) removal and addition',
    'HashMap provides O(1) lookup by key',
    'Head represents most recently used (MRU)',
    'Tail represents least recently used (LRU)',
    'Dummy nodes simplify edge case handling',
    'Both get and put count as "use" and move to head'
  ],
  commonMistakes: [
    'Using single linked list (cannot remove node in O(1))',
    'Not updating HashMap when removing nodes',
    'Forgetting to move node to head on get operation',
    'Not handling capacity=1 edge case',
    'Memory leaks in C++ (not deleting removed nodes)',
    'Using array or list for order (not O(1))',
    'Not using dummy head/tail leading to null checks'
  ],
  relatedProblems: [
    'LFU Cache',
    'Design HashMap',
    'Insert Delete GetRandom O(1)',
    'All O\'one Data Structure'
  ]
};
