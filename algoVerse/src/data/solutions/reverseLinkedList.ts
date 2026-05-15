import type { Problem } from '../../types';

export const reverseLinkedListSolutions: Problem = {
  id: 'reverse-linked-list',
  title: 'Reverse Linked List',
  description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
  difficulty: 'Easy',
  category: 'Linked Lists',
  tags: ['Linked List', 'Recursion'],
  companies: ['Microsoft', 'Amazon', 'Apple', 'Facebook', 'Adobe'],
  frequency: 'Very High',
  examples: [
    {
      input: 'head = [1,2,3,4,5]',
      output: '[5,4,3,2,1]'
    },
    {
      input: 'head = [1,2]',
      output: '[2,1]'
    },
    {
      input: 'head = []',
      output: '[]'
    }
  ],
  constraints: [
    'The number of nodes in the list is the range [0, 5000].',
    '-5000 <= Node.val <= 5000'
  ],
  acceptance: '72.8%',
  notes: {
    intuition: 'To reverse a linked list, we need to change the direction of all next pointers. We can do this iteratively by keeping track of previous, current, and next nodes, or recursively by reversing from the end.',
    approaches: [
      {
        title: 'Iterative (Optimal)',
        description: 'Use three pointers to reverse the links while traversing the list.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        steps: [
          'Initialize prev = null, current = head',
          'While current is not null:',
          '  Save next node: next = current.next',
          '  Reverse the link: current.next = prev',
          '  Move pointers: prev = current, current = next',
          'Return prev (new head)'
        ]
      },
      {
        title: 'Recursive',
        description: 'Recursively reverse the rest of the list and adjust pointers.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) due to call stack',
        steps: [
          'Base case: if head is null or head.next is null, return head',
          'Recursively reverse the rest: newHead = reverse(head.next)',
          'Adjust pointers: head.next.next = head',
          'Set head.next = null',
          'Return newHead'
        ]
      }
    ],
    keyPoints: [
      'Need to save the next node before reversing the link',
      'Previous pointer tracks the reversed portion',
      'Iterative approach is more space-efficient',
      'Draw diagrams to visualize pointer movements',
      'Handle edge cases: empty list and single node'
    ],
    commonMistakes: [
      'Losing reference to the next node',
      'Not handling null/empty list',
      'Forgetting to update prev and current pointers',
      'Infinite loop from incorrect pointer updates'
    ],
    relatedProblems: [
      'reverse-linked-list-ii',
      'palindrome-linked-list',
      'reverse-nodes-in-k-group'
    ]
  },
  solutions: [
    {
      language: 'javascript',
      code: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
function reverseList(head) {
    let prev = null;
    let current = head;
    
    while (current !== null) {
        // Save next node
        const next = current.next;
        
        // Reverse the link
        current.next = prev;
        
        // Move pointers forward
        prev = current;
        current = next;
    }
    
    return prev; // prev is the new head
}

// Recursive Solution
function reverseListRecursive(head) {
    // Base case
    if (head === null || head.next === null) {
        return head;
    }
    
    // Reverse the rest
    const newHead = reverseListRecursive(head.next);
    
    // Adjust pointers
    head.next.next = head;
    head.next = null;
    
    return newHead;
}`,
      explanation: 'Iterative solution is preferred for O(1) space. We maintain three pointers and reverse links one by one.'
    },
    {
      language: 'python',
      code: `# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        """
        Iterative approach to reverse linked list.
        Time: O(n), Space: O(1)
        """
        prev = None
        current = head
        
        while current:
            # Save next node
            next_node = current.next
            
            # Reverse the link
            current.next = prev
            
            # Move pointers
            prev = current
            current = next_node
        
        return prev
    
    def reverseListRecursive(self, head: Optional[ListNode]) -> Optional[ListNode]:
        """
        Recursive approach to reverse linked list.
        Time: O(n), Space: O(n) for recursion stack
        """
        # Base case
        if not head or not head.next:
            return head
        
        # Reverse rest of the list
        new_head = self.reverseListRecursive(head.next)
        
        # Adjust pointers
        head.next.next = head
        head.next = None
        
        return new_head`,
      explanation: 'Python solution with both iterative and recursive approaches. Iterative is more efficient.'
    },
    {
      language: 'java',
      code: `/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */

class Solution {
    /**
     * Iterative approach to reverse linked list
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode current = head;
        
        while (current != null) {
            // Save next node
            ListNode next = current.next;
            
            // Reverse the link
            current.next = prev;
            
            // Move pointers
            prev = current;
            current = next;
        }
        
        return prev;
    }
    
    /**
     * Recursive approach
     * Time: O(n), Space: O(n)
     */
    public ListNode reverseListRecursive(ListNode head) {
        // Base case
        if (head == null || head.next == null) {
            return head;
        }
        
        // Reverse rest
        ListNode newHead = reverseListRecursive(head.next);
        
        // Adjust pointers
        head.next.next = head;
        head.next = null;
        
        return newHead;
    }
}`,
      explanation: 'Java solution with clear variable names. Iterative approach is more memory-efficient.'
    },
    {
      language: 'cpp',
      code: `/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */

class Solution {
public:
    /**
     * Iterative approach to reverse linked list
     * Time: O(n), Space: O(1)
     */
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* current = head;
        
        while (current != nullptr) {
            // Save next node
            ListNode* next = current->next;
            
            // Reverse the link
            current->next = prev;
            
            // Move pointers
            prev = current;
            current = next;
        }
        
        return prev;
    }
    
    /**
     * Recursive approach
     * Time: O(n), Space: O(n)
     */
    ListNode* reverseListRecursive(ListNode* head) {
        // Base case
        if (head == nullptr || head->next == nullptr) {
            return head;
        }
        
        // Reverse rest
        ListNode* newHead = reverseListRecursive(head->next);
        
        // Adjust pointers
        head->next->next = head;
        head->next = nullptr;
        
        return newHead;
    }
};`,
      explanation: 'C++ solution using pointers. Careful with nullptr checks to avoid segmentation faults.'
    }
  ]
};
