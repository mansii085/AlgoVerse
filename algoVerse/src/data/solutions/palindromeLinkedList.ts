import type { Solution, Notes } from '../../types';

export const palindromeLinkedListSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function isPalindrome(head) {
    if (!head || !head.next) return true;
    
    // Find middle using slow/fast pointers
    let slow = head;
    let fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    // Reverse second half
    let prev = null;
    let current = slow;
    
    while (current) {
        const next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    
    // Compare both halves
    let left = head;
    let right = prev; // Head of reversed second half
    
    while (right) { // Check second half (shorter if odd length)
        if (left.val !== right.val) {
            return false;
        }
        left = left.next;
        right = right.next;
    }
    
    return true;
}`,
    explanation: 'Find middle, reverse second half, compare both halves. O(n) time, O(1) space.'
  },
  {
    language: 'python',
    code: `def isPalindrome(head: Optional[ListNode]) -> bool:
    if not head or not head.next:
        return True
    
    # Find middle
    slow = fast = head
    
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    
    # Reverse second half
    prev = None
    current = slow
    
    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node
    
    # Compare
    left, right = head, prev
    
    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next
    
    return True`,
    explanation: 'Python palindrome check with in-place reversal.'
  },
  {
    language: 'java',
    code: `public boolean isPalindrome(ListNode head) {
    if (head == null || head.next == null) return true;
    
    // Find middle
    ListNode slow = head;
    ListNode fast = head;
    
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    // Reverse second half
    ListNode prev = null;
    ListNode current = slow;
    
    while (current != null) {
        ListNode next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    
    // Compare
    ListNode left = head;
    ListNode right = prev;
    
    while (right != null) {
        if (left.val != right.val) {
            return false;
        }
        left = left.next;
        right = right.next;
    }
    
    return true;
}`,
    explanation: 'Java O(1) space palindrome verification.'
  },
  {
    language: 'cpp',
    code: `bool isPalindrome(ListNode* head) {
    if (!head || !head->next) return true;
    
    // Find middle
    ListNode* slow = head;
    ListNode* fast = head;
    
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    
    // Reverse second half
    ListNode* prev = nullptr;
    ListNode* current = slow;
    
    while (current) {
        ListNode* next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    
    // Compare
    ListNode* left = head;
    ListNode* right = prev;
    
    while (right) {
        if (left->val != right->val) {
            return false;
        }
        left = left->next;
        right = right->next;
    }
    
    return true;
}`,
    explanation: 'C++ space-efficient palindrome check.'
  }
];

export const palindromeLinkedListNotes: Notes = {
  intuition: `Palindrome reads same forwards and backwards. For linked list, we can't easily access elements from end. Solution: find middle using slow/fast pointers, reverse second half, compare first half with reversed second half. All in O(1) space! Alternative: copy to array and use two pointers, but uses O(n) space.`,
  approaches: [
    {
      title: 'Reverse Second Half (Optimal)',
      description: 'Find middle, reverse second half in-place, compare both halves.',
      timeComplexity: 'O(n) - three passes: find middle, reverse, compare',
      spaceComplexity: 'O(1) - only pointers',
      steps: [
        'Use slow/fast pointers to find middle',
        'Reverse second half starting from slow',
        'Compare first half with reversed second half',
        'Left pointer from head, right from reversed head',
        'Compare while right exists (handles odd length)',
        'Return true if all match, false otherwise',
        'Optional: restore list by reversing second half again'
      ]
    },
    {
      title: 'Array Conversion',
      description: 'Copy values to array, use two pointers.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) - array storage',
      steps: [
        'Traverse list, copy values to array',
        'Use two pointers: left = 0, right = n-1',
        'Compare arr[left] with arr[right]',
        'Move pointers inward',
        'Return false if any mismatch'
      ]
    },
    {
      title: 'Recursion',
      description: 'Use recursion to reach end, compare on way back.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) - recursion stack',
      steps: [
        'Use recursion to reach end of list',
        'Use global/outer variable to track front',
        'Compare front with back during backtracking',
        'Move front forward on each return'
      ]
    }
  ],
  keyPoints: [
    'Reverse second half for O(1) space',
    'Slow/fast pointers find middle',
    'Compare until shorter half exhausted',
    'Works for both odd and even length',
    'Can restore list after checking',
    'Array method is simpler but O(n) space',
    'Only need to check half the list'
  ],
  commonMistakes: [
    'Not handling odd/even length correctly',
    'Comparing wrong number of nodes',
    'Not finding exact middle',
    'Forgetting to reverse back (if required)',
    'Wrong reversal logic',
    'Not handling single node or empty list',
    'Comparing too many nodes',
    'Off-by-one in middle finding'
  ],
  relatedProblems: [
    'Reverse Linked List',
    'Reorder List',
    'Palindrome Number',
    'Valid Palindrome'
  ]
};
