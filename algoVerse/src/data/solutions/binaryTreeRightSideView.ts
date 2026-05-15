import type { Solution, Notes } from '../../types';

export const binaryTreeRightSideViewSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function rightSideView(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            
            // Last node in level
            if (i === levelSize - 1) {
                result.push(node.val);
            }
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
    
    return result;
}`,
    explanation: 'Level order traversal, collect rightmost node at each level. O(n) time, O(w) space where w is max width'
  },
  {
    language: 'python',
    code: `class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        if not root:
            return []
        
        result = []
        
        def dfs(node, depth):
            if not node:
                return
            
            # First time seeing this depth, add to result
            if depth == len(result):
                result.append(node.val)
            
            # Visit right first to get rightmost at this depth
            dfs(node.right, depth + 1)
            dfs(node.left, depth + 1)
        
        dfs(root, 0)
        return result`,
    explanation: 'DFS with depth tracking, visit right subtree first. O(n) time, O(h) space for recursion'
  },
  {
    language: 'java',
    code: `class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> result = new ArrayList<>();
        if (root == null) return result;
        
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        
        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.poll();
                
                // Last node in current level
                if (i == levelSize - 1) {
                    result.add(node.val);
                }
                
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
        }
        
        return result;
    }
}`,
    explanation: 'BFS level order, capture last node per level. O(n) time, O(w) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> result;
        if (!root) return result;
        
        queue<TreeNode*> q;
        q.push(root);
        
        while (!q.empty()) {
            int levelSize = q.size();
            
            for (int i = 0; i < levelSize; i++) {
                TreeNode* node = q.front();
                q.pop();
                
                // Last node in level
                if (i == levelSize - 1) {
                    result.push_back(node->val);
                }
                
                if (node->left) q.push(node->left);
                if (node->right) q.push(node->right);
            }
        }
        
        return result;
    }
};`,
    explanation: 'Queue-based BFS, store rightmost value per level. O(n) time, O(w) space'
  }
];

export const binaryTreeRightSideViewNotes: Notes = {
  intuition: `Right side view contains rightmost node at each level when looking from right. Use level order traversal (BFS) and capture last node in each level, or DFS visiting right subtree first.`,
  
  approaches: [
    {
      title: 'Level Order Traversal (BFS)',
      description: 'Process tree level by level, capture rightmost node',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(w) where w is max width',
      steps: [
        'Use queue for level order traversal',
        'For each level:',
        '  Process all nodes at current level',
        '  Track last node in level',
        '  Add last node value to result',
        'Add children to queue for next level',
        'Straightforward BFS approach'
      ]
    },
    {
      title: 'DFS with Depth Tracking',
      description: 'Visit right subtree first, track first node at each depth',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) recursion stack',
      steps: [
        'Track current depth in recursion',
        'Visit right child before left',
        'If depth == result.length (first time at depth):',
        '  Add node value to result',
        'This ensures rightmost node captured first',
        'Continue DFS on both subtrees',
        'More space-efficient for tall trees'
      ]
    }
  ],
  
  keyPoints: [
    'Right side view = rightmost node at each level',
    'BFS naturally processes by level',
    'DFS needs depth tracking + right-first traversal',
    'Result size equals tree height',
    'BFS uses O(w) space, DFS uses O(h) space',
    'Left nodes can appear if no right node at depth',
    'Empty tree returns empty list'
  ],
  
  commonMistakes: [
    'Only considering right children (left can be visible)',
    'Not handling null root case',
    'DFS without depth tracking misses nodes',
    'Visiting left before right in DFS approach',
    'Confusing with right boundary of tree',
    'Assuming rightmost = only right children'
  ],
  
  relatedProblems: [
    'Binary Tree Left Side View',
    'Binary Tree Level Order Traversal',
    'Binary Tree Zigzag Level Order',
    'Average of Levels in Binary Tree',
    'Boundary of Binary Tree'
  ]
};
