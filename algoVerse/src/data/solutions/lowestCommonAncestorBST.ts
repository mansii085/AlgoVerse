import type { Solution, Notes } from '../../types';

export const lowestCommonAncestorBSTSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function lowestCommonAncestor(root, p, q) {
    // Ensure p is smaller than q for simplicity
    if (p.val > q.val) {
        [p, q] = [q, p];
    }
    
    let current = root;
    
    while (current) {
        if (current.val > q.val) {
            // Both nodes in left subtree
            current = current.left;
        } else if (current.val < p.val) {
            // Both nodes in right subtree
            current = current.right;
        } else {
            // Split point - current is LCA
            return current;
        }
    }
    
    return null;
}

// Recursive approach
function lowestCommonAncestorRecursive(root, p, q) {
    if (!root) return null;
    
    // If both nodes are smaller, LCA is in left subtree
    if (p.val < root.val && q.val < root.val) {
        return lowestCommonAncestorRecursive(root.left, p, q);
    }
    
    // If both nodes are larger, LCA is in right subtree
    if (p.val > root.val && q.val > root.val) {
        return lowestCommonAncestorRecursive(root.right, p, q);
    }
    
    // Current node is the split point (LCA)
    return root;
}`,
    explanation: 'BST property: if both nodes on same side, go that direction. Otherwise current node is LCA. O(h) time.'
  },
  {
    language: 'python',
    code: `def lowestCommonAncestor(root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
    current = root
    
    while current:
        if current.val > p.val and current.val > q.val:
            # Both in left subtree
            current = current.left
        elif current.val < p.val and current.val < q.val:
            # Both in right subtree
            current = current.right
        else:
            # Split point - found LCA
            return current
    
    return None

# Recursive
def lowestCommonAncestorRecursive(root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
    if not root:
        return None
    
    if p.val < root.val and q.val < root.val:
        return lowestCommonAncestorRecursive(root.left, p, q)
    
    if p.val > root.val and q.val > root.val:
        return lowestCommonAncestorRecursive(root.right, p, q)
    
    return root`,
    explanation: 'Python iterative and recursive BST LCA search.'
  },
  {
    language: 'java',
    code: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    TreeNode current = root;
    
    while (current != null) {
        if (current.val > p.val && current.val > q.val) {
            current = current.left;
        } else if (current.val < p.val && current.val < q.val) {
            current = current.right;
        } else {
            return current;
        }
    }
    
    return null;
}

// Recursive
public TreeNode lowestCommonAncestorRecursive(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null) return null;
    
    if (p.val < root.val && q.val < root.val) {
        return lowestCommonAncestorRecursive(root.left, p, q);
    }
    
    if (p.val > root.val && q.val > root.val) {
        return lowestCommonAncestorRecursive(root.right, p, q);
    }
    
    return root;
}`,
    explanation: 'Java BST property exploitation for efficient LCA.'
  },
  {
    language: 'cpp',
    code: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    TreeNode* current = root;
    
    while (current) {
        if (current->val > p->val && current->val > q->val) {
            current = current->left;
        } else if (current->val < p->val && current->val < q->val) {
            current = current->right;
        } else {
            return current;
        }
    }
    
    return nullptr;
}

// Recursive
TreeNode* lowestCommonAncestorRecursive(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root) return nullptr;
    
    if (p->val < root->val && q->val < root->val) {
        return lowestCommonAncestorRecursive(root->left, p, q);
    }
    
    if (p->val > root->val && q->val > root->val) {
        return lowestCommonAncestorRecursive(root->right, p, q);
    }
    
    return root;
}`,
    explanation: 'C++ efficient LCA using BST ordering property.'
  }
];

export const lowestCommonAncestorBSTNotes: Notes = {
  intuition: `In BST, all left descendants < node < all right descendants. LCA is the split point where p and q diverge. If both nodes are smaller than current, go left. If both larger, go right. If one on each side (or one equals current), current is LCA. This is O(h) where h is height, much better than general tree LCA.`,
  approaches: [
    {
      title: 'Iterative (Optimal)',
      description: 'Follow BST property to find split point without recursion.',
      timeComplexity: 'O(h) where h is height, O(log n) for balanced, O(n) worst case',
      spaceComplexity: 'O(1) - constant space',
      steps: [
        'Start at root',
        'While current node exists',
        'If both p and q smaller than current: go left',
        'If both p and q larger than current: go right',
        'Otherwise: current is LCA (split point)',
        'Return current node'
      ]
    },
    {
      title: 'Recursive',
      description: 'Recursively traverse based on BST property.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(h) - recursion stack',
      steps: [
        'Base case: if root null, return null',
        'If both nodes < root: recurse left',
        'If both nodes > root: recurse right',
        'Otherwise: root is LCA',
        'Return root'
      ]
    }
  ],
  keyPoints: [
    'BST property enables O(h) solution',
    'LCA is split point where paths diverge',
    'If both nodes on same side, move that direction',
    'If nodes on different sides, current is LCA',
    'One node can be ancestor of the other',
    'Iterative uses O(1) space',
    'Works for any BST structure'
  ],
  commonMistakes: [
    'Not leveraging BST property (treating as general tree)',
    'Wrong comparison (using >= instead of >)',
    'Not handling case where one node is ancestor of other',
    'Using general tree LCA algorithm (O(n) instead of O(h))',
    'Forgetting null checks',
    'Wrong base case in recursion',
    'Not considering both p and q together'
  ],
  relatedProblems: [
    'Lowest Common Ancestor of a Binary Tree',
    'Closest Binary Search Tree Value',
    'Validate Binary Search Tree',
    'Kth Smallest Element in a BST'
  ]
};
