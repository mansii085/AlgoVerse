import type { Problem } from '../../types';

export const bestTimeToBuyStock: Problem = {
  id: 'best-time-to-buy-sell-stock',
  title: 'Best Time to Buy and Sell Stock',
  description: 'You are given an array `prices` where `prices[i]` is the price of a given stock on the ith day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.',
  difficulty: 'Easy',
  category: 'Arrays & Hashing',
  tags: ['Array', 'Dynamic Programming'],
  companies: ['Amazon', 'Microsoft', 'Bloomberg', 'Facebook', 'Apple'],
  frequency: 'Very High',
  examples: [
    {
      input: 'prices = [7,1,5,3,6,4]',
      output: '5',
      explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.'
    },
    {
      input: 'prices = [7,6,4,3,1]',
      output: '0',
      explanation: 'No transactions are done and the max profit = 0.'
    }
  ],
  constraints: [
    '1 <= prices.length <= 10^5',
    '0 <= prices[i] <= 10^4'
  ],
  acceptance: '54.1%',
  notes: {
    intuition: 'Keep track of the minimum price seen so far while iterating. For each price, calculate profit if we sell at current price (current - min). Track the maximum profit seen.',
    approaches: [
      {
        title: 'Single Pass (Optimal)',
        description: 'Track minimum price and maximum profit in one pass.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        steps: [
          'Initialize minPrice = infinity, maxProfit = 0',
          'Iterate through prices:',
          '  Update minPrice = min(minPrice, current price)',
          '  Calculate profit = current price - minPrice',
          '  Update maxProfit = max(maxProfit, profit)',
          'Return maxProfit'
        ]
      },
      {
        title: 'Brute Force',
        description: 'Check all pairs of buy and sell days.',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        steps: [
          'Use nested loops',
          'Outer loop: iterate buy days',
          'Inner loop: iterate sell days after buy day',
          'Track maximum profit'
        ]
      }
    ],
    keyPoints: [
      'Must buy before selling (can\'t sell then buy)',
      'Track minimum price encountered so far',
      'Calculate profit at each step: current - minimum',
      'Single pass solution is optimal',
      'Handle case where prices only decrease'
    ],
    commonMistakes: [
      'Trying to find maximum price first (wrong order)',
      'Using two separate passes',
      'Not handling decreasing prices edge case',
      'Returning negative profit instead of 0'
    ],
    relatedProblems: [
      'best-time-to-buy-sell-stock-ii',
      'best-time-to-buy-sell-stock-iii',
      'best-time-to-buy-sell-stock-with-cooldown'
    ]
  },
  solutions: [
    {
      language: 'javascript',
      code: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    
    for (const price of prices) {
        // Update minimum price seen so far
        minPrice = Math.min(minPrice, price);
        
        // Calculate profit if we sell at current price
        const profit = price - minPrice;
        
        // Update maximum profit
        maxProfit = Math.max(maxProfit, profit);
    }
    
    return maxProfit;
}

// Test cases
console.log(maxProfit([7,1,5,3,6,4]));  // 5
console.log(maxProfit([7,6,4,3,1]));    // 0`,
      explanation: 'JavaScript solution tracking minimum price and maximum profit in single pass. Use Math.min/max for clarity.'
    },
    {
      language: 'python',
      code: `def maxProfit(prices: List[int]) -> int:
    """
    Find maximum profit from single buy-sell transaction.
    Time: O(n), Space: O(1)
    """
    min_price = float('inf')
    max_profit = 0
    
    for price in prices:
        # Update minimum price encountered
        min_price = min(min_price, price)
        
        # Calculate profit if selling today
        profit = price - min_price
        
        # Update maximum profit
        max_profit = max(max_profit, profit)
    
    return max_profit

# Test cases
print(maxProfit([7,1,5,3,6,4]))  # 5
print(maxProfit([7,6,4,3,1]))    # 0`,
      explanation: 'Python solution using float(\'inf\') for initial minimum. Clean and readable with built-in min/max functions.'
    },
    {
      language: 'java',
      code: `class Solution {
    /**
     * Find maximum profit from buy-sell transaction
     * Time: O(n), Space: O(1)
     */
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        
        for (int price : prices) {
            // Update minimum price
            minPrice = Math.min(minPrice, price);
            
            // Calculate profit if selling at current price
            int profit = price - minPrice;
            
            // Update maximum profit
            maxProfit = Math.max(maxProfit, profit);
        }
        
        return maxProfit;
    }
}`,
      explanation: 'Java solution using Integer.MAX_VALUE for initialization. Enhanced for-loop for clean iteration.'
    },
    {
      language: 'cpp',
      code: `class Solution {
public:
    /**
     * Find maximum profit from buy-sell transaction
     * Time: O(n), Space: O(1)
     */
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX;
        int maxProfit = 0;
        
        for (int price : prices) {
            // Update minimum price
            minPrice = min(minPrice, price);
            
            // Calculate profit if selling at current price
            int profit = price - minPrice;
            
            // Update maximum profit
            maxProfit = max(maxProfit, profit);
        }
        
        return maxProfit;
    }
};`,
      explanation: 'C++ solution using INT_MAX from <climits>. Range-based for loop for modern C++ style.'
    }
  ]
};
