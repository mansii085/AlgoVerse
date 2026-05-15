import type { Solution, Notes } from '../../types';

export const trappingRainWaterSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function trap(height) {
    if (height.length === 0) return 0;
    
    let left = 0, right = height.length - 1;
    let leftMax = 0, rightMax = 0;
    let water = 0;
    
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                water += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                water += rightMax - height[right];
            }
            right--;
        }
    }
    
    return water;
}`,
    explanation: 'Two-pointer approach tracking max heights from both sides. Water trapped is min(leftMax, rightMax) - current height.'
  },
  {
    language: 'python',
    code: `def trap(height: List[int]) -> int:
    if not height:
        return 0
    
    left, right = 0, len(height) - 1
    left_max, right_max = 0, 0
    water = 0
    
    while left < right:
        if height[left] < height[right]:
            if height[left] >= left_max:
                left_max = height[left]
            else:
                water += left_max - height[left]
            left += 1
        else:
            if height[right] >= right_max:
                right_max = height[right]
            else:
                water += right_max - height[right]
            right -= 1
    
    return water`,
    explanation: 'Python two-pointer solution. Efficiently computes trapped water with O(1) space.'
  },
  {
    language: 'java',
    code: `public int trap(int[] height) {
    if (height.length == 0) return 0;
    
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0;
    int water = 0;
    
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                water += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                water += rightMax - height[right];
            }
            right--;
        }
    }
    
    return water;
}`,
    explanation: 'Java implementation with two pointers. Maintains max heights from both ends.'
  },
  {
    language: 'cpp',
    code: `int trap(vector<int>& height) {
    if (height.empty()) return 0;
    
    int left = 0, right = height.size() - 1;
    int leftMax = 0, rightMax = 0;
    int water = 0;
    
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                water += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                water += rightMax - height[right];
            }
            right--;
        }
    }
    
    return water;
}`,
    explanation: 'C++ optimal solution. Uses two pointers to compute water in single pass.'
  }
];

export const trappingRainWaterNotes: Notes = {
  intuition: `Water trapped at any position depends on the minimum of maximum heights to its left and right. We can use two pointers starting from both ends. At each step, we know the water trapped is determined by the smaller of the two maximum heights we've seen so far. This allows us to calculate water in O(n) time with O(1) space.`,
  approaches: [
    {
      title: 'Two Pointer Approach',
      description: 'Use two pointers from both ends. Track max heights. Water at position = min(leftMax, rightMax) - height.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        'Initialize left and right pointers at ends',
        'Track leftMax and rightMax heights seen so far',
        'Move pointer with smaller height',
        'If current height < max for that side, add trapped water',
        'Update max if current height is higher',
        'Continue until pointers meet'
      ]
    },
    {
      title: 'Dynamic Programming',
      description: 'Pre-compute max heights to left and right for each position. Then calculate water.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) for storing max arrays',
      steps: [
        'Create leftMax array: max height to left of each position',
        'Create rightMax array: max height to right of each position',
        'For each position, water = min(leftMax, rightMax) - height',
        'Sum all water values'
      ]
    },
    {
      title: 'Stack Based',
      description: 'Use stack to find boundaries. Calculate water when we find taller bar.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) for stack',
      steps: [
        'Maintain stack of indices',
        'When we find bar taller than stack top, pop and calculate water',
        'Water width is between current and new top',
        'Water height is min of boundaries minus popped height',
        'Continue until stack empty or no taller bar'
      ]
    }
  ],
  keyPoints: [
    'Water level at position determined by surrounding walls',
    'Two-pointer is most space-efficient approach',
    'Always move pointer with smaller max height',
    'No water can be trapped at edges',
    'Key insight: we only need min(leftMax, rightMax) not both'
  ],
  commonMistakes: [
    'Not handling empty array or single element',
    'Forgetting to update max heights',
    'Moving wrong pointer (should move one with smaller max)',
    'Trying to calculate water before finding boundaries',
    'Not considering that edges cannot trap water',
    'Overcomplaining with 3 passes when 1 pass is sufficient'
  ],
  relatedProblems: [
    'Container With Most Water',
    'Product of Array Except Self',
    'Largest Rectangle in Histogram',
    'Max Consecutive Ones III'
  ]
};
