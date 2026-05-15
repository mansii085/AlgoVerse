import type { Solution, Notes } from '../../types';

export const longestIncreasingSubsequenceSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function lengthOfLIS(nums) {
    const n = nums.length;
    const dp = new Array(n).fill(1);
    
    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }
    
    return Math.max(...dp);
}

// Optimized O(n log n) solution
function lengthOfLISOptimal(nums) {
    const tails = [];
    
    for (const num of nums) {
        let left = 0, right = tails.length;
        
        // Binary search for insertion position
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        
        if (left === tails.length) {
            tails.push(num);
        } else {
            tails[left] = num;
        }
    }
    
    return tails.length;
}`,
    explanation: 'DP O(n²): dp[i] = length of LIS ending at i. Optimal: maintain array of smallest tail for each length.'
  },
  {
    language: 'python',
    code: `def lengthOfLIS(nums: List[int]) -> int:
    n = len(nums)
    dp = [1] * n
    
    for i in range(1, n):
        for j in range(i):
            if nums[i] > nums[j]:
                dp[i] = max(dp[i], dp[j] + 1)
    
    return max(dp)

# Optimized O(n log n)
def lengthOfLISOptimal(nums: List[int]) -> int:
    from bisect import bisect_left
    
    tails = []
    
    for num in nums:
        pos = bisect_left(tails, num)
        if pos == len(tails):
            tails.append(num)
        else:
            tails[pos] = num
    
    return len(tails)`,
    explanation: 'Python with bisect for O(n log n) binary search solution.'
  },
  {
    language: 'java',
    code: `public int lengthOfLIS(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }
    
    return Arrays.stream(dp).max().getAsInt();
}

// Optimized O(n log n)
public int lengthOfLISOptimal(int[] nums) {
    List<Integer> tails = new ArrayList<>();
    
    for (int num : nums) {
        int pos = Collections.binarySearch(tails, num);
        if (pos < 0) pos = -(pos + 1);
        
        if (pos == tails.size()) {
            tails.add(num);
        } else {
            tails.set(pos, num);
        }
    }
    
    return tails.size();
}`,
    explanation: 'Java with Collections.binarySearch for optimized solution.'
  },
  {
    language: 'cpp',
    code: `int lengthOfLIS(vector<int>& nums) {
    int n = nums.size();
    vector<int> dp(n, 1);
    
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = max(dp[i], dp[j] + 1);
            }
        }
    }
    
    return *max_element(dp.begin(), dp.end());
}

// Optimized O(n log n)
int lengthOfLISOptimal(vector<int>& nums) {
    vector<int> tails;
    
    for (int num : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), num);
        
        if (it == tails.end()) {
            tails.push_back(num);
        } else {
            *it = num;
        }
    }
    
    return tails.size();
}`,
    explanation: 'C++ using STL lower_bound for efficient binary search.'
  }
];

export const longestIncreasingSubsequenceNotes: Notes = {
  intuition: `LIS is about finding the longest strictly increasing subsequence. O(n²) DP: for each position i, check all previous positions j where nums[j] < nums[i], take max length + 1. O(n log n): maintain array where tails[i] = smallest tail element of LIS with length i+1. For each number, binary search its position and update (either extend LIS or replace to keep tails minimal).`,
  approaches: [
    {
      title: 'Dynamic Programming O(n²)',
      description: 'dp[i] = length of LIS ending at index i. Check all previous elements.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(n) for DP array',
      steps: [
        'Initialize dp array with all 1s',
        'For each position i from 1 to n-1',
        'For each previous position j from 0 to i-1',
        'If nums[i] > nums[j], dp[i] = max(dp[i], dp[j] + 1)',
        'Return maximum value in dp array'
      ]
    },
    {
      title: 'Binary Search + DP O(n log n)',
      description: 'Maintain tails array where tails[i] = smallest tail of LIS length i+1.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n) for tails array',
      steps: [
        'Initialize empty tails array',
        'For each number in nums',
        'Binary search position in tails where num fits',
        'If position == length, append (extending LIS)',
        'Else replace tails[pos] with num (keeping smallest tail)',
        'Return length of tails array'
      ]
    }
  ],
  keyPoints: [
    'LIS is about strictly increasing subsequence (not subarray)',
    'O(n²) DP is straightforward but slow for large n',
    'O(n log n) uses clever observation: keep smallest tails',
    'Tails array represents possible LIS endings',
    'Binary search finds correct position to maintain sorted tails',
    'Replacing keeps potential for longer sequences',
    'Final tails array length = LIS length (not actual LIS)'
  ],
  commonMistakes: [
    'Confusing subsequence with subarray (contiguous)',
    'Allowing equal elements (problem asks strictly increasing)',
    'Not initializing dp with 1',
    'In optimal solution, thinking tails is actual LIS',
    'Wrong binary search (need lower_bound)',
    'Not understanding why replacing works',
    'Off-by-one in binary search implementation'
  ],
  relatedProblems: [
    'Longest Increasing Path in Matrix',
    'Russian Doll Envelopes',
    'Largest Divisible Subset',
    'Maximum Length of Pair Chain'
  ]
};
