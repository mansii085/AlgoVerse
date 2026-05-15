import type { Solution, Notes } from '../../types';

export const richestCustomerWealthSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function maximumWealth(accounts) {
    let maxWealth = 0;
    
    for (const customer of accounts) {
        const wealth = customer.reduce((sum, bank) => sum + bank, 0);
        maxWealth = Math.max(maxWealth, wealth);
    }
    
    return maxWealth;
}`,
    explanation: 'Iterate through each customer, sum their bank accounts, track maximum wealth.'
  },
  {
    language: 'python',
    code: `def maximumWealth(accounts: List[List[int]]) -> int:
    max_wealth = 0
    
    for customer in accounts:
        wealth = sum(customer)
        max_wealth = max(max_wealth, wealth)
    
    return max_wealth`,
    explanation: 'Python sum() function efficiently calculates wealth per customer.'
  },
  {
    language: 'java',
    code: `public int maximumWealth(int[][] accounts) {
    int maxWealth = 0;
    
    for (int[] customer : accounts) {
        int wealth = 0;
        for (int bank : customer) {
            wealth += bank;
        }
        maxWealth = Math.max(maxWealth, wealth);
    }
    
    return maxWealth;
}`,
    explanation: 'Java nested loops to calculate sum and track maximum.'
  },
  {
    language: 'cpp',
    code: `int maximumWealth(vector<vector<int>>& accounts) {
    int maxWealth = 0;
    
    for (const auto& customer : accounts) {
        int wealth = accumulate(customer.begin(), customer.end(), 0);
        maxWealth = max(maxWealth, wealth);
    }
    
    return maxWealth;
}`,
    explanation: 'C++ accumulate() from <numeric> for efficient summation.'
  }
];

export const richestCustomerWealthNotes: Notes = {
  intuition: `Each row represents a customer's wealth across different banks. Sum each row and track the maximum. This is a straightforward array traversal problem testing basic iteration and accumulation.`,
  approaches: [
    {
      title: 'Row-wise Summation',
      description: 'Iterate through each customer (row), sum their banks, track maximum.',
      timeComplexity: 'O(m × n) where m = customers, n = banks',
      spaceComplexity: 'O(1) - only storing max value',
      steps: [
        'Initialize maxWealth to 0',
        'For each customer in accounts',
        'Calculate sum of all bank accounts',
        'Update maxWealth if current sum is greater',
        'Return maxWealth'
      ]
    }
  ],
  keyPoints: [
    'Simple 2D array traversal problem',
    'Sum each row independently',
    'Track maximum across all rows',
    'No need to store intermediate results'
  ],
  commonMistakes: [
    'Forgetting to initialize maxWealth',
    'Not handling empty arrays',
    'Comparing sums incorrectly'
  ],
  relatedProblems: [
    'Maximum Subarray',
    'Product of Array Except Self',
    'Matrix Diagonal Sum'
  ]
};
