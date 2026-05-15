import type { Solution, Notes } from '../../types';

export const mergeTwoSortedArraysSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function merge(nums1, m, nums2, n) {
    let i = m - 1; // Last element in nums1's actual content
    let j = n - 1; // Last element in nums2
    let k = m + n - 1; // Last position in nums1
    
    // Merge from end to start
    while (i >= 0 && j >= 0) {
        if (nums1[i] > nums2[j]) {
            nums1[k] = nums1[i];
            i--;
        } else {
            nums1[k] = nums2[j];
            j--;
        }
        k--;
    }
    
    // Copy remaining elements from nums2 (if any)
    while (j >= 0) {
        nums1[k] = nums2[j];
        j--;
        k--;
    }
    // No need to copy from nums1 as they're already in place
}`,
    explanation: 'Three pointers from end: compare and place larger element at back. O(m+n) time, O(1) space.'
  },
  {
    language: 'python',
    code: `def merge(nums1: List[int], m: int, nums2: List[int], n: int) -> None:
    i, j, k = m - 1, n - 1, m + n - 1
    
    # Merge from end to start
    while i >= 0 and j >= 0:
        if nums1[i] > nums2[j]:
            nums1[k] = nums1[i]
            i -= 1
        else:
            nums1[k] = nums2[j]
            j -= 1
        k -= 1
    
    # Copy remaining from nums2
    while j >= 0:
        nums1[k] = nums2[j]
        j -= 1
        k -= 1`,
    explanation: 'Python backward merge avoiding extra space.'
  },
  {
    language: 'java',
    code: `public void merge(int[] nums1, int m, int[] nums2, int n) {
    int i = m - 1;
    int j = n - 1;
    int k = m + n - 1;
    
    while (i >= 0 && j >= 0) {
        if (nums1[i] > nums2[j]) {
            nums1[k--] = nums1[i--];
        } else {
            nums1[k--] = nums2[j--];
        }
    }
    
    while (j >= 0) {
        nums1[k--] = nums2[j--];
    }
}`,
    explanation: 'Java in-place merge from end using three pointers.'
  },
  {
    language: 'cpp',
    code: `void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
    int i = m - 1;
    int j = n - 1;
    int k = m + n - 1;
    
    while (i >= 0 && j >= 0) {
        if (nums1[i] > nums2[j]) {
            nums1[k--] = nums1[i--];
        } else {
            nums1[k--] = nums2[j--];
        }
    }
    
    while (j >= 0) {
        nums1[k--] = nums2[j--];
    }
}`,
    explanation: 'C++ efficient backward merge without extra space.'
  }
];

export const mergeTwoSortedArraysNotes: Notes = {
  intuition: `Merge two sorted arrays in-place. Key insight: nums1 has extra space at end. If we merge forward, we'd need extra space. But merging backward works perfectly - compare largest elements, place at end of nums1. This way we never overwrite unprocessed elements. Continue until all nums2 elements processed.`,
  approaches: [
    {
      title: 'Three Pointers Backward Merge',
      description: 'Start from ends of both arrays, place larger element at end of nums1.',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Initialize i = m-1 (last element of nums1), j = n-1 (last of nums2), k = m+n-1 (last position)',
        'While both arrays have elements (i >= 0 && j >= 0)',
        'Compare nums1[i] and nums2[j]',
        'Place larger at nums1[k], decrement corresponding pointer',
        'Decrement k',
        'Copy remaining nums2 elements if any',
        'nums1 remaining elements already in correct place'
      ]
    }
  ],
  keyPoints: [
    'Merge backward to avoid overwriting',
    'nums1 has exactly m+n space',
    'Three pointers: i, j, k',
    'Always place larger element at back',
    'Only need to copy remaining nums2 elements',
    'In-place with O(1) extra space',
    'Single pass O(m+n) solution'
  ],
  commonMistakes: [
    'Trying to merge forward (needs extra space)',
    'Not handling remaining nums2 elements',
    'Off-by-one errors in pointer initialization',
    'Forgetting k pointer',
    'Trying to copy remaining nums1 (already in place)',
    'Wrong comparison (using < instead of >)',
    'Not checking both pointers valid'
  ],
  relatedProblems: [
    'Merge Sorted Array',
    'Merge Two Sorted Lists',
    'Intersection of Two Arrays',
    'Sort Colors'
  ]
};
