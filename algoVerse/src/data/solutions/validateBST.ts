import type { Solution, Notes } from '../../types';

export const validateBSTSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function isValidBST(root) {
    function validate(node, min, max) {
        if (!node) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
    return validate(root, -Infinity, Infinity);
}`,
    explanation: 'Recursive validation with min/max bounds. O(n) time, O(h) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def validate(node, min_val, max_val):
            if not node:
                return True
            if node.val <= min_val or node.val >= max_val:
                return False
            return (validate(node.left, min_val, node.val) and 
                    validate(node.right, node.val, max_val))
        
        return validate(root, float('-inf'), float('inf'))`,
    explanation: 'Recursive validation with range checking. O(n) time, O(h) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    
    private boolean validate(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && 
               validate(node.right, node.val, max);
    }
}`,
    explanation: 'Use Long to handle Integer edge cases. O(n) time, O(h) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    bool isValidBST(TreeNode* root) {
        return validate(root, LONG_MIN, LONG_MAX);
    }
    
private:
    bool validate(TreeNode* node, long min, long max) {
        if (!node) return true;
        if (node->val <= min || node->val >= max) return false;
        return validate(node->left, min, node->val) && 
               validate(node->right, node->val, max);
    }
};`,
    explanation: 'Range validation approach. O(n) time, O(h) space for recursion'
  }
];

export const validateBSTNotes: Notes = {
  intuition: `A valid BST requires that all nodes in left subtree < root < all nodes in right subtree. We pass down valid ranges and check each node against its allowed range.`,
  
  approaches: [
    {
      title: 'Recursive Range Validation',
      description: 'Pass min/max bounds down the tree, updating range for each subtree',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      steps: [
        'Start with root having range (-∞, +∞)',
        'For each node, check if value is within (min, max)',
        'Left child gets range (min, node.val)',
        'Right child gets range (node.val, max)',
        'Recursively validate both subtrees',
        'Return true only if both subtrees valid'
      ]
    },
    {
      title: 'Inorder Traversal',
      description: 'BST inorder traversal produces sorted sequence, verify it\'s strictly increasing',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      steps: [
        'Perform inorder traversal (left, root, right)',
        'Track previous node value',
        'Check current value > previous value',
        'If any violation, return false',
        'Can use iterative or recursive approach'
      ]
    }
  ],
  
  keyPoints: [
    'BST property must hold for ALL ancestors, not just parent',
    'Use Long/LONG_MIN to handle Integer.MIN_VALUE edge case',
    'Range is exclusive: left < root < right (not <=)',
    'Inorder traversal of BST produces sorted sequence',
    'Space O(h) for recursion stack, O(log n) balanced, O(n) skewed'
  ],
  
  commonMistakes: [
    'Only comparing with immediate parent instead of valid range',
    'Using Integer.MIN/MAX causing issues with boundary values',
    'Allowing equal values (BST requires strict inequality)',
    'Not handling null nodes properly',
    'Forgetting that empty tree is valid BST'
  ],
  
  relatedProblems: [
    'Recover Binary Search Tree',
    'Kth Smallest Element in a BST',
    'Convert Sorted Array to Binary Search Tree',
    'Binary Tree Inorder Traversal',
    'Lowest Common Ancestor of a BST'
  ]
};