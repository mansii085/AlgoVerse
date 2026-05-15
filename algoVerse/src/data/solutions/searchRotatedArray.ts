import type { Solution, Notes } from '../../types';

export const searchRotatedArraySolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function search(nums, target) {
    let left = 0, right = nums.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (nums[mid] === target) return mid;
        
        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return -1;
}`,
    explanation: 'Modified binary search: identify sorted half, check if target in range, search accordingly.'
  },
  {
    language: 'python',
    code: `def search(nums: List[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if nums[mid] == target:
            return mid
        
        # Determine which half is sorted
        if nums[left] <= nums[mid]:
            # Left half is sorted
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:
            # Right half is sorted
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    
    return -1`,
    explanation: 'Python binary search on rotated array with sorted half detection.'
  },
  {
    language: 'java',
    code: `public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) return mid;
        
        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return -1;
}`,
    explanation: 'Java binary search with overflow-safe mid calculation.'
  },
  {
    language: 'cpp',
    code: `int search(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) return mid;
        
        // Determine which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (nums[left] <= target && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (nums[mid] < target && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return -1;
}`,
    explanation: 'C++ efficient binary search on rotated sorted array.'
  }
];

export const searchRotatedArrayNotes: Notes = {
  intuition: `Even though array is rotated, at least one half is always sorted. Find which half is sorted, check if target lies in that range. If yes, search that half; otherwise, search the other. Standard binary search modified to handle rotation by identifying the sorted portion.`,
  approaches: [
    {
      title: 'Modified Binary Search',
      description: 'Identify sorted half, check target range, adjust search space accordingly.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Initialize left=0, right=n-1',
        'While left <= right',
        'Calculate mid',
        'If nums[mid] == target, return mid',
        'Check if left half [left...mid] is sorted',
        'If sorted and target in range, search left',
        'Otherwise search right',
        'If right half sorted, apply same logic',
        'Return -1 if not found'
      ]
    },
    {
      title: 'Find Pivot then Binary Search',
      description: 'First find rotation point, then do standard binary search on correct half.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Binary search to find minimum element (pivot)',
        'Determine which half target belongs to',
        'Perform standard binary search on that half'
      ]
    }
  ],
  keyPoints: [
    'At least one half is always sorted',
    'Use sorted half to determine search direction',
    'Check nums[left] <= nums[mid] to identify sorted left',
    'Be careful with <= vs < comparisons',
    'Handle edge cases: no rotation, single element',
    'Same O(log n) as regular binary search'
  ],
  commonMistakes: [
    'Not handling duplicates correctly (use <= for sorted check)',
    'Incorrect range checks for target',
    'Off-by-one errors in mid calculation',
    'Not considering edge cases (no rotation)',
    'Forgetting to check both halves properly',
    'Using strict < instead of <= for sorted half check'
  ],
  relatedProblems: [
    'Search in Rotated Sorted Array II',
    'Find Minimum in Rotated Sorted Array',
    'Find Peak Element',
    'Binary Search'
  ]
};
