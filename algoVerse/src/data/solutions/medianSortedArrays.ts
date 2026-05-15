import type { Solution, Notes } from '../../types';

export const medianSortedArraysSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function findMedianSortedArrays(nums1, nums2) {
    // Ensure nums1 is smaller for efficiency
    if (nums1.length > nums2.length) {
        [nums1, nums2] = [nums2, nums1];
    }
    
    const m = nums1.length, n = nums2.length;
    let left = 0, right = m;
    
    while (left <= right) {
        const partition1 = Math.floor((left + right) / 2);
        const partition2 = Math.floor((m + n + 1) / 2) - partition1;
        
        const maxLeft1 = partition1 === 0 ? -Infinity : nums1[partition1 - 1];
        const minRight1 = partition1 === m ? Infinity : nums1[partition1];
        
        const maxLeft2 = partition2 === 0 ? -Infinity : nums2[partition2 - 1];
        const minRight2 = partition2 === n ? Infinity : nums2[partition2];
        
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            // Found correct partition
            if ((m + n) % 2 === 0) {
                return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2;
            } else {
                return Math.max(maxLeft1, maxLeft2);
            }
        } else if (maxLeft1 > minRight2) {
            right = partition1 - 1;
        } else {
            left = partition1 + 1;
        }
    }
    
    throw new Error("Input arrays are not sorted");
}`,
    explanation: 'Binary search on smaller array to find correct partition. Median is at partition point where left parts <= right parts.'
  },
  {
    language: 'python',
    code: `def findMedianSortedArrays(nums1: List[int], nums2: List[int]) -> float:
    # Ensure nums1 is smaller
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    
    m, n = len(nums1), len(nums2)
    left, right = 0, m
    
    while left <= right:
        partition1 = (left + right) // 2
        partition2 = (m + n + 1) // 2 - partition1
        
        maxLeft1 = float('-inf') if partition1 == 0 else nums1[partition1 - 1]
        minRight1 = float('inf') if partition1 == m else nums1[partition1]
        
        maxLeft2 = float('-inf') if partition2 == 0 else nums2[partition2 - 1]
        minRight2 = float('inf') if partition2 == n else nums2[partition2]
        
        if maxLeft1 <= minRight2 and maxLeft2 <= minRight1:
            # Found correct partition
            if (m + n) % 2 == 0:
                return (max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2
            else:
                return max(maxLeft1, maxLeft2)
        elif maxLeft1 > minRight2:
            right = partition1 - 1
        else:
            left = partition1 + 1
    
    raise ValueError("Input arrays are not sorted")`,
    explanation: 'Python binary search solution. Partitions arrays to find median in O(log(min(m,n))) time.'
  },
  {
    language: 'java',
    code: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
    // Ensure nums1 is smaller
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }
    
    int m = nums1.length, n = nums2.length;
    int left = 0, right = m;
    
    while (left <= right) {
        int partition1 = (left + right) / 2;
        int partition2 = (m + n + 1) / 2 - partition1;
        
        int maxLeft1 = partition1 == 0 ? Integer.MIN_VALUE : nums1[partition1 - 1];
        int minRight1 = partition1 == m ? Integer.MAX_VALUE : nums1[partition1];
        
        int maxLeft2 = partition2 == 0 ? Integer.MIN_VALUE : nums2[partition2 - 1];
        int minRight2 = partition2 == n ? Integer.MAX_VALUE : nums2[partition2];
        
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            if ((m + n) % 2 == 0) {
                return (Math.max(maxLeft1, maxLeft2) + Math.min(minRight1, minRight2)) / 2.0;
            } else {
                return Math.max(maxLeft1, maxLeft2);
            }
        } else if (maxLeft1 > minRight2) {
            right = partition1 - 1;
        } else {
            left = partition1 + 1;
        }
    }
    
    throw new IllegalArgumentException("Input arrays are not sorted");
}`,
    explanation: 'Java implementation with integer bounds for edge cases. Efficient binary search approach.'
  },
  {
    language: 'cpp',
    code: `double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
    // Ensure nums1 is smaller
    if (nums1.size() > nums2.size()) {
        return findMedianSortedArrays(nums2, nums1);
    }
    
    int m = nums1.size(), n = nums2.size();
    int left = 0, right = m;
    
    while (left <= right) {
        int partition1 = (left + right) / 2;
        int partition2 = (m + n + 1) / 2 - partition1;
        
        int maxLeft1 = partition1 == 0 ? INT_MIN : nums1[partition1 - 1];
        int minRight1 = partition1 == m ? INT_MAX : nums1[partition1];
        
        int maxLeft2 = partition2 == 0 ? INT_MIN : nums2[partition2 - 1];
        int minRight2 = partition2 == n ? INT_MAX : nums2[partition2];
        
        if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
            if ((m + n) % 2 == 0) {
                return (max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2.0;
            } else {
                return max(maxLeft1, maxLeft2);
            }
        } else if (maxLeft1 > minRight2) {
            right = partition1 - 1;
        } else {
            left = partition1 + 1;
        }
    }
    
    throw invalid_argument("Input arrays are not sorted");
}`,
    explanation: 'C++ optimal solution using INT_MIN/MAX for boundaries. Clean binary search logic.'
  }
];

export const medianSortedArraysNotes: Notes = {
  intuition: `Instead of merging arrays (O(m+n)), use binary search to find the correct partition point. The median is where we can split both arrays such that all elements on left <= all elements on right. Binary search on the smaller array reduces complexity to O(log(min(m,n))). The key is finding the partition where cross-comparison satisfies: maxLeft1 <= minRight2 AND maxLeft2 <= minRight1.`,
  approaches: [
    {
      title: 'Binary Search on Partition',
      description: 'Binary search to find correct partition point in smaller array. Use partition to calculate median.',
      timeComplexity: 'O(log(min(m, n)))',
      spaceComplexity: 'O(1)',
      steps: [
        'Ensure we binary search on smaller array (nums1)',
        'Binary search on partition point of nums1',
        'Calculate corresponding partition in nums2',
        'Get max of left parts and min of right parts',
        'Check if partition is correct: maxLeft1 <= minRight2 && maxLeft2 <= minRight1',
        'If correct, calculate median based on even/odd total length',
        'If maxLeft1 > minRight2, search left half',
        'Otherwise, search right half'
      ]
    },
    {
      title: 'Merge and Find Median',
      description: 'Merge two arrays using two pointers, then find median. Simple but not optimal.',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(m + n) for merged array',
      steps: [
        'Create merged array of size m + n',
        'Use two pointers to merge arrays in sorted order',
        'Find median at index (m+n)/2 for odd',
        'Or average of indices (m+n)/2-1 and (m+n)/2 for even'
      ]
    }
  ],
  keyPoints: [
    'Binary search on smaller array minimizes time complexity',
    'Partition divides combined array into two equal (or near-equal) halves',
    'Use Infinity/-Infinity for boundary cases',
    'Median depends on whether total length is odd or even',
    'Cross-comparison ensures correct partition',
    'No need to actually merge arrays'
  ],
  commonMistakes: [
    'Not ensuring nums1 is the smaller array',
    'Incorrect partition calculation for nums2',
    'Not handling edge cases (empty partitions)',
    'Forgetting to check both cross-comparisons',
    'Integer overflow when calculating median for even length',
    'Not using appropriate infinity values for boundaries',
    'Confusing partition index with actual array elements'
  ],
  relatedProblems: [
    'Kth Smallest Element in Sorted Matrix',
    'Find K Pairs with Smallest Sums',
    'Merge Sorted Array',
    'Search in Rotated Sorted Array'
  ]
};
