import type { Solution, Notes } from '../../types';

export const constructBinaryTreeSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function buildTree(preorder, inorder) {
    const inMap = new Map();
    inorder.forEach((val, i) => inMap.set(val, i));
    
    function build(preStart, preEnd, inStart, inEnd) {
        if (preStart > preEnd) return null;
        
        const rootVal = preorder[preStart];
        const root = new TreeNode(rootVal);
        const inIndex = inMap.get(rootVal);
        const leftSize = inIndex - inStart;
        
        root.left = build(preStart + 1, preStart + leftSize, inStart, inIndex - 1);
        root.right = build(preStart + leftSize + 1, preEnd, inIndex + 1, inEnd);
        
        return root;
    }
    
    return build(0, preorder.length - 1, 0, inorder.length - 1);
}`,
    explanation: 'Use preorder for root, inorder for left/right split. O(n) time with hashmap'
  },
  {
    language: 'python',
    code: `class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        in_map = {val: i for i, val in enumerate(inorder)}
        
        def build(pre_start, pre_end, in_start, in_end):
            if pre_start > pre_end:
                return None
            
            root_val = preorder[pre_start]
            root = TreeNode(root_val)
            in_index = in_map[root_val]
            left_size = in_index - in_start
            
            root.left = build(pre_start + 1, pre_start + left_size, in_start, in_index - 1)
            root.right = build(pre_start + left_size + 1, pre_end, in_index + 1, in_end)
            
            return root
        
        return build(0, len(preorder) - 1, 0, len(inorder) - 1)`,
    explanation: 'Recursive construction with index mapping. O(n) time, O(n) space'
  },
  {
    language: 'java',
    code: `class Solution {
    private Map<Integer, Integer> inMap = new HashMap<>();
    
    public TreeNode buildTree(int[] preorder, int[] inorder) {
        for (int i = 0; i < inorder.length; i++) {
            inMap.put(inorder[i], i);
        }
        return build(preorder, 0, preorder.length - 1, 0, inorder.length - 1);
    }
    
    private TreeNode build(int[] preorder, int preStart, int preEnd, int inStart, int inEnd) {
        if (preStart > preEnd) return null;
        
        int rootVal = preorder[preStart];
        TreeNode root = new TreeNode(rootVal);
        int inIndex = inMap.get(rootVal);
        int leftSize = inIndex - inStart;
        
        root.left = build(preorder, preStart + 1, preStart + leftSize, inStart, inIndex - 1);
        root.right = build(preorder, preStart + leftSize + 1, preEnd, inIndex + 1, inEnd);
        
        return root;
    }
}`,
    explanation: 'HashMap for O(1) lookup in inorder. O(n) time and space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        unordered_map<int, int> inMap;
        for (int i = 0; i < inorder.size(); i++) {
            inMap[inorder[i]] = i;
        }
        return build(preorder, 0, preorder.size() - 1, inMap, 0, inorder.size() - 1);
    }
    
private:
    TreeNode* build(vector<int>& preorder, int preStart, int preEnd, 
                    unordered_map<int, int>& inMap, int inStart, int inEnd) {
        if (preStart > preEnd) return nullptr;
        
        int rootVal = preorder[preStart];
        TreeNode* root = new TreeNode(rootVal);
        int inIndex = inMap[rootVal];
        int leftSize = inIndex - inStart;
        
        root->left = build(preorder, preStart + 1, preStart + leftSize, inMap, inStart, inIndex - 1);
        root->right = build(preorder, preStart + leftSize + 1, preEnd, inMap, inIndex + 1, inEnd);
        
        return root;
    }
};`,
    explanation: 'Efficient tree construction using index ranges. O(n) time and space'
  }
];

export const constructBinaryTreeNotes: Notes = {
  intuition: `Preorder gives root first, inorder allows splitting left/right subtrees. First element of preorder is root, find it in inorder to determine left/right boundaries, then recursively build subtrees.`,
  
  approaches: [
    {
      title: 'Recursive Construction with HashMap',
      description: 'Use preorder for root selection, inorder for subtree partitioning',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        'Build hashmap of inorder values to indices for O(1) lookup',
        'First element of preorder is root',
        'Find root in inorder array',
        'Elements left of root in inorder are left subtree',
        'Elements right of root in inorder are right subtree',
        'Calculate left subtree size from inorder',
        'Recursively build left and right subtrees with correct ranges',
        'Base case: if range invalid, return null'
      ]
    }
  ],
  
  keyPoints: [
    'Preorder: root, left, right - root always first',
    'Inorder: left, root, right - determines left/right split',
    'HashMap makes inorder lookup O(1) instead of O(n)',
    'Track ranges in both arrays using indices',
    'Left subtree size determines preorder split point',
    'All values are unique (guaranteed by problem)',
    'Without hashmap, time complexity would be O(n²)'
  ],
  
  commonMistakes: [
    'Not using hashmap, causing O(n²) solution',
    'Wrong calculation of left subtree size',
    'Off-by-one errors in index ranges',
    'Not handling empty subtrees properly',
    'Confusing preorder and inorder boundaries'
  ],
  
  relatedProblems: [
    'Construct Binary Tree from Inorder and Postorder',
    'Serialize and Deserialize Binary Tree',
    'Binary Tree Level Order Traversal',
    'Verify Preorder Serialization of Binary Tree'
  ]
};
