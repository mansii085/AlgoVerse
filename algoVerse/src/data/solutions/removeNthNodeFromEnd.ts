import type { Solution, Notes } from '../../types';

export const removeNthNodeFromEndSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function removeNthFromEnd(head, n) {
    const dummy = { next: head };
    let fast = dummy;
    let slow = dummy;
    
    // Move fast n+1 steps ahead
    for (let i = 0; i <= n; i++) {
        fast = fast.next;
    }
    
    // Move both until fast reaches end
    while (fast) {
        fast = fast.next;
        slow = slow.next;
    }
    
    // Remove nth node
    slow.next = slow.next.next;
    
    return dummy.next;
}`,
    explanation: 'Two pointers with n+1 gap. When fast reaches end, slow is before target. Remove target node.'
  },
  {
    language: 'python',
    code: `def removeNthFromEnd(head: Optional[ListNode], n: int) -> Optional[ListNode]:
    dummy = ListNode(0, head)
    fast = slow = dummy
    
    # Move fast n+1 steps ahead
    for _ in range(n + 1):
        fast = fast.next
    
    # Move both until fast reaches end
    while fast:
        fast = fast.next
        slow = slow.next
    
    # Remove nth node
    slow.next = slow.next.next
    
    return dummy.next`,
    explanation: 'Python two-pointer technique with dummy node for edge cases.'
  },
  {
    language: 'java',
    code: `public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode fast = dummy;
    ListNode slow = dummy;
    
    // Move fast n+1 steps ahead
    for (int i = 0; i <= n; i++) {
        fast = fast.next;
    }
    
    // Move both until fast reaches end
    while (fast != null) {
        fast = fast.next;
        slow = slow.next;
    }
    
    // Remove nth node
    slow.next = slow.next.next;
    
    return dummy.next;
}`,
    explanation: 'Java one-pass solution with dummy node.'
  },
  {
    language: 'cpp',
    code: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode* dummy = new ListNode(0);
    dummy->next = head;
    ListNode* fast = dummy;
    ListNode* slow = dummy;
    
    // Move fast n+1 steps ahead
    for (int i = 0; i <= n; i++) {
        fast = fast->next;
    }
    
    // Move both until fast reaches end
    while (fast) {
        fast = fast->next;
        slow = slow->next;
    }
    
    // Remove nth node
    slow->next = slow->next->next;
    
    return dummy->next;
}`,
    explanation: 'C++ efficient one-pass with two pointers.'
  }
];

export const removeNthNodeFromEndNotes: Notes = {
  intuition: `Use two pointers with n+1 gap. Fast pointer moves n+1 steps ahead. Then both move together. When fast reaches null, slow is exactly before the node to remove. Use dummy node to handle edge case where head is removed. One-pass solution without counting length.`,
  approaches: [
    {
      title: 'Two Pointers with Gap',
      description: 'Maintain n+1 gap between fast and slow pointers.',
      timeComplexity: 'O(L) where L is list length',
      spaceComplexity: 'O(1)',
      steps: [
        'Create dummy node pointing to head',
        'Initialize fast and slow to dummy',
        'Move fast n+1 steps ahead',
        'Move both pointers until fast reaches null',
        'Now slow is before target node',
        'Remove target: slow.next = slow.next.next',
        'Return dummy.next'
      ]
    },
    {
      title: 'Two Pass',
      description: 'First pass counts length, second pass removes node.',
      timeComplexity: 'O(L)',
      spaceComplexity: 'O(1)',
      steps: [
        'First pass: count total nodes',
        'Calculate position to remove: length - n',
        'Second pass: traverse to position-1',
        'Remove node',
        'Less elegant than one-pass'
      ]
    }
  ],
  keyPoints: [
    'Two pointers with n+1 gap',
    'Dummy node handles edge cases',
    'One-pass solution',
    'Fast moves n+1 steps first',
    'When fast null, slow before target',
    'Remove by skipping: slow.next = slow.next.next',
    'Always works even if removing head'
  ],
  commonMistakes: [
    'Moving fast n steps instead of n+1',
    'Not using dummy node (fails when removing head)',
    'Off-by-one errors in gap size',
    'Forgetting null check for fast.next',
    'Not handling single node list',
    'Wrong initialization of pointers',
    'Trying to remove without reaching previous node'
  ],
  relatedProblems: [
    'Remove Linked List Elements',
    'Delete Node in a Linked List',
    'Swap Nodes in Pairs',
    'Rotate List'
  ]
};
