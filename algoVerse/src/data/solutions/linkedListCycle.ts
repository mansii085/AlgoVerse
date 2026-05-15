import type { Solution, Notes } from '../../types';

export const linkedListCycleSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function hasCycle(head) {
    if (!head || !head.next) return false;
    
    let slow = head;
    let fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        
        if (slow === fast) {
            return true;
        }
    }
    
    return false;
}`,
    explanation: 'Floyd\'s Tortoise and Hare: slow moves 1 step, fast moves 2. If cycle exists, they meet.'
  },
  {
    language: 'python',
    code: `def hasCycle(head: Optional[ListNode]) -> bool:
    if not head or not head.next:
        return False
    
    slow = head
    fast = head
    
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        
        if slow == fast:
            return True
    
    return False`,
    explanation: 'Python implementation of two-pointer cycle detection.'
  },
  {
    language: 'java',
    code: `public boolean hasCycle(ListNode head) {
    if (head == null || head.next == null) {
        return false;
    }
    
    ListNode slow = head;
    ListNode fast = head;
    
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        
        if (slow == fast) {
            return true;
        }
    }
    
    return false;
}`,
    explanation: 'Java cycle detection with null safety checks.'
  },
  {
    language: 'cpp',
    code: `bool hasCycle(ListNode *head) {
    if (!head || !head->next) {
        return false;
    }
    
    ListNode *slow = head;
    ListNode *fast = head;
    
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        
        if (slow == fast) {
            return true;
        }
    }
    
    return false;
}`,
    explanation: 'C++ pointer-based cycle detection algorithm.'
  }
];

export const linkedListCycleNotes: Notes = {
  intuition: `Floyd's Cycle Detection (Tortoise and Hare): Use two pointers moving at different speeds. If there's a cycle, the fast pointer will eventually meet the slow pointer (fast catches up in the cycle). If no cycle, fast reaches end. This is like runners on a circular track - faster runner laps slower one.`,
  approaches: [
    {
      title: 'Floyd\'s Cycle Detection (Two Pointers)',
      description: 'Slow moves 1 step, fast moves 2 steps. If they meet, cycle exists.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) - only two pointers',
      steps: [
        'Initialize slow and fast pointers to head',
        'Move slow one step, fast two steps',
        'If slow == fast, cycle detected, return true',
        'If fast or fast.next is null, no cycle, return false',
        'Continue until condition met'
      ]
    },
    {
      title: 'Hash Set',
      description: 'Store visited nodes in set. If node seen again, cycle exists.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) - storing all nodes',
      steps: [
        'Create hash set for visited nodes',
        'Traverse linked list',
        'If node already in set, cycle found',
        'Add each node to set',
        'If reach null, no cycle'
      ]
    }
  ],
  keyPoints: [
    'Floyd\'s algorithm is space-optimal O(1)',
    'Fast pointer moves twice as fast as slow',
    'If cycle exists, they will meet inside cycle',
    'Meeting point proves cycle existence',
    'No need to store visited nodes',
    'Works for any cycle location in list'
  ],
  commonMistakes: [
    'Not checking for null head or single node',
    'Forgetting to check fast.next before fast.next.next',
    'Starting pointers at different positions',
    'Using hash set when O(1) space solution exists',
    'Not handling edge case of no cycle',
    'Comparing values instead of references'
  ],
  relatedProblems: [
    'Linked List Cycle II',
    'Find the Duplicate Number',
    'Happy Number',
    'Intersection of Two Linked Lists'
  ]
};
