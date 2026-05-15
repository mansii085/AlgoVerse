import type { Solution, Notes } from '../../types';

export const coinChangeSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    
    for (let i = 1; i <= amount; i++) {
        for (const coin of coins) {
            if (i >= coin) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    explanation: 'Bottom-up DP: for each amount, try all coins, take minimum. dp[i] = min coins to make amount i.'
  },
  {
    language: 'python',
    code: `def coinChange(coins: List[int], amount: int) -> int:
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    
    for i in range(1, amount + 1):
        for coin in coins:
            if i >= coin:
                dp[i] = min(dp[i], dp[i - coin] + 1)
    
    return dp[amount] if dp[amount] != float('inf') else -1`,
    explanation: 'Python DP with infinity for unreachable amounts.'
  },
  {
    language: 'java',
    code: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1); // Use amount+1 as infinity
    dp[0] = 0;
    
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (i >= coin) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    explanation: 'Java DP using amount+1 as infinity (impossible to use more than amount coins).'
  },
  {
    language: 'cpp',
    code: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (i >= coin) {
                dp[i] = min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    explanation: 'C++ efficient DP with vector initialization.'
  }
];

export const coinChangeNotes: Notes = {
  intuition: `Classic unbounded knapsack DP. For each amount, we can use any coin (if amount >= coin value). The answer for amount i is the minimum of using each coin + answer for remaining amount (i - coin). dp[i] = min(dp[i - coin] + 1) for all valid coins. Base case: dp[0] = 0 (no coins needed for amount 0).`,
  approaches: [
    {
      title: 'Bottom-Up DP',
      description: 'Build up from amount 0, trying all coins for each amount.',
      timeComplexity: 'O(amount × n) where n = number of coins',
      spaceComplexity: 'O(amount) for DP array',
      steps: [
        'Create dp array of size amount+1, fill with infinity',
        'Set dp[0] = 0 (base case)',
        'For each amount i from 1 to amount',
        'Try each coin: if i >= coin',
        'Update dp[i] = min(dp[i], dp[i-coin] + 1)',
        'Return dp[amount] if valid, else -1'
      ]
    },
    {
      title: 'BFS Shortest Path',
      description: 'Treat as graph: each amount is node, coins are edges. BFS finds shortest path.',
      timeComplexity: 'O(amount × n)',
      spaceComplexity: 'O(amount) for queue',
      steps: [
        'Start BFS from amount, trying to reach 0',
        'For each amount, try subtracting each coin',
        'Track visited to avoid cycles',
        'Return steps when reach 0',
        'Return -1 if impossible'
      ]
    }
  ],
  keyPoints: [
    'Unbounded knapsack: can use each coin unlimited times',
    'DP recurrence: dp[i] = min(dp[i-coin] + 1) for all coins',
    'Base case: dp[0] = 0',
    'Use infinity for impossible amounts',
    'Bottom-up avoids recursion overhead',
    'Greedy doesn\'t work (counterexample: coins=[1,3,4], amount=6)'
  ],
  commonMistakes: [
    'Using greedy approach (always fails)',
    'Not initializing dp with infinity',
    'Forgetting base case dp[0]=0',
    'Off-by-one in array size',
    'Not checking if coin <= amount before using',
    'Returning infinity instead of -1',
    'Trying to optimize space (need all previous amounts)'
  ],
  relatedProblems: [
    'Coin Change II',
    'Perfect Squares',
    'Minimum Cost For Tickets',
    'Minimum Jumps to Reach Home'
  ]
};
