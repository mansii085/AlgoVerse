import type { Solution, Notes } from '../../types';

export const numberOfIslandsSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function numIslands(grid) {
    if (!grid.length) return 0;
    
    const rows = grid.length;
    const cols = grid[0].length;
    let count = 0;
    
    const dfs = (r, c) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== '1') {
            return;
        }
        
        grid[r][c] = '0'; // Mark as visited
        
        // Explore all 4 directions
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    };
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                count++;
                dfs(r, c); // Sink the island
            }
        }
    }
    
    return count;
}`,
    explanation: 'DFS to explore each island. For each unvisited land, increment count and sink entire island.'
  },
  {
    language: 'python',
    code: `def numIslands(grid: List[List[str]]) -> int:
    if not grid:
        return 0
    
    rows, cols = len(grid), len(grid[0])
    count = 0
    
    def dfs(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != '1':
            return
        
        grid[r][c] = '0'  # Mark visited
        
        # Explore 4 directions
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)
    
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    
    return count`,
    explanation: 'Python DFS grid traversal with island sinking.'
  },
  {
    language: 'java',
    code: `public int numIslands(char[][] grid) {
    if (grid == null || grid.length == 0) return 0;
    
    int rows = grid.length;
    int cols = grid[0].length;
    int count = 0;
    
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == '1') {
                count++;
                dfs(grid, r, c);
            }
        }
    }
    
    return count;
}

private void dfs(char[][] grid, int r, int c) {
    int rows = grid.length;
    int cols = grid[0].length;
    
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
        return;
    }
    
    grid[r][c] = '0';
    
    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}`,
    explanation: 'Java DFS with helper method for recursion.'
  },
  {
    language: 'cpp',
    code: `int numIslands(vector<vector<char>>& grid) {
    if (grid.empty()) return 0;
    
    int rows = grid.size();
    int cols = grid[0].size();
    int count = 0;
    
    function<void(int, int)> dfs = [&](int r, int c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
            return;
        }
        
        grid[r][c] = '0';
        
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    };
    
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == '1') {
                count++;
                dfs(r, c);
            }
        }
    }
    
    return count;
}`,
    explanation: 'C++ lambda DFS for clean island counting.'
  }
];

export const numberOfIslandsNotes: Notes = {
  intuition: `Each island is a connected component of '1's. Use DFS or BFS to explore each island. When we find unvisited land ('1'), increment island count and "sink" the entire island by marking all connected land as water ('0'). This prevents counting same island multiple times. Iterate through entire grid, count how many times we start a new DFS.`,
  approaches: [
    {
      title: 'DFS (Optimal)',
      description: 'For each unvisited land, increment count and DFS to mark entire island.',
      timeComplexity: 'O(rows × cols) - visit each cell at most once',
      spaceComplexity: 'O(rows × cols) - worst case recursion stack',
      steps: [
        'Iterate through each cell in grid',
        'If cell is land (\'1\'), increment island count',
        'Start DFS from this cell',
        'In DFS: mark current cell as water (\'0\')',
        'Recursively explore 4 neighbors',
        'Base case: out of bounds or water',
        'Return total count'
      ]
    },
    {
      title: 'BFS',
      description: 'Use queue instead of recursion for island exploration.',
      timeComplexity: 'O(rows × cols)',
      spaceComplexity: 'O(min(rows, cols)) - queue size',
      steps: [
        'Same outer loop',
        'When find land, start BFS with queue',
        'Add current cell to queue',
        'While queue not empty',
        'Pop cell, mark as water',
        'Add unvisited land neighbors to queue'
      ]
    },
    {
      title: 'Union-Find',
      description: 'Use disjoint set to group connected lands.',
      timeComplexity: 'O(rows × cols × α(n)) - α is inverse Ackermann',
      spaceComplexity: 'O(rows × cols)',
      steps: [
        'Create union-find structure',
        'For each land cell, union with adjacent lands',
        'Count number of distinct components'
      ]
    }
  ],
  keyPoints: [
    'Connected component problem',
    'DFS/BFS to explore each island',
    'Mark visited by changing \'1\' to \'0\'',
    'Count = number of DFS/BFS starts',
    ' 4-directional connectivity',
    'Modify grid in-place to save space',
    'Each cell visited exactly once'
  ],
  commonMistakes: [
    'Not marking cells as visited (infinite loop)',
    'Counting cells instead of islands',
    'Wrong boundary checks',
    'Checking 8 directions instead of 4',
    'Not handling empty grid',
    'Using extra visited array (unnecessary)',
    'Off-by-one in grid dimensions',
    'Not checking if cell is \'1\' in DFS'
  ],
  relatedProblems: [
    'Number of Islands II',
    'Max Area of Island',
    'Number of Closed Islands',
    'Number of Distinct Islands'
  ]
};
