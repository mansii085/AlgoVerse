import type { Solution, Notes } from '../../types';

export const rottingOrangesSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function orangesRotting(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const queue = [];
    let freshCount = 0;
    
    // Find all rotten oranges and count fresh
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) {
                queue.push([r, c, 0]); // [row, col, time]
            } else if (grid[r][c] === 1) {
                freshCount++;
            }
        }
    }
    
    if (freshCount === 0) return 0;
    
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    let maxTime = 0;
    
    // BFS from all rotten oranges
    while (queue.length > 0) {
        const [r, c, time] = queue.shift();
        
        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;
            
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                grid[nr][nc] = 2; // Make rotten
                freshCount--;
                maxTime = Math.max(maxTime, time + 1);
                queue.push([nr, nc, time + 1]);
            }
        }
    }
    
    return freshCount === 0 ? maxTime : -1;
}`,
    explanation: 'Multi-source BFS: start from all rotten oranges simultaneously, spread rot level by level.'
  },
  {
    language: 'python',
    code: `def orangesRotting(grid: List[List[int]]) -> int:
    from collections import deque
    
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh_count = 0
    
    # Find rotten oranges and count fresh
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c, 0))
            elif grid[r][c] == 1:
                fresh_count += 1
    
    if fresh_count == 0:
        return 0
    
    directions = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    max_time = 0
    
    while queue:
        r, c, time = queue.popleft()
        
        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2
                fresh_count -= 1
                max_time = max(max_time, time + 1)
                queue.append((nr, nc, time + 1))
    
    return max_time if fresh_count == 0 else -1`,
    explanation: 'Python BFS with deque for efficient multi-source traversal.'
  },
  {
    language: 'java',
    code: `public int orangesRotting(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    Queue<int[]> queue = new LinkedList<>();
    int freshCount = 0;
    
    // Initialize queue and count fresh
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) {
                queue.offer(new int[]{r, c, 0});
            } else if (grid[r][c] == 1) {
                freshCount++;
            }
        }
    }
    
    if (freshCount == 0) return 0;
    
    int[][] directions = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
    int maxTime = 0;
    
    while (!queue.isEmpty()) {
        int[] curr = queue.poll();
        int r = curr[0], c = curr[1], time = curr[2];
        
        for (int[] dir : directions) {
            int nr = r + dir[0];
            int nc = c + dir[1];
            
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                grid[nr][nc] = 2;
                freshCount--;
                maxTime = Math.max(maxTime, time + 1);
                queue.offer(new int[]{nr, nc, time + 1});
            }
        }
    }
    
    return freshCount == 0 ? maxTime : -1;
}`,
    explanation: 'Java BFS with Queue for level-order rot spreading.'
  },
  {
    language: 'cpp',
    code: `int orangesRotting(vector<vector<int>>& grid) {
    int rows = grid.size();
    int cols = grid[0].size();
    queue<tuple<int, int, int>> q; // row, col, time
    int freshCount = 0;
    
    // Initialize
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) {
                q.push({r, c, 0});
            } else if (grid[r][c] == 1) {
                freshCount++;
            }
        }
    }
    
    if (freshCount == 0) return 0;
    
    vector<pair<int, int>> directions = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
    int maxTime = 0;
    
    while (!q.empty()) {
        auto [r, c, time] = q.front();
        q.pop();
        
        for (auto [dr, dc] : directions) {
            int nr = r + dr;
            int nc = c + dc;
            
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                grid[nr][nc] = 2;
                freshCount--;
                maxTime = max(maxTime, time + 1);
                q.push({nr, nc, time + 1});
            }
        }
    }
    
    return freshCount == 0 ? maxTime : -1;
}`,
    explanation: 'C++ structured bindings with tuple for clean BFS.'
  }
];

export const rottingOrangesNotes: Notes = {
  intuition: `Multi-source BFS problem. All rotten oranges start spreading simultaneously (not one by one). Each minute, rot spreads to 4-directionally adjacent fresh oranges. Use BFS: queue initially contains all rotten oranges with time=0. Process level by level, each level = 1 minute. Track time and fresh count. If fresh count becomes 0, return time, else -1.`,
  approaches: [
    {
      title: 'Multi-Source BFS',
      description: 'Start BFS from all rotten oranges simultaneously, track time.',
      timeComplexity: 'O(rows × cols) - visit each cell once',
      spaceComplexity: 'O(rows × cols) - worst case queue size',
      steps: [
        'Initialize queue with all rotten oranges (row, col, 0)',
        'Count all fresh oranges',
        'If no fresh oranges, return 0',
        'BFS: for each cell in queue',
        'Check 4 neighbors',
        'If neighbor is fresh, make it rotten',
        'Add to queue with time+1',
        'Decrement fresh count, update max time',
        'Return max time if fresh count is 0, else -1'
      ]
    }
  ],
  keyPoints: [
    'Multi-source BFS (all rotten start together)',
    'Rot spreads simultaneously, not sequentially',
    'Each BFS level = 1 minute',
    'Track fresh count to detect impossible cases',
    'Modify grid in-place to mark visited',
    'Queue stores (row, col, time)',
    '4-directional neighbors only',
    'Return -1 if any fresh orange unreachable'
  ],
  commonMistakes: [
    'Processing rotten oranges one by one (wrong)',
    'Not handling case where no fresh oranges initially',
    'Forgetting to track time',
    'Not checking all 4 directions',
    'Not marking visited (causes infinite loop)',
    'Using DFS instead of BFS (wrong timing)',
    'Not checking if all fresh oranges rotted',
    'Wrong boundary checks'
  ],
  relatedProblems: [
    'Walls and Gates',
    '01 Matrix',
    'As Far from Land as Possible',
    'Shortest Path in Binary Matrix'
  ]
};
