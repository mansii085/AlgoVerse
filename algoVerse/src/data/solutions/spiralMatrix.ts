import type { Solution, Notes } from '../../types';

export const spiralMatrixSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function spiralOrder(matrix) {
    const result = [];
    if (!matrix.length) return result;
    
    let top = 0, bottom = matrix.length - 1;
    let left = 0, right = matrix[0].length - 1;
    
    while (top <= bottom && left <= right) {
        // Traverse right
        for (let i = left; i <= right; i++) {
            result.push(matrix[top][i]);
        }
        top++;
        
        // Traverse down
        for (let i = top; i <= bottom; i++) {
            result.push(matrix[i][right]);
        }
        right--;
        
        // Traverse left (if still valid)
        if (top <= bottom) {
            for (let i = right; i >= left; i--) {
                result.push(matrix[bottom][i]);
            }
            bottom--;
        }
        
        // Traverse up (if still valid)
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                result.push(matrix[i][left]);
            }
            left++;
        }
    }
    
    return result;
}`,
    explanation: 'Four-pointer approach: traverse boundaries in spiral order, shrinking boundaries after each direction.'
  },
  {
    language: 'python',
    code: `def spiralOrder(matrix: List[List[int]]) -> List[int]:
    result = []
    if not matrix:
        return result
    
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    
    while top <= bottom and left <= right:
        # Traverse right
        for i in range(left, right + 1):
            result.append(matrix[top][i])
        top += 1
        
        # Traverse down
        for i in range(top, bottom + 1):
            result.append(matrix[i][right])
        right -= 1
        
        # Traverse left (if still valid)
        if top <= bottom:
            for i in range(right, left - 1, -1):
                result.append(matrix[bottom][i])
            bottom -= 1
        
        # Traverse up (if still valid)
        if left <= right:
            for i in range(bottom, top - 1, -1):
                result.append(matrix[i][left])
            left += 1
    
    return result`,
    explanation: 'Python layer-by-layer spiral traversal with boundary management.'
  },
  {
    language: 'java',
    code: `public List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    if (matrix.length == 0) return result;
    
    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;
    
    while (top <= bottom && left <= right) {
        // Traverse right
        for (int i = left; i <= right; i++) {
            result.add(matrix[top][i]);
        }
        top++;
        
        // Traverse down
        for (int i = top; i <= bottom; i++) {
            result.add(matrix[i][right]);
        }
        right--;
        
        // Traverse left (if still valid)
        if (top <= bottom) {
            for (int i = right; i >= left; i--) {
                result.add(matrix[bottom][i]);
            }
            bottom--;
        }
        
        // Traverse up (if still valid)
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {
                result.add(matrix[i][left]);
            }
            left++;
        }
    }
    
    return result;
}`,
    explanation: 'Java implementation with ArrayList for dynamic result building.'
  },
  {
    language: 'cpp',
    code: `vector<int> spiralOrder(vector<vector<int>>& matrix) {
    vector<int> result;
    if (matrix.empty()) return result;
    
    int top = 0, bottom = matrix.size() - 1;
    int left = 0, right = matrix[0].size() - 1;
    
    while (top <= bottom && left <= right) {
        // Traverse right
        for (int i = left; i <= right; i++) {
            result.push_back(matrix[top][i]);
        }
        top++;
        
        // Traverse down
        for (int i = top; i <= bottom; i++) {
            result.push_back(matrix[i][right]);
        }
        right--;
        
        // Traverse left (if still valid)
        if (top <= bottom) {
            for (int i = right; i >= left; i--) {
                result.push_back(matrix[bottom][i]);
            }
            bottom--;
        }
        
        // Traverse up (if still valid)
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {
                result.push_back(matrix[i][left]);
            }
            left++;
        }
    }
    
    return result;
}`,
    explanation: 'C++ spiral traversal with vector for efficient element storage.'
  }
];

export const spiralMatrixNotes: Notes = {
  intuition: `Traverse matrix in spiral order: right → down → left → up, then repeat for inner layers. Use four boundaries (top, bottom, left, right) that shrink after each direction. Critical: check if boundaries still valid before left/up traversal to avoid duplicate elements in single-row/column matrices.`,
  approaches: [
    {
      title: 'Layer-by-Layer Simulation',
      description: 'Use four pointers to track boundaries, traverse each direction, shrink boundaries.',
      timeComplexity: 'O(m × n) - visit each element once',
      spaceComplexity: 'O(1) - excluding output array',
      steps: [
        'Initialize four boundaries: top=0, bottom=m-1, left=0, right=n-1',
        'While boundaries valid (top <= bottom && left <= right)',
        'Traverse right: left to right on top row, then top++',
        'Traverse down: top to bottom on right column, then right--',
        'If top <= bottom, traverse left on bottom row, then bottom--',
        'If left <= right, traverse up on left column, then left++',
        'Return result array'
      ]
    }
  ],
  keyPoints: [
    'Four boundaries track current layer',
    'Check boundary validity before left/up to avoid duplicates',
    'Each direction followed by boundary update',
    'Handle single row/column edge cases',
    'Process outer layer, then move inward',
    'Total elements = m × n, all visited once'
  ],
  commonMistakes: [
    'Not checking boundaries before left/up traversal',
    'Processing duplicates in single-row/column matrices',
    'Incorrect boundary updates',
    'Off-by-one errors in loop ranges',
    'Not handling empty matrix',
    'Wrong order of boundary checks'
  ],
  relatedProblems: [
    'Spiral Matrix II',
    'Spiral Matrix III',
    'Matrix Diagonal Sum',
    'Rotate Image'
  ]
};
