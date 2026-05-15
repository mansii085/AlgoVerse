import type { Solution, Notes } from '../../types';

export const diameterOfBinaryTreeSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function diameterOfBinaryTree(root) {
    let diameter = 0;
    
    function height(node) {
        if (!node) return 0;
        
        const leftHeight = height(node.left);
        const rightHeight = height(node.right);
        
        // Update diameter: path through current node
        diameter = Math.max(diameter, leftHeight + rightHeight);
        
        // Return height of current node
        return 1 + Math.max(leftHeight, rightHeight);
    }
    
    height(root);
    return diameter;
}`,
    explanation: 'Post-order DFS, track max path length through any node. O(n) time, O(h) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        self.diameter = 0
        
        def height(node):
            if not node:
                return 0
            
            left_height = height(node.left)
            right_height = height(node.right)
            
            # Update diameter
            self.diameter = max(self.diameter, left_height + right_height)
            
            # Return height
            return 1 + max(left_height, right_height)
        
        height(root)
        return self.diameter`,
    explanation: 'Recursive height calculation with diameter tracking. O(n) time, O(h) space'
  },
  {
    language: 'java',
    code: `class Solution {
    private int diameter = 0;
    
    public int diameterOfBinaryTree(TreeNode root) {
        height(root);
        return diameter;
    }
    
    private int height(TreeNode node) {
        if (node == null) return 0;
        
        int leftHeight = height(node.left);
        int rightHeight = height(node.right);
        
        // Update diameter
        diameter = Math.max(diameter, leftHeight + rightHeight);
        
        // Return height
        return 1 + Math.max(leftHeight, rightHeight);
    }
}`,
    explanation: 'Class variable tracks diameter during height computation. O(n) time, O(h) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
private:
    int diameter = 0;
    
    int height(TreeNode* node) {
        if (!node) return 0;
        
        int leftHeight = height(node->left);
        int rightHeight = height(node->right);
        
        // Update diameter
        diameter = max(diameter, leftHeight + rightHeight);
        
        // Return height
        return 1 + max(leftHeight, rightHeight);
    }
    
public:
    int diameterOfBinaryTree(TreeNode* root) {
        height(root);
        return diameter;
    }
};`,
    explanation: 'Member variable for diameter, recursive height computation. O(n) time, O(h) space'
  }
];

export const diameterOfBinaryTreeNotes: Notes = {
  intuition: `Diameter is longest path between any two nodes. Path length = number of edges. For each node, max path through it = left height + right height. Compute this for all nodes using post-order traversal.`,
  
  approaches: [
    {
      title: 'Post-Order DFS with Height',
      description: 'Calculate height while tracking maximum diameter',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) for recursion stack',
      steps: [
        'Recursively calculate height of each subtree',
        'At each node:',
        '  Get left subtree height',
        '  Get right subtree height',
        '  Current diameter = left height + right height',
        '  Update global maximum diameter',
        '  Return height = 1 + max(left, right)',
        'Single pass through tree',
        'Post-order ensures children processed first'
      ]
    },
    {
      title: 'Separate Height and Diameter Functions',
      description: 'Two separate recursive functions (inefficient)',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(h)',
      steps: [
        'Separate height() function',
        'Diameter(): check current node and recurse',
        'For each node, compute left + right heights',
        'Inefficient: recomputes heights multiple times',
        'Should be avoided, included for comparison'
      ]
    }
  ],
  
  keyPoints: [
    'Diameter = edges, not nodes',
    'Diameter path may not pass through root',
    'Height = max edges from node to leaf',
    'Path through node = left height + right height',
    'Post-order: process children before parent',
    'Global variable tracks maximum diameter',
    'Single O(n) pass sufficient',
    'Diameter ≤ n-1 for n nodes'
  ],
  
  commonMistakes: [
    'Counting nodes instead of edges',
    'Only checking diameter at root',
    'Computing height separately (O(n²) instead of O(n))',
    'Confusing diameter with height',
    'Not updating diameter at every node',
    'Off-by-one errors in edge counting',
    'Thinking diameter always through root'
  ],
  
  relatedProblems: [
    'Diameter of N-Ary Tree',
    'Binary Tree Maximum Path Sum',
    'Longest Univalue Path',
    'Maximum Depth of Binary Tree',
    'Height Balanced Binary Tree'
  ]
};
