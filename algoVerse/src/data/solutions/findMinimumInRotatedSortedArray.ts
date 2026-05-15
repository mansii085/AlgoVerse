import type { Solution, Notes } from '../../types';

export const findMinimumInRotatedSortedArraySolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function findMin(nums) {
    let left = 0;
    let right = nums.length - 1;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] > nums[right]) {
            // Minimum is in right half
            left = mid + 1;
        } else {
            // Minimum is in left half (including mid)
            right = mid;
        }
    }
    
    return nums[left];
}`,
    explanation: 'Binary search: compare mid with right. If mid > right, min is in right half. O(log n).'
  },
  {
    language: 'python',
    code: `def findMin(nums: List[int]) -> int:
    left, right = 0, len(nums) - 1
    
    while left < right:
        mid = (left + right) // 2
        
        if nums[mid] > nums[right]:
            # Minimum in right half
            left = mid + 1
        else:
            # Minimum in left half (including mid)
            right = mid
    
    return nums[left]`,
    explanation: 'Python binary search targeting rotation point.'
  },
  {
    language: 'java',
    code: `public int findMin(int[] nums) {
    int left = 0;
    int right = nums.length - 1;
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] > nums[right]) {
            // Minimum in right half
            left = mid + 1;
        } else {
            // Minimum in left half (including mid)
            right = mid;
        }
    }
    
    return nums[left];
}`,
    explanation: 'Java O(log n) binary search for minimum.'
  },
  {
    language: 'cpp',
    code: `int findMin(vector<int>& nums) {
    int left = 0;
    int right = nums.size() - 1;
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] > nums[right]) {
            // Minimum in right half
            left = mid + 1;
        } else {
            // Minimum in left half (including mid)
            right = mid;
        }
    }
    
    return nums[left];
}`,
    explanation: 'C++ efficient binary search on rotated array.'
  }
];

export const findMinimumInRotatedSortedArrayNotes: Notes = {
  intuition: `Rotated sorted array has pivot point where min element is. Compare mid with right endpoint: if nums[mid] > nums[right], rotation happened in left half, so min is in right half. Otherwise, min is in left half (including mid). Keep narrowing until left == right. This is O(log n) binary search variant.`,
  approaches: [
    {
      title: 'Binary Search (Optimal)',
      description: 'Compare mid with right to determine which half contains minimum.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Initialize left = 0, right = n-1',
        'While left < right',
        'Calculate mid = (left + right) / 2',
        'If nums[mid] > nums[right]: left = mid + 1',
        'Else: right = mid',
        'Return nums[left]'
      ]
    },
    {
      title: 'Linear Scan',
      description: 'Scan array to find where nums[i] > nums[i+1].',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'For each index i from 0 to n-2',
        'If nums[i] > nums[i+1], return nums[i+1]',
        'If no drop found, return nums[0]',
        'Not optimal but works'
      ]
    }
  ],
  keyPoints: [
    'Compare mid with right (not left)',
    'If mid > right, min in right half',
    'Otherwise min in left half (including mid)',
    'Use right = mid (not mid - 1) when going left',
    'Loop until left == right',
    'Works for both rotated and non-rotated',
    'O(log n) time is optimal'
  ],
  commonMistakes: [
    'Comparing mid with left instead of right',
    'Using right = mid - 1 when going left',
    'Not handling non-rotated case',
    'Wrong loop condition (left <= right)',
    'Off-by-one errors',
    'Forgetting to return nums[left]',
    'Trying to find rotation point instead of minimum'
  ],
  relatedProblems: [
    'Find Minimum in Rotated Sorted Array II',
    'Search in Rotated Sorted Array',
    'Find Peak Element',
    'Search in Rotated Sorted Array II'
  ]
};
