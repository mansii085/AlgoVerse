import type { Solution, Notes } from '../../types';

export const mergeSortedListsSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function mergeTwoLists(list1, list2) {
    // Create dummy node for easy handling
    const dummy = new ListNode(0);
    let current = dummy;
    
    // Compare and merge
    while (list1 && list2) {
        if (list1.val <= list2.val) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }
        current = current.next;
    }
    
    // Attach remaining nodes
    current.next = list1 || list2;
    
    return dummy.next;
}`,
    explanation: 'Iterative approach using dummy node. Compares values and links smaller node. Handles remaining nodes efficiently.'
  },
  {
    language: 'python',
    code: `def mergeTwoLists(list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
    # Create dummy node for easy handling
    dummy = ListNode(0)
    current = dummy
    
    # Compare and merge
    while list1 and list2:
        if list1.val <= list2.val:
            current.next = list1
            list1 = list1.next
        else:
            current.next = list2
            list2 = list2.next
        current = current.next
    
    # Attach remaining nodes
    current.next = list1 or list2
    
    return dummy.next`,
    explanation: 'Clean Python implementation with dummy node pattern. Handles None cases elegantly.'
  },
  {
    language: 'java',
    code: `public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    // Create dummy node for easy handling
    ListNode dummy = new ListNode(0);
    ListNode current = dummy;
    
    // Compare and merge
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
    
    // Attach remaining nodes
    current.next = (list1 != null) ? list1 : list2;
    
    return dummy.next;
}`,
    explanation: 'Java solution with explicit null checks. Dummy node simplifies edge case handling.'
  },
  {
    language: 'cpp',
    code: `ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
    // Create dummy node for easy handling
    ListNode dummy(0);
    ListNode* current = &dummy;
    
    // Compare and merge
    while (list1 && list2) {
        if (list1->val <= list2->val) {
            current->next = list1;
            list1 = list1->next;
        } else {
            current->next = list2;
            list2 = list2->next;
        }
        current = current->next;
    }
    
    // Attach remaining nodes
    current->next = list1 ? list1 : list2;
    
    return dummy.next;
}`,
    explanation: 'C++ implementation using pointer manipulation. Dummy node avoids special head handling.'
  }
];

export const mergeSortedListsNotes: Notes = {
  intuition: `Since both lists are already sorted, we can merge them efficiently by comparing the current nodes from each list. Always pick the smaller value and advance that pointer. A dummy node simplifies handling the head of the result list. The remaining nodes from the non-empty list can be attached directly at the end.`,
  approaches: [
    {
      title: 'Iterative with Dummy Node',
      description: 'Use dummy node to simplify head handling. Compare nodes, link smaller one, advance pointers.',
      timeComplexity: 'O(n + m) where n, m are lengths of two lists',
      spaceComplexity: 'O(1) - only pointers used, no new nodes created',
      steps: [
        'Create dummy node to avoid special head handling',
        'Use current pointer to build result list',
        'While both lists have nodes, compare values',
        'Link smaller node to result, advance that pointer',
        'When one list exhausted, attach remaining nodes',
        'Return dummy.next as the merged list head'
      ]
    },
    {
      title: 'Recursive Approach',
      description: 'Recursively merge by choosing smaller head and recursing on rest.',
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(n + m) due to recursion stack',
      steps: [
        'Base case: if one list is null, return the other',
        'Compare heads of both lists',
        'Choose smaller head',
        'Recursively merge chosen.next with other list',
        'Return chosen node as head of merged result'
      ]
    }
  ],
  keyPoints: [
    'Dummy node eliminates special case for head',
    'No need to create new nodes - just rearrange pointers',
    'Both lists already sorted - exploit this property',
    'When one list exhausted, rest can be attached directly',
    'Iterative approach is more space-efficient than recursive'
  ],
  commonMistakes: [
    'Forgetting to handle empty list cases',
    'Creating new nodes instead of reusing existing ones',
    'Not advancing current pointer after linking node',
    'Forgetting to attach remaining nodes at the end',
    'Trying to modify values instead of rearranging pointers',
    'Not using dummy node leading to complex head handling'
  ],
  relatedProblems: [
    'Merge K Sorted Lists',
    'Sort List',
    'Add Two Numbers',
    'Reverse Linked List'
  ]
};
