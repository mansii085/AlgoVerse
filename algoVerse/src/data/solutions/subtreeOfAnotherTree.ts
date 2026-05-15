import type { Solution, Notes } from '../../types';

export const subtreeOfAnotherTreeSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function isSubtree(root, subRoot) {
    if (!root) return false;
    if (isSameTree(root, subRoot)) return true;
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}

function isSameTree(p, q) {
    if (!p && !q) return true;
    if (!p || !q) return false;
    return p.val === q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
    explanation: 'Check each node if trees match. O(m*n) time, O(h) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:
        if not root:
            return False
        if self.isSameTree(root, subRoot):
            return True
        return self.isSubtree(root.left, subRoot) or self.isSubtree(root.right, subRoot)
    
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if not p and not q:
            return True
        if not p or not q:
            return False
        return (p.val == q.val and 
                self.isSameTree(p.left, q.left) and 
                self.isSameTree(p.right, q.right))`,
    explanation: 'Recursive comparison at each node. O(m*n) time, O(h) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        if (root == null) return false;
        if (isSameTree(root, subRoot)) return true;
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
    }
    
    private boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null) return false;
        return p.val == q.val && 
               isSameTree(p.left, q.left) && 
               isSameTree(p.right, q.right);
    }
}`,
    explanation: 'Check subtree match at each node. O(m*n) time, O(h) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (!root) return false;
        if (isSameTree(root, subRoot)) return true;
        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot);
    }
    
private:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (!p && !q) return true;
        if (!p || !q) return false;
        return p->val == q->val && 
               isSameTree(p->left, q->left) && 
               isSameTree(p->right, q->right);
    }
};`,
    explanation: 'Recursive tree comparison. O(m*n) time, O(h) space'
  }
];

export const subtreeOfAnotherTreeNotes: Notes = {
  intuition: `A subtree must have identical structure and values. Check if subRoot matches at current node; if not, recursively check left and right subtrees of main tree.`,
  
  approaches: [
    {
      title: 'Recursive Comparison',
      description: 'For each node in main tree, check if subtree starting there matches subRoot',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(h)',
      steps: [
        'Traverse each node in main tree',
        'At each node, check if tree rooted there equals subRoot',
        'Use helper function to compare two trees for equality',
        'If match found, return true',
        'Otherwise, recurse on left and right children',
        'Base case: if root null, return false'
      ]
    },
    {
      title: 'Tree Serialization',
      description: 'Serialize both trees and check if subRoot string is substring of root string',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(m + n)',
      steps: [
        'Serialize both trees using preorder/inorder traversal',
        'Use special markers for null nodes',
        'Use delimiters to avoid false matches (e.g., 12 vs 1,2)',
        'Check if subRoot serialization is substring of root serialization',
        'Faster but uses more space',
        'Need to handle structure carefully'
      ]
    }
  ],
  
  keyPoints: [
    'Subtree must match exactly - structure and values',
    'A node alone is considered a subtree',
    'Null tree is not a subtree of anything',
    'Time complexity: m nodes in main tree, n in subtree',
    'For each of m nodes, might check n nodes',
    'Space O(h) for recursion stack where h is height'
  ],
  
  commonMistakes: [
    'Not checking exact structure match (allowing partial match)',
    'Forgetting null node cases',
    'Only checking if values match, not structure',
    'In serialization, not using proper delimiters',
    'Confusing with "contains same values" vs "identical subtree"'
  ],
  
  relatedProblems: [
    'Same Tree',
    'Symmetric Tree',
    'Invert Binary Tree',
    'Merge Two Binary Trees',
    'Count Complete Tree Nodes'
  ]
};