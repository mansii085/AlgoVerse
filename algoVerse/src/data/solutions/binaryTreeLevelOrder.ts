import type { Solution, Notes } from '../../types';

export const binaryTreeLevelOrderSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function levelOrder(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        const currentLevel = [];
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            currentLevel.push(node.val);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        result.push(currentLevel);
    }
    
    return result;
}`,
    explanation: 'BFS with level tracking: process all nodes at current level before moving to next.'
  },
  {
    language: 'python',
    code: `def levelOrder(root: Optional[TreeNode]) -> List[List[int]]:
    if not root:
        return []
    
    from collections import deque
    result = []
    queue = deque([root])
    
    while queue:
        level_size = len(queue)
        current_level = []
        
        for _ in range(level_size):
            node = queue.popleft()
            current_level.append(node.val)
            
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        
        result.append(current_level)
    
    return result`,
    explanation: 'Python BFS with deque for efficient queue operations.'
  },
  {
    language: 'java',
    code: `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        int levelSize = queue.size();
        List<Integer> currentLevel = new ArrayList<>();
        
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            currentLevel.add(node.val);
            
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        
        result.add(currentLevel);
    }
    
    return result;
}`,
    explanation: 'Java BFS with Queue and nested lists for level grouping.'
  },
  {
    language: 'cpp',
    code: `vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> result;
    if (!root) return result;
    
    queue<TreeNode*> q;
    q.push(root);
    
    while (!q.empty()) {
        int levelSize = q.size();
        vector<int> currentLevel;
        
        for (int i = 0; i < levelSize; i++) {
            TreeNode* node = q.front();
            q.pop();
            currentLevel.push_back(node->val);
            
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        
        result.push_back(currentLevel);
    }
    
    return result;
}`,
    explanation: 'C++ BFS using STL queue and vectors for result structure.'
  }
];

export const binaryTreeLevelOrderNotes: Notes = {
  intuition: `Level-order traversal is BFS: visit nodes level by level, left to right. Use queue to store nodes. Key insight: before processing next level, capture current queue size (= nodes in current level). Process exactly that many nodes, adding their children for next level. Each iteration produces one level in result.`,
  approaches: [
    {
      title: 'BFS with Level Tracking',
      description: 'Use queue, process one level at a time by tracking level size.',
      timeComplexity: 'O(n) - visit each node once',
      spaceComplexity: 'O(w) - w is max width of tree (queue size)',
      steps: [
        'If root null, return empty list',
        'Create result list and queue with root',
        'While queue not empty',
        'Get current level size = queue.length',
        'Create current level list',
        'For each node in current level',
        'Dequeue, add value to current level',
        'Enqueue non-null children',
        'Add current level to result',
        'Return result'
      ]
    },
    {
      title: 'Recursive DFS with Level Parameter',
      description: 'Pass level as parameter, add node to result[level].',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) - recursion stack',
      steps: [
        'Create result list',
        'Define DFS helper(node, level)',
        'If level == result.length, add new level list',
        'Add node.val to result[level]',
        'Recursively call for children with level+1',
        'Call helper(root, 0)',
        'Return result'
      ]
    }
  ],
  keyPoints: [
    'BFS uses queue for level-order traversal',
    'Capture queue size to know current level size',
    'Process exactly levelSize nodes per iteration',
    'Each iteration = one level in result',
    'Queue holds nodes for next level',
    'Space O(w) where w = max width',
    'Can also use recursive DFS with level tracking'
  ],
  commonMistakes: [
    'Not capturing level size before loop',
    'Using queue.length in loop condition (changes during iteration)',
    'Forgetting to check null before enqueueing children',
    'Not handling empty tree',
    'Processing wrong number of nodes per level',
    'Mixing up BFS and DFS',
    'Not grouping nodes by level'
  ],
  relatedProblems: [
    'Binary Tree Zigzag Level Order',
    'Binary Tree Right Side View',
    'Binary Tree Level Order Traversal II',
    'Average of Levels in Binary Tree'
  ]
};
