import type { Solution, Notes } from '../../types';

export const serializeDeserializeBTSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `class Codec {
    serialize(root) {
        if (!root) return 'null';
        return root.val + ',' + this.serialize(root.left) + ',' + this.serialize(root.right);
    }
    
    deserialize(data) {
        const values = data.split(',');
        let index = 0;
        
        const build = () => {
            if (values[index] === 'null') {
                index++;
                return null;
            }
            const node = new TreeNode(parseInt(values[index++]));
            node.left = build();
            node.right = build();
            return node;
        };
        
        return build();
    }
}`,
    explanation: 'Preorder traversal for serialize/deserialize. O(n) time and space'
  },
  {
    language: 'python',
    code: `class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        if not root:
            return 'null'
        return f"{root.val},{self.serialize(root.left)},{self.serialize(root.right)}"
    
    def deserialize(self, data: str) -> Optional[TreeNode]:
        def build(values):
            val = next(values)
            if val == 'null':
                return None
            node = TreeNode(int(val))
            node.left = build(values)
            node.right = build(values)
            return node
        
        return build(iter(data.split(',')))`,
    explanation: 'Preorder serialization with iterator for deserialization. O(n) time, O(n) space'
  },
  {
    language: 'java',
    code: `public class Codec {
    public String serialize(TreeNode root) {
        if (root == null) return "null";
        return root.val + "," + serialize(root.left) + "," + serialize(root.right);
    }

    public TreeNode deserialize(String data) {
        Queue<String> queue = new LinkedList<>(Arrays.asList(data.split(",")));
        return build(queue);
    }
    
    private TreeNode build(Queue<String> queue) {
        String val = queue.poll();
        if (val.equals("null")) return null;
        
        TreeNode node = new TreeNode(Integer.parseInt(val));
        node.left = build(queue);
        node.right = build(queue);
        return node;
    }
}`,
    explanation: 'Queue-based deserialization. O(n) time and space'
  },
  {
    language: 'cpp',
    code: `class Codec {
public:
    string serialize(TreeNode* root) {
        if (!root) return "null";
        return to_string(root->val) + "," + serialize(root->left) + "," + serialize(root->right);
    }

    TreeNode* deserialize(string data) {
        queue<string> nodes;
        string val;
        stringstream ss(data);
        while (getline(ss, val, ',')) {
            nodes.push(val);
        }
        return build(nodes);
    }
    
private:
    TreeNode* build(queue<string>& nodes) {
        string val = nodes.front();
        nodes.pop();
        
        if (val == "null") return nullptr;
        
        TreeNode* node = new TreeNode(stoi(val));
        node->left = build(nodes);
        node->right = build(nodes);
        return node;
    }
};`,
    explanation: 'Preorder traversal serialization. O(n) time, O(n) space'
  }
];

export const serializeDeserializeBTNotes: Notes = {
  intuition: `Convert tree to string format that can be reconstructed. Preorder traversal (root, left, right) naturally preserves structure. Include null markers to know when subtrees are empty.`,
  
  approaches: [
    {
      title: 'Preorder Traversal',
      description: 'Serialize using preorder, deserialize by building tree in same order',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        'Serialize: preorder traversal, convert nulls to "null"',
        'Join values with delimiter (comma)',
        'Deserialize: split string into values',
        'Use queue/iterator to process values in order',
        'Build tree recursively in preorder',
        'When see "null", return null',
        'Otherwise create node and recursively build left, right'
      ]
    },
    {
      title: 'Level Order (BFS)',
      description: 'Use level-order traversal for serialization',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        'Serialize: BFS level-order, include all nulls',
        'Deserialize: build tree level by level',
        'Use queue to track parent nodes',
        'More intuitive but includes more null values',
        'Same time/space complexity'
      ]
    }
  ],
  
  keyPoints: [
    'Preorder traversal most efficient for serialization',
    'Must include null markers to preserve structure',
    'Delimiter prevents ambiguity (e.g., 12,3 vs 1,23)',
    'Deserialize consumes values in same order as serialize',
    'Can use any traversal if consistent',
    'String operations can be optimized with StringBuilder',
    'Both operations are O(n) time and space'
  ],
  
  commonMistakes: [
    'Not including null markers, losing structure info',
    'Not using delimiter, causing value ambiguity',
    'Mismatch between serialize and deserialize traversal',
    'Not handling negative numbers properly',
    'String concatenation inefficiency (use StringBuilder)',
    'Not advancing index/iterator during deserialize'
  ],
  
  relatedProblems: [
    'Serialize and Deserialize BST',
    'Encode and Decode Strings',
    'Construct Binary Tree from Preorder and Inorder',
    'Flatten Binary Tree to Linked List',
    'Verify Preorder Serialization'
  ]
};
