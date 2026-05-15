import type { Solution, Notes } from '../../types';

export const maxSubarraySolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function maxSubArray(nums) {
    let maxSum = nums[0];
    let currentSum = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        // Either extend current subarray or start new one
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    
    return maxSum;
}`,
    explanation: 'Kadane\'s Algorithm: at each position, decide to extend or start fresh. Track maximum.'
  },
  {
    language: 'python',
    code: `def maxSubArray(nums: List[int]) -> int:
    max_sum = nums[0]
    current_sum = nums[0]
    
    for i in range(1, len(nums)):
        # Either extend current subarray or start new one
        current_sum = max(nums[i], current_sum + nums[i])
        max_sum = max(max_sum, current_sum)
    
    return max_sum`,
    explanation: 'Classic Kadane\'s Algorithm with clear decision at each step.'
  },
  {
    language: 'java',
    code: `public int maxSubArray(int[] nums) {
    int maxSum = nums[0];
    int currentSum = nums[0];
    
    for (int i = 1; i < nums.length; i++) {
        // Either extend current subarray or start new one
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    
    return maxSum;
}`,
    explanation: 'Java implementation of Kadane\'s greedy algorithm.'
  },
  {
    language: 'cpp',
    code: `int maxSubArray(vector<int>& nums) {
    int maxSum = nums[0];
    int currentSum = nums[0];
    
    for (int i = 1; i < nums.size(); i++) {
        // Either extend current subarray or start new one
        currentSum = max(nums[i], currentSum + nums[i]);
        maxSum = max(maxSum, currentSum);
    }
    
    return maxSum;
}`,
    explanation: 'C++ Kadane\'s Algorithm for optimal subarray sum.'
  }
];

export const maxSubarrayNotes: Notes = {
  intuition: `Kadane's Algorithm: at each element, we have two choices - extend the current subarray or start a new one from this element. If current sum becomes negative, it's better to start fresh. Greedy approach: always make locally optimal choice (extend if positive contribution, restart if not).`,
  approaches: [
    {
      title: 'Kadane\'s Algorithm',
      description: 'Dynamic greedy approach: at each step, decide to extend or restart subarray.',
      timeComplexity: 'O(n) - single pass',
      spaceComplexity: 'O(1) - only two variables',
      steps: [
        'Initialize maxSum and currentSum with first element',
        'For each remaining element',
        'Decide: extend current (add element) or start new (element alone)',
        'currentSum = max(num, currentSum + num)',
        'Update maxSum if currentSum is larger',
        'Return maxSum'
      ]
    },
    {
      title: 'Divide and Conquer',
      description: 'Split array, find max in left, right, and crossing middle.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(log n) - recursion stack',
      steps: [
        'Base case: single element',
        'Divide array into left and right halves',
        'Recursively find max in left half',
        'Recursively find max in right half',
        'Find max crossing subarray',
        'Return max of three values'
      ]
    }
  ],
  keyPoints: [
    'Kadane\'s is optimal O(n) solution',
    'Local vs global maximum tracking',
    'Greedy decision: extend only if beneficial',
    'Handles all negative numbers correctly',
    'Can be modified to track actual subarray indices',
    'Single pass, constant space'
  ],
  commonMistakes: [
    'Forgetting to handle all-negative arrays',
    'Not initializing with first element',
    'Trying to track indices complicating logic',
    'Using nested loops for O(n²) brute force',
    'Resetting currentSum to 0 instead of taking element'
  ],
  relatedProblems: [
    'Maximum Product Subarray',
    'Maximum Sum Circular Subarray',
    'Longest Turbulent Subarray',
    'Best Time to Buy and Sell Stock'
  ]
};
