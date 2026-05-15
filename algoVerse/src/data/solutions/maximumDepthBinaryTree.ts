import type { Solution, Notes } from '../../types';

export const maximumDepthBinaryTreeSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function maxDepth(root) {
    if (!root) return 0;
    
    const leftDepth = maxDepth(root.left);
    const rightDepth = maxDepth(root.right);
    
    return Math.max(leftDepth, rightDepth) + 1;
}

// Iterative BFS approach
function maxDepthIterative(root) {
    if (!root) return 0;
    
    const queue = [root];
    let depth = 0;
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        depth++;
    }
    
    return depth;
}`,
    explanation: 'Recursive: depth = 1 + max(left, right). Iterative: BFS level by level counting.'
  },
  {
    language: 'python',
    code: `def maxDepth(root: Optional[TreeNode]) -> int:
    if not root:
        return 0
    
    left_depth = maxDepth(root.left)
    right_depth = maxDepth(root.right)
    
    return max(left_depth, right_depth) + 1

# Iterative BFS
def maxDepthIterative(root: Optional[TreeNode]) -> int:
    if not root:
        return 0
    
    from collections import deque
    queue = deque([root])
    depth = 0
    
    while queue:
        depth += 1
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    
    return depth`,
    explanation: 'Python recursive DFS and iterative BFS approaches.'
  },
  {
    language: 'java',
    code: `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    
    int leftDepth = maxDepth(root.left);
    int rightDepth = maxDepth(root.right);
    
    return Math.max(leftDepth, rightDepth) + 1;
}

// Iterative BFS
public int maxDepthIterative(TreeNode root) {
    if (root == null) return 0;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    int depth = 0;
    
    while (!queue.isEmpty()) {
        int levelSize = queue.size();
        
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        
        depth++;
    }
    
    return depth;
}`,
    explanation: 'Java recursive and level-order traversal solutions.'
  },
  {
    language: 'cpp',
    code: `int maxDepth(TreeNode* root) {
    if (!root) return 0;
    
    int leftDepth = maxDepth(root->left);
    int rightDepth = maxDepth(root->right);
    
    return max(leftDepth, rightDepth) + 1;
}

// Iterative BFS
int maxDepthIterative(TreeNode* root) {
    if (!root) return 0;
    
    queue<TreeNode*> q;
    q.push(root);
    int depth = 0;
    
    while (!q.empty()) {
        int levelSize = q.size();
        
        for (int i = 0; i < levelSize; i++) {
            TreeNode* node = q.front();
            q.pop();
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        
        depth++;
    }
    
    return depth;
}`,
    explanation: 'C++ DFS recursion and BFS iteration.'
  }
];

export const maximumDepthBinaryTreeNotes: Notes = {
  intuition: `Depth of tree = 1 + max depth of its subtrees. Recursive definition is natural: base case is null returns 0. For each node, compute left and right subtree depths, return 1 + max of them. Alternatively, use BFS level-order traversal, counting levels.`,
  approaches: [
    {
      title: 'Recursive DFS',
      description: 'Post-order: compute subtree depths, return 1 + max.',
      timeComplexity: 'O(n) - visit each node once',
      spaceComplexity: 'O(h) - recursion stack, h = height',
      steps: [
        'Base case: if root is null, return 0',
        'Recursively compute left subtree depth',
        'Recursively compute right subtree depth',
        'Return 1 + max(left, right)'
      ]
    },
    {
      title: 'Iterative BFS',
      description: 'Level-order traversal, count number of levels.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(w) - w is max width',
      steps: [
        'If root null, return 0',
        'Initialize queue with root, depth = 0',
        'While queue not empty',
        'Process all nodes at current level',
        'Increment depth',
        'Return depth'
      ]
    },
    {
      title: 'Iterative DFS',
      description: 'Use stack with (node, depth) pairs.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      steps: [
        'Stack with (root, 1)',
        'Track max depth seen',
        'Pop, update max',
        'Push children with depth+1'
      ]
    }
  ],
  keyPoints: [
    'Depth = longest path from root to leaf',
    'Recursive: 1 + max(left, right)',
    'Base case: null returns 0',
    'BFS counts levels',
    'DFS recursion is simplest',
    'Space O(h) for recursion',
    'Single node has depth 1'
  ],
  commonMistakes: [
    'Confusing depth with height',
    'Not handling null root',
    'Forgetting +1 for current node',
    'Using min instead of max',
    'Not returning 0 for null',
    'Wrong level counting in BFS',
    'Off-by-one errors'
  ],
  relatedProblems: [
    'Minimum Depth of Binary Tree',
    'Balanced Binary Tree',
    'Maximum Width of Binary Tree',
    'Diameter of Binary Tree'
  ]
};
