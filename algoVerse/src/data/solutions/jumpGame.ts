import type { Solution, Notes } from '../../types';

export const jumpGameSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function canJump(nums) {
    let maxReach = 0;
    
    for (let i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;
        maxReach = Math.max(maxReach, i + nums[i]);
        if (maxReach >= nums.length - 1) return true;
    }
    
    return true;
}`,
    explanation: 'Track maximum reachable index. O(n) time, O(1) space greedy approach'
  },
  {
    language: 'python',
    code: `class Solution:
    def canJump(self, nums: List[int]) -> bool:
        max_reach = 0
        
        for i in range(len(nums)):
            if i > max_reach:
                return False
            max_reach = max(max_reach, i + nums[i])
            if max_reach >= len(nums) - 1:
                return True
        
        return True`,
    explanation: 'Greedy approach tracking furthest reachable position. O(n) time, O(1) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= nums.length - 1) return true;
        }
        
        return true;
    }
}`,
    explanation: 'Single pass greedy solution. O(n) time, O(1) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        int maxReach = 0;
        
        for (int i = 0; i < nums.size(); i++) {
            if (i > maxReach) return false;
            maxReach = max(maxReach, i + nums[i]);
            if (maxReach >= nums.size() - 1) return true;
        }
        
        return true;
    }
};`,
    explanation: 'Greedy maximum reach tracking. O(n) time, O(1) space'
  }
];

export const jumpGameNotes: Notes = {
  intuition: `Track the furthest position reachable. If current position is beyond max reach, can't proceed. If max reach covers last index, we can reach end. Greedy works because we only care if end is reachable, not the path.`,
  
  approaches: [
    {
      title: 'Greedy Maximum Reach',
      description: 'Maintain maximum reachable index, check if last index is reachable',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Initialize maxReach = 0',
        'Iterate through array',
        'If current index > maxReach, return false (unreachable)',
        'Update maxReach = max(maxReach, i + nums[i])',
        'If maxReach >= last index, return true',
        'Single pass, constant space'
      ]
    },
    {
      title: 'Dynamic Programming (Less Efficient)',
      description: 'Build DP table marking reachable positions',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n)',
      steps: [
        'Create boolean array dp where dp[i] = can reach index i',
        'dp[0] = true',
        'For each position i, if dp[i] is true:',
        '  Mark all positions within jump range as reachable',
        'Return dp[n-1]',
        'Slower than greedy approach'
      ]
    }
  ],
  
  keyPoints: [
    'Greedy approach is optimal - no need for DP',
    'Only care about reachability, not specific path',
    'If position unreachable, all further positions also unreachable',
    'Can optimize further by early return when maxReach >= n-1',
    'Works because we can always choose optimal jump at each position',
    'O(1) space makes it better than DP solution'
  ],
  
  commonMistakes: [
    'Using DP when greedy is simpler and more efficient',
    'Not checking if current position is reachable',
    'Forgetting early return when last index reached',
    'Trying to find actual path instead of just checking reachability',
    'Off-by-one errors with last index check'
  ],
  
  relatedProblems: [
    'Jump Game II',
    'Jump Game III',
    'Jump Game IV',
    'Minimum Number of Jumps to Reach Home',
    'Frog Jump'
  ]
};
