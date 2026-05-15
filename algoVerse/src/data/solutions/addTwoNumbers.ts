import type { Solution, Notes } from '../../types';

export const addTwoNumbersSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function addTwoNumbers(l1, l2) {
    const dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;
    
    while (l1 || l2 || carry) {
        const sum = (l1?.val || 0) + (l2?.val || 0) + carry;
        carry = Math.floor(sum / 10);
        current.next = new ListNode(sum % 10);
        current = current.next;
        
        l1 = l1?.next;
        l2 = l2?.next;
    }
    
    return dummy.next;
}`,
    explanation: 'Iterate both lists with carry tracking. O(max(m,n)) time, O(max(m,n)) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        current = dummy
        carry = 0
        
        while l1 or l2 or carry:
            val1 = l1.val if l1 else 0
            val2 = l2.val if l2 else 0
            total = val1 + val2 + carry
            
            carry = total // 10
            current.next = ListNode(total % 10)
            current = current.next
            
            if l1: l1 = l1.next
            if l2: l2 = l2.next
        
        return dummy.next`,
    explanation: 'Simulate digit-by-digit addition with carry. O(max(m,n)) time and space'
  },
  {
    language: 'java',
    code: `class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;
        int carry = 0;
        
        while (l1 != null || l2 != null || carry != 0) {
            int val1 = (l1 != null) ? l1.val : 0;
            int val2 = (l2 != null) ? l2.val : 0;
            int sum = val1 + val2 + carry;
            
            carry = sum / 10;
            current.next = new ListNode(sum % 10);
            current = current.next;
            
            if (l1 != null) l1 = l1.next;
            if (l2 != null) l2 = l2.next;
        }
        
        return dummy.next;
    }
}`,
    explanation: 'Linked list addition with carry propagation. O(max(m,n)) time and space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode* dummy = new ListNode(0);
        ListNode* current = dummy;
        int carry = 0;
        
        while (l1 || l2 || carry) {
            int sum = carry;
            if (l1) {
                sum += l1->val;
                l1 = l1->next;
            }
            if (l2) {
                sum += l2->val;
                l2 = l2->next;
            }
            
            carry = sum / 10;
            current->next = new ListNode(sum % 10);
            current = current->next;
        }
        
        return dummy->next;
    }
};`,
    explanation: 'Elementary addition algorithm on linked lists. O(max(m,n)) time and space'
  }
];

export const addTwoNumbersNotes: Notes = {
  intuition: `Numbers stored in reverse order, so can add digit-by-digit from head. Track carry and continue until both lists exhausted and no carry remains.`,
  
  approaches: [
    {
      title: 'Iterative Addition with Carry',
      description: 'Traverse both lists simultaneously, add corresponding digits with carry',
      timeComplexity: 'O(max(m, n))',
      spaceComplexity: 'O(max(m, n))',
      steps: [
        'Use dummy node for result list',
        'Initialize carry to 0',
        'While either list has nodes or carry exists:',
        '  Get values from both lists (0 if null)',
        '  Add values and carry',
        '  Create new node with (sum % 10)',
        '  Update carry = sum / 10',
        '  Move pointers forward',
        'Return dummy.next'
      ]
    }
  ],
  
  keyPoints: [
    'Numbers already in reverse order - no need to reverse',
    'Continue loop while l1 OR l2 OR carry (important!)',
    'Use dummy node to simplify result list construction',
    'Handle different length lists by treating missing digits as 0',
    'Don\'t forget final carry (e.g., 9+9=18 needs extra node)',
    'Space complexity includes output list'
  ],
  
  commonMistakes: [
    'Stopping loop when one list ends, forgetting about other list',
    'Forgetting to handle final carry',
    'Not using dummy node, complicating head handling',
    'Trying to reverse lists first (unnecessary)',
    'Not handling different length lists properly'
  ],
  
  relatedProblems: [
    'Add Two Numbers II',
    'Multiply Strings',
    'Plus One',
    'Add Binary',
    'Sum of Two Integers'
  ]
};