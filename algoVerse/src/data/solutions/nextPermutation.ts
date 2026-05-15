import type { Solution, Notes } from '../../types';

export const nextPermutationSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function nextPermutation(nums) {
    const n = nums.length;
    let i = n - 2;
    
    // Find first decreasing element from right
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;
    }
    
    if (i >= 0) {
        // Find element just larger than nums[i]
        let j = n - 1;
        while (j >= 0 && nums[j] <= nums[i]) {
            j--;
        }
        // Swap
        [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    
    // Reverse the suffix
    let left = i + 1, right = n - 1;
    while (left < right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
        left++;
        right--;
    }
}`,
    explanation: 'Three-step algorithm: find pivot, swap with next larger, reverse suffix.'
  },
  {
    language: 'python',
    code: `def nextPermutation(nums: List[int]) -> None:
    n = len(nums)
    i = n - 2
    
    # Find first decreasing element from right
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    
    if i >= 0:
        # Find element just larger than nums[i]
        j = n - 1
        while j >= 0 and nums[j] <= nums[i]:
            j -= 1
        # Swap
        nums[i], nums[j] = nums[j], nums[i]
    
    # Reverse the suffix
    left, right = i + 1, n - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1`,
    explanation: 'Python in-place modification using tuple swap for cleaner code.'
  },
  {
    language: 'java',
    code: `public void nextPermutation(int[] nums) {
    int n = nums.length;
    int i = n - 2;
    
    // Find first decreasing element from right
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;
    }
    
    if (i >= 0) {
        // Find element just larger than nums[i]
        int j = n - 1;
        while (j >= 0 && nums[j] <= nums[i]) {
            j--;
        }
        // Swap
        swap(nums, i, j);
    }
    
    // Reverse the suffix
    reverse(nums, i + 1, n - 1);
}

private void swap(int[] nums, int i, int j) {
    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}

private void reverse(int[] nums, int left, int right) {
    while (left < right) {
        swap(nums, left++, right--);
    }
}`,
    explanation: 'Java implementation with helper methods for clean separation.'
  },
  {
    language: 'cpp',
    code: `void nextPermutation(vector<int>& nums) {
    int n = nums.size();
    int i = n - 2;
    
    // Find first decreasing element from right
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;
    }
    
    if (i >= 0) {
        // Find element just larger than nums[i]
        int j = n - 1;
        while (j >= 0 && nums[j] <= nums[i]) {
            j--;
        }
        // Swap
        swap(nums[i], nums[j]);
    }
    
    // Reverse the suffix
    reverse(nums.begin() + i + 1, nums.end());
}`,
    explanation: 'C++ using STL swap and reverse for efficient implementation.'
  }
];

export const nextPermutationNotes: Notes = {
  intuition: `Next permutation is the next lexicographically larger arrangement. Find the rightmost "valley" (decreasing element), swap it with the smallest element larger than it from the right, then reverse the suffix to get the smallest possible arrangement. If array is in decreasing order, reverse entire array (wrap to smallest permutation).`,
  approaches: [
    {
      title: 'Three-Step Algorithm',
      description: 'Find pivot, swap with next larger, reverse suffix for lexicographically next arrangement.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) - in-place modification',
      steps: [
        'Find rightmost index i where nums[i] < nums[i+1] (pivot)',
        'If no such i exists, array is largest permutation - reverse entire array',
        'Find rightmost index j where nums[j] > nums[i]',
        'Swap nums[i] and nums[j]',
        'Reverse subarray from i+1 to end',
        'Result is next lexicographically larger permutation'
      ]
    }
  ],
  keyPoints: [
    'Single pass to find pivot O(n)',
    'Single pass to find swap element O(n)',
    'Reverse operation is O(n)',
    'Total O(n) time, O(1) space',
    'Handles edge case: largest permutation → smallest',
    'In-place modification required',
    'Suffix after pivot is always in descending order'
  ],
  commonMistakes: [
    'Not handling edge case when array is already largest permutation',
    'Forgetting to reverse the suffix after swap',
    'Incorrect comparison (>= vs >)',
    'Not finding the rightmost valid indices',
    'Trying to create new array instead of in-place'
  ],
  relatedProblems: [
    'Permutations',
    'Permutations II',
    'Previous Permutation',
    'Permutation Sequence'
  ]
};
