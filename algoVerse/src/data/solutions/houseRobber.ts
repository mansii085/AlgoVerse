import type { Solution, Notes } from '../../types';

export const houseRobberSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function rob(nums) {
    if (nums.length === 0) return 0;
    if (nums.length === 1) return nums[0];
    
    let prev2 = nums[0];
    let prev1 = Math.max(nums[0], nums[1]);
    
    for (let i = 2; i < nums.length; i++) {
        const current = Math.max(prev1, nums[i] + prev2);
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}`,
    explanation: 'Space-optimized DP: max at i = max(rob i + prev2, skip i = prev1). Only need last 2 values.'
  },
  {
    language: 'python',
    code: `def rob(nums: List[int]) -> int:
    if not nums:
        return 0
    if len(nums) == 1:
        return nums[0]
    
    prev2, prev1 = nums[0], max(nums[0], nums[1])
    
    for i in range(2, len(nums)):
        current = max(prev1, nums[i] + prev2)
        prev2, prev1 = prev1, current
    
    return prev1`,
    explanation: 'Python elegant DP with tuple unpacking.'
  },
  {
    language: 'java',
    code: `public int rob(int[] nums) {
    if (nums.length == 0) return 0;
    if (nums.length == 1) return nums[0];
    
    int prev2 = nums[0];
    int prev1 = Math.max(nums[0], nums[1]);
    
    for (int i = 2; i < nums.length; i++) {
        int current = Math.max(prev1, nums[i] + prev2);
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}`,
    explanation: 'Java O(1) space DP solution.'
  },
  {
    language: 'cpp',
    code: `int rob(vector<int>& nums) {
    if (nums.empty()) return 0;
    if (nums.size() == 1) return nums[0];
    
    int prev2 = nums[0];
    int prev1 = max(nums[0], nums[1]);
    
    for (int i = 2; i < nums.size(); i++) {
        int current = max(prev1, nums[i] + prev2);
        prev2 = prev1;
        prev1 = current;
    }
    
    return prev1;
}`,
    explanation: 'C++ space-efficient dynamic programming.'
  }
];

export const houseRobberNotes: Notes = {
  intuition: `Can't rob adjacent houses. At each house, decide: rob this house + max from 2 houses back, or skip and take max from previous house. dp[i] = max(nums[i] + dp[i-2], dp[i-1]). This is similar to Fibonacci pattern but with max instead of sum. Can optimize space from O(n) to O(1) by keeping only last 2 values.`,
  approaches: [
    {
      title: 'Space-Optimized DP',
      description: 'Keep only last 2 DP values, compute current from them.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Handle edge cases: empty, single house',
        'Initialize prev2 = nums[0], prev1 = max(nums[0], nums[1])',
        'For i from 2 to n-1',
        'Calculate current = max(prev1, nums[i] + prev2)',
        'Update prev2 = prev1, prev1 = current',
        'Return prev1'
      ]
    },
    {
      title: 'DP Array',
      description: 'Use full DP array where dp[i] = max money robbing up to house i.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        'Create dp array of size n',
        'dp[0] = nums[0]',
        'dp[1] = max(nums[0], nums[1])',
        'For i from 2 to n-1: dp[i] = max(dp[i-1], nums[i] + dp[i-2])',
        'Return dp[n-1]'
      ]
    }
  ],
  keyPoints: [
    'Can\'t rob adjacent houses',
    'At each house: rob or skip',
    'dp[i] = max(rob i + dp[i-2], skip i = dp[i-1])',
    'Fibonacci-like pattern with max',
    'Space optimization possible',
    'Base cases: dp[0] = nums[0], dp[1] = max(nums[0], nums[1])',
    'Decision tree becomes DP'
  ],
  commonMistakes: [
    'Not handling edge cases (empty, one house)',
    'Wrong base case for dp[1]',
    'Forgetting max in recurrence',
    'Using O(n) space when O(1) sufficient',
    'Wrong indexing in DP array',
    'Not initializing prev2 and prev1 correctly',
    'Trying greedy (doesn\'t work)'
  ],
  relatedProblems: [
    'House Robber II',
    'House Robber III',
    'Delete and Earn',
    'Paint House'
  ]
};
