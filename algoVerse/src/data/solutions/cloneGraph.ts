import type { Solution, Notes } from '../../types';

export const cloneGraphSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function cloneGraph(node) {
    if (!node) return null;
    
    const visited = new Map();
    
    function dfs(node) {
        if (visited.has(node.val)) {
            return visited.get(node.val);
        }
        
        // Create clone
        const clone = new Node(node.val);
        visited.set(node.val, clone);
        
        // Clone neighbors
        for (const neighbor of node.neighbors) {
            clone.neighbors.push(dfs(neighbor));
        }
        
        return clone;
    }
    
    return dfs(node);
}`,
    explanation: 'DFS approach with HashMap to track visited nodes. Creates clone while traversing, recursively clones all neighbors.'
  },
  {
    language: 'python',
    code: `def cloneGraph(node: 'Node') -> 'Node':
    if not node:
        return None
    
    visited = {}
    
    def dfs(node):
        if node in visited:
            return visited[node]
        
        # Create clone
        clone = Node(node.val)
        visited[node] = clone
        
        # Clone neighbors
        for neighbor in node.neighbors:
            clone.neighbors.append(dfs(neighbor))
        
        return clone
    
    return dfs(node)`,
    explanation: 'Python DFS solution using dictionary for visited tracking. Clean recursive implementation.'
  },
  {
    language: 'java',
    code: `public Node cloneGraph(Node node) {
    if (node == null) return null;
    
    Map<Node, Node> visited = new HashMap<>();
    
    return dfs(node, visited);
}

private Node dfs(Node node, Map<Node, Node> visited) {
    if (visited.containsKey(node)) {
        return visited.get(node);
    }
    
    // Create clone
    Node clone = new Node(node.val);
    visited.put(node, clone);
    
    // Clone neighbors
    for (Node neighbor : node.neighbors) {
        clone.neighbors.add(dfs(neighbor, visited));
    }
    
    return clone;
}`,
    explanation: 'Java implementation with separate DFS helper. HashMap prevents infinite loops in cycles.'
  },
  {
    language: 'cpp',
    code: `Node* cloneGraph(Node* node) {
    if (!node) return nullptr;
    
    unordered_map<Node*, Node*> visited;
    
    return dfs(node, visited);
}

Node* dfs(Node* node, unordered_map<Node*, Node*>& visited) {
    if (visited.find(node) != visited.end()) {
        return visited[node];
    }
    
    // Create clone
    Node* clone = new Node(node->val);
    visited[node] = clone;
    
    // Clone neighbors
    for (Node* neighbor : node->neighbors) {
        clone->neighbors.push_back(dfs(neighbor, visited));
    }
    
    return clone;
}`,
    explanation: 'C++ solution with pointer-based graph. Handles cycles correctly with visited map.'
  }
];

export const cloneGraphNotes: Notes = {
  intuition: `Graph cloning requires creating a deep copy where each node and edge is duplicated. The challenge is handling cycles - we need to track visited nodes to avoid infinite recursion. Use DFS/BFS to traverse, create new nodes, and map old nodes to their clones. When we encounter a visited node, return its clone instead of creating new one.`,
  approaches: [
    {
      title: 'DFS with HashMap',
      description: 'Use DFS to traverse graph. HashMap maps original nodes to clones, handling cycles.',
      timeComplexity: 'O(N + E) where N is nodes, E is edges',
      spaceComplexity: 'O(N) for visited map and recursion stack',
      steps: [
        'Check if node is null, return null',
        'Create HashMap to track visited nodes',
        'DFS: if node visited, return its clone',
        'Create new node with same value',
        'Store mapping in HashMap',
        'Recursively clone all neighbors',
        'Add cloned neighbors to new node',
        'Return cloned node'
      ]
    },
    {
      title: 'BFS with Queue',
      description: 'Iterative approach using queue. Clone nodes level by level.',
      timeComplexity: 'O(N + E)',
      spaceComplexity: 'O(N) for queue and visited map',
      steps: [
        'Create HashMap and queue',
        'Clone starting node, add to queue',
        'While queue not empty, process node',
        'For each neighbor, create clone if not visited',
        'Connect clones as per original edges',
        'Add new clones to queue',
        'Return clone of starting node'
      ]
    }
  ],
  keyPoints: [
    'Must handle cycles - graph may have circular references',
    'HashMap prevents creating duplicate clones',
    'Both DFS and BFS work, DFS more concise',
    'Clone node first, then clone neighbors',
    'Visited map serves dual purpose: cycle detection and lookup'
  ],
  commonMistakes: [
    'Not handling null input',
    'Creating multiple clones of same node (missing visited check)',
    'Cloning neighbors before storing current node in map',
    'Forgetting to handle undirected graph (bidirectional edges)',
    'Not returning clone from visited map',
    'Trying to clone by modifying original graph'
  ],
  relatedProblems: [
    'Copy List with Random Pointer',
    'Clone Binary Tree',
    'Number of Islands',
    'Course Schedule'
  ]
};
