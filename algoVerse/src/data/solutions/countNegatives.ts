import type { Solution, Notes } from '../../types';

export const countNegativesSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function countNegatives(grid) {
    const m = grid.length, n = grid[0].length;
    let count = 0;
    let row = 0, col = n - 1;
    
    // Start from top-right corner
    while (row < m && col >= 0) {
        if (grid[row][col] < 0) {
            // All elements below in this column are negative
            count += m - row;
            col--;
        } else {
            row++;
        }
    }
    
    return count;
}`,
    explanation: 'Staircase search from top-right. Exploit sorted property for O(m+n) solution.'
  },
  {
    language: 'python',
    code: `def countNegatives(grid: List[List[int]]) -> int:
    m, n = len(grid), len(grid[0])
    count = 0
    row, col = 0, n - 1
    
    # Start from top-right corner
    while row < m and col >= 0:
        if grid[row][col] < 0:
            # All elements below in this column are negative
            count += m - row
            col -= 1
        else:
            row += 1
    
    return count`,
    explanation: 'Python implementation using staircase search pattern.'
  },
  {
    language: 'java',
    code: `public int countNegatives(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int count = 0;
    int row = 0, col = n - 1;
    
    // Start from top-right corner
    while (row < m && col >= 0) {
        if (grid[row][col] < 0) {
            // All elements below in this column are negative
            count += m - row;
            col--;
        } else {
            row++;
        }
    }
    
    return count;
}`,
    explanation: 'Java staircase search exploiting sorted rows and columns.'
  },
  {
    language: 'cpp',
    code: `int countNegatives(vector<vector<int>>& grid) {
    int m = grid.size(), n = grid[0].size();
    int count = 0;
    int row = 0, col = n - 1;
    
    // Start from top-right corner
    while (row < m && col >= 0) {
        if (grid[row][col] < 0) {
            // All elements below in this column are negative
            count += m - row;
            col--;
        } else {
            row++;
        }
    }
    
    return count;
}`,
    explanation: 'C++ efficient staircase algorithm for sorted matrix.'
  }
];

export const countNegativesNotes: Notes = {
  intuition: `Matrix is sorted in decreasing order both row-wise and column-wise. Start from top-right corner where we can make binary decisions: if negative, all elements below are negative (move left); if positive, move down. This "staircase search" achieves O(m+n) instead of O(m×n).`,
  approaches: [
    {
      title: 'Staircase Search',
      description: 'Start from top-right. Move left if negative (count column), move down if positive.',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Start at top-right corner (row=0, col=n-1)',
        'If current element is negative, all elements below are negative',
        'Count m-row elements and move left (col--)',
        'If current element is non-negative, move down (row++)',
        'Continue until out of bounds',
        'Return total count'
      ]
    },
    {
      title: 'Binary Search per Row',
      description: 'For each row, binary search to find first negative number.',
      timeComplexity: 'O(m log n)',
      spaceComplexity: 'O(1)',
      steps: [
        'For each row',
        'Binary search to find first negative index',
        'Count negatives from that index to end',
        'Sum counts from all rows'
      ]
    }
  ],
  keyPoints: [
    'Exploit sorted property - both rows and columns decreasing',
    'Staircase search is optimal O(m+n)',
    'Start from corners where you can make binary decisions',
    'Each step eliminates either a row or column',
    'No need to examine all elements'
  ],
  commonMistakes: [
    'Starting from wrong corner (top-left won\'t work)',
    'Not exploiting sorted property (brute force O(m×n))',
    'Incorrect counting when finding negative',
    'Off-by-one errors in count calculation'
  ],
  relatedProblems: [
    'Search a 2D Matrix',
    'Search a 2D Matrix II',
    'Kth Smallest Element in Sorted Matrix',
    'Count Negative Numbers in a Matrix'
  ]
};
