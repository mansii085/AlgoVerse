import type { Solution, Notes } from '../../types';

export const partitionEqualSubsetSumSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function canPartition(nums) {
    const sum = nums.reduce((a, b) => a + b, 0);
    if (sum % 2 !== 0) return false;
    
    const target = sum / 2;
    const dp = new Array(target + 1).fill(false);
    dp[0] = true;
    
    for (const num of nums) {
        for (let j = target; j >= num; j--) {
            dp[j] = dp[j] || dp[j - num];
        }
    }
    
    return dp[target];
}`,
    explanation: '0/1 knapsack with space optimization. O(n*sum) time, O(sum) space'
  },
  {
    language: 'python',
    code: `class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        total = sum(nums)
        if total % 2 != 0:
            return False
        
        target = total // 2
        dp = [False] * (target + 1)
        dp[0] = True
        
        for num in nums:
            for j in range(target, num - 1, -1):
                dp[j] = dp[j] or dp[j - num]
        
        return dp[target]`,
    explanation: 'Dynamic programming subset sum. O(n*sum) time, O(sum) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public boolean canPartition(int[] nums) {
        int sum = 0;
        for (int num : nums) sum += num;
        if (sum % 2 != 0) return false;
        
        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        
        for (int num : nums) {
            for (int j = target; j >= num; j--) {
                dp[j] = dp[j] || dp[j - num];
            }
        }
        
        return dp[target];
    }
}`,
    explanation: '1D DP array with backward iteration. O(n*sum) time, O(sum) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int sum = accumulate(nums.begin(), nums.end(), 0);
        if (sum % 2 != 0) return false;
        
        int target = sum / 2;
        vector<bool> dp(target + 1, false);
        dp[0] = true;
        
        for (int num : nums) {
            for (int j = target; j >= num; j--) {
                dp[j] = dp[j] || dp[j - num];
            }
        }
        
        return dp[target];
    }
};`,
    explanation: 'Space-optimized DP. O(n*sum) time, O(sum) space'
  }
];

export const partitionEqualSubsetSumNotes: Notes = {
  intuition: `If we can partition into equal subsets, each subset must sum to total/2. This becomes: can we find subset summing to target? Classic 0/1 knapsack problem - each number used once.`,
  
  approaches: [
    {
      title: 'Dynamic Programming (Space Optimized)',
      description: '1D DP array tracking achievable sums',
      timeComplexity: 'O(n * sum)',
      spaceComplexity: 'O(sum)',
      steps: [
        'If total sum is odd, return false immediately',
        'Target = total / 2',
        'Create dp array where dp[i] = can we make sum i',
        'Initialize dp[0] = true (sum 0 is always possible)',
        'For each number, iterate backwards from target to num',
        'Backwards prevents using same number twice',
        'dp[j] = dp[j] OR dp[j - num]',
        'Return dp[target]'
      ]
    },
    {
      title: '2D DP (Less Space Efficient)',
      description: 'Traditional 0/1 knapsack with 2D table',
      timeComplexity: 'O(n * sum)',
      spaceComplexity: 'O(n * sum)',
      steps: [
        'dp[i][j] = can we make sum j using first i numbers',
        'Base: dp[i][0] = true for all i',
        'Transition: dp[i][j] = dp[i-1][j] OR dp[i-1][j-nums[i-1]]',
        'First part: don\'t use current number',
        'Second part: use current number',
        'Return dp[n][target]',
        'Can optimize to 1D array'
      ]
    }
  ],
  
  keyPoints: [
    'Equal partition means both subsets sum to total/2',
    'Odd total sum makes equal partition impossible',
    'This is 0/1 knapsack - each element used once or not at all',
    'Iterate backwards to avoid using element multiple times',
    'Early termination when dp[target] becomes true',
    'Space can be reduced from O(n*sum) to O(sum)',
    'Time complexity depends on sum value, not ideal for huge sums'
  ],
  
  commonMistakes: [
    'Iterating forward instead of backward (allows reuse)',
    'Not checking if sum is odd first',
    'Not handling negative numbers (though not in this problem)',
    'Using element more than once',
    'Forgetting dp[0] = true initialization'
  ],
  
  relatedProblems: [
    'Target Sum',
    'Last Stone Weight II',
    'Partition to K Equal Sum Subsets',
    '0/1 Knapsack',
    'Subset Sum Problem'
  ]
};
