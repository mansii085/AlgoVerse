import type { Solution, Notes } from '../../types';

export const mergeTwoSortedListsSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function mergeTwoLists(list1, list2) {
    const dummy = new ListNode(0);
    let current = dummy;
    
    while (list1 !== null && list2 !== null) {
        if (list1.val <= list2.val) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }
        current = current.next;
    }
    
    current.next = list1 !== null ? list1 : list2;
    return dummy.next;
}`,
    explanation: 'Iterative merge using dummy node. O(n+m) time, O(1) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        current = dummy
        
        while list1 and list2:
            if list1.val <= list2.val:
                current.next = list1
                list1 = list1.next
            else:
                current.next = list2
                list2 = list2.next
            current = current.next
        
        current.next = list1 if list1 else list2
        return dummy.next`,
    explanation: 'Iterative merge using dummy node. O(n+m) time, O(1) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;
        
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                current.next = list1;
                list1 = list1.next;
            } else {
                current.next = list2;
                list2 = list2.next;
            }
            current = current.next;
        }
        
        current.next = (list1 != null) ? list1 : list2;
        return dummy.next;
    }
}`,
    explanation: 'Iterative merge using dummy node. O(n+m) time, O(1) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        if (!list1) return list2;
        if (!list2) return list1;
        
        if (list1->val <= list2->val) {
            list1->next = mergeTwoLists(list1->next, list2);
            return list1;
        } else {
            list2->next = mergeTwoLists(list1, list2->next);
            return list2;
        }
    }
};`,
    explanation: 'Recursive merge. O(n+m) time, O(n+m) space for call stack'
  }
];

export const mergeTwoSortedListsNotes: Notes = {
  intuition: `The key insight is to compare nodes from both lists one by one and build the merged list by always choosing the smaller node. A dummy node simplifies edge cases by providing a fixed starting point.`,
  
  approaches: [
    {
      title: 'Iterative with Dummy Node',
      description: 'Use a dummy node and iterate through both lists, always choosing the smaller node',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(1)',
      steps: [
        'Create a dummy node to serve as the head of the merged list',
        'Use a current pointer to track the last node in the merged list',
        'While both lists have nodes, compare their values',
        'Attach the smaller node to current and advance that list pointer',
        'Move current pointer forward',
        'After one list is exhausted, attach the remaining nodes from the other list',
        'Return dummy.next as the merged list'
      ]
    },
    {
      title: 'Recursive Approach',
      description: 'Recursively choose the smaller node and merge the rest',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(n + m)',
      steps: [
        'Base cases: if one list is empty, return the other',
        'Compare the heads of both lists',
        'Choose the smaller node as the current head',
        'Recursively merge the rest: next of chosen node = mergeTwoLists(rest)',
        'Return the chosen node',
        'Call stack depth is the sum of both list lengths'
      ]
    }
  ],
  
  keyPoints: [
    'Dummy node eliminates special handling for empty lists or first node',
    'Iterative approach uses O(1) space, recursive uses O(n+m) call stack',
    'Don\'t forget to attach remaining nodes after one list is exhausted',
    'Both lists are already sorted, so only need to compare current nodes',
    'No need to create new nodes, just rearrange pointers',
    'Stable merge: equal elements maintain their relative order from original lists'
  ],
  
  commonMistakes: [
    'Not handling null/empty lists properly',
    'Creating new nodes instead of reusing existing ones',
    'Forgetting to attach remaining nodes after loop ends',
    'Not using dummy node and complicating edge cases',
    'Moving both pointers instead of just the chosen one',
    'Returning dummy instead of dummy.next'
  ],
  
  relatedProblems: [
    'Merge K Sorted Lists',
    'Merge Sorted Array',
    'Sort List',
    'Add Two Numbers',
    'Intersection of Two Linked Lists'
  ]
};