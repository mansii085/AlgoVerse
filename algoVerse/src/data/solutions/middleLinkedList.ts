import type { Solution, Notes } from '../../types';

export const middleLinkedListSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function middleNode(head) {
    let slow = head;
    let fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    return slow;
}`,
    explanation: 'Floyd\'s slow/fast pointer: slow moves 1, fast moves 2. When fast reaches end, slow at middle.'
  },
  {
    language: 'python',
    code: `def middleNode(head: Optional[ListNode]) -> Optional[ListNode]:
    slow = fast = head
    
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    
    return slow`,
    explanation: 'Python two-pointer technique for finding middle node.'
  },
  {
    language: 'java',
    code: `public ListNode middleNode(ListNode head) {
    ListNode slow = head;
    ListNode fast = head;
    
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    return slow;
}`,
    explanation: 'Java implementation of slow/fast pointer pattern.'
  },
  {
    language: 'cpp',
    code: `ListNode* middleNode(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    
    return slow;
}`,
    explanation: 'C++ efficient middle finding with pointers.'
  }
];

export const middleLinkedListNotes: Notes = {
  intuition: `Use slow/fast pointer technique. Slow moves 1 step, fast moves 2 steps. When fast reaches end (null), slow is at middle. For even length, returns second middle node. This is one-pass O(n) solution better than counting length then traversing again.`,
  approaches: [
    {
      title: 'Two Pointer (Optimal)',
      description: 'Slow pointer moves 1, fast pointer moves 2. Slow reaches middle when fast reaches end.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Initialize slow = head, fast = head',
        'While fast and fast.next are not null',
        'Move slow one step: slow = slow.next',
        'Move fast two steps: fast = fast.next.next',
        'Return slow (middle node)'
      ]
    },
    {
      title: 'Two Pass (Count then Traverse)',
      description: 'First pass counts length, second pass goes to middle.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Count total nodes in first pass',
        'Calculate middle = length / 2',
        'Traverse to middle position',
        'Return node at middle'
      ]
    }
  ],
  keyPoints: [
    'Fast pointer moves twice as fast as slow',
    'When fast reaches end, slow at middle',
    'Works for both odd and even length lists',
    'For even length, returns second middle',
    'Single pass solution',
    'No extra space needed',
    'Classic Floyd\'s algorithm application'
  ],
  commonMistakes: [
    'Not handling null list',
    'Wrong loop condition (missing fast.next check)',
    'Trying to return first middle for even length',
    'Using two passes when one pass sufficient',
    'Not advancing fast by 2 steps',
    'Off-by-one errors in manual counting approach',
    'Forgetting null checks'
  ],
  relatedProblems: [
    'Delete Middle Node',
    'Linked List Cycle',
    'Palindrome Linked List',
    'Reorder List'
  ]
};
