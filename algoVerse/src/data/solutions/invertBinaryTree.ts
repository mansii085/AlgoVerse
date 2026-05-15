import type { Solution, Notes } from '../../types';

export const invertBinaryTreeSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function invertTree(root) {
    if (!root) return null;
    
    // Swap left and right children
    const temp = root.left;
    root.left = root.right;
    root.right = temp;
    
    // Recursively invert subtrees
    invertTree(root.left);
    invertTree(root.right);
    
    return root;
}

// Iterative BFS approach
function invertTreeIterative(root) {
    if (!root) return null;
    
    const queue = [root];
    
    while (queue.length > 0) {
        const node = queue.shift();
        
        // Swap children
        const temp = node.left;
        node.left = node.right;
        node.right = temp;
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
    
    return root;
}`,
    explanation: 'Recursive: swap children, then recursively invert subtrees. Iterative: BFS level-order swapping.'
  },
  {
    language: 'python',
    code: `def invertTree(root: Optional[TreeNode]) -> Optional[TreeNode]:
    if not root:
        return None
    
    # Swap children (Pythonic way)
    root.left, root.right = root.right, root.left
    
    # Recursively invert
    invertTree(root.left)
    invertTree(root.right)
    
    return root

# Iterative approach
def invertTreeIterative(root: Optional[TreeNode]) -> Optional[TreeNode]:
    if not root:
        return None
    
    from collections import deque
    queue = deque([root])
    
    while queue:
        node = queue.popleft()
        node.left, node.right = node.right, node.left
        
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    
    return root`,
    explanation: 'Python with elegant tuple swapping for children.'
  },
  {
    language: 'java',
    code: `public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    
    // Swap children
    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;
    
    // Recursively invert
    invertTree(root.left);
    invertTree(root.right);
    
    return root;
}

// Iterative BFS
public TreeNode invertTreeIterative(TreeNode root) {
    if (root == null) return null;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        TreeNode node = queue.poll();
        
        TreeNode temp = node.left;
        node.left = node.right;
        node.right = temp;
        
        if (node.left != null) queue.offer(node.left);
        if (node.right != null) queue.offer(node.right);
    }
    
    return root;
}`,
    explanation: 'Java recursive and iterative approaches with Queue.'
  },
  {
    language: 'cpp',
    code: `TreeNode* invertTree(TreeNode* root) {
    if (!root) return nullptr;
    
    // Swap children
    swap(root->left, root->right);
    
    // Recursively invert
    invertTree(root->left);
    invertTree(root->right);
    
    return root;
}

// Iterative approach
TreeNode* invertTreeIterative(TreeNode* root) {
    if (!root) return nullptr;
    
    queue<TreeNode*> q;
    q.push(root);
    
    while (!q.empty()) {
        TreeNode* node = q.front();
        q.pop();
        
        swap(node->left, node->right);
        
        if (node->left) q.push(node->left);
        if (node->right) q.push(node->right);
    }
    
    return root;
}`,
    explanation: 'C++ using std::swap and STL queue for clean implementation.'
  }
];

export const invertBinaryTreeNotes: Notes = {
  intuition: `Invert means swap all left and right children at every level. Can be done recursively (swap at current node, then recursively invert subtrees) or iteratively using BFS/DFS (traverse tree, swap children at each node). Both approaches are O(n) time and space.`,
  approaches: [
    {
      title: 'Recursive DFS',
      description: 'Swap children at current node, recursively invert left and right subtrees.',
      timeComplexity: 'O(n) - visit each node once',
      spaceComplexity: 'O(h) - recursion stack, h = height',
      steps: [
        'Base case: if root is null, return null',
        'Swap root.left and root.right',
        'Recursively call invertTree(root.left)',
        'Recursively call invertTree(root.right)',
        'Return root'
      ]
    },
    {
      title: 'Iterative BFS',
      description: 'Use queue for level-order traversal, swap children at each node.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(w) - w is max width of tree',
      steps: [
        'If root is null, return null',
        'Create queue and enqueue root',
        'While queue not empty',
        'Dequeue node',
        'Swap node.left and node.right',
        'Enqueue non-null children',
        'Return root'
      ]
    },
    {
      title: 'Iterative DFS (Stack)',
      description: 'Use stack instead of queue for pre-order traversal.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      steps: [
        'Use stack instead of queue',
        'Same swapping logic',
        'Push children to stack',
        'Process in DFS order'
      ]
    }
  ],
  keyPoints: [
    'Swap left and right at every node',
    'Recursive solution is elegant and concise',
    'Iterative uses BFS or DFS',
    'Both approaches O(n) time',
    'Recursive space: O(h) for call stack',
    'Iterative space: O(w) for queue (BFS)',
    'Can swap before or after recursion'
  ],
  commonMistakes: [
    'Not handling null root',
    'Swapping references incorrectly',
    'Forgetting to return root',
    'Not recursing on both subtrees',
    'In iterative, forgetting to check null before enqueue',
    'Mixing up BFS vs DFS traversal',
    'Not preserving tree structure (creating new nodes)'
  ],
  relatedProblems: [
    'Symmetric Tree',
    'Mirror Reflection',
    'Binary Tree Level Order Traversal',
    'Maximum Depth of Binary Tree'
  ]
};
