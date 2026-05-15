import type { Solution, Notes } from '../../types';

export const containerWithMostWaterSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function maxArea(height) {
    let maxArea = 0;
    let left = 0, right = height.length - 1;
    
    while (left < right) {
        const width = right - left;
        const h = Math.min(height[left], height[right]);
        maxArea = Math.max(maxArea, width * h);
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
    explanation: 'Two pointers from ends. Move the pointer with smaller height to potentially find larger area.'
  },
  {
    language: 'python',
    code: `def maxArea(height: List[int]) -> int:
    max_area = 0
    left, right = 0, len(height) - 1
    
    while left < right:
        width = right - left
        h = min(height[left], height[right])
        max_area = max(max_area, width * h)
        
        # Move pointer with smaller height
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    
    return max_area`,
    explanation: 'Greedy two-pointer approach maximizing area by moving shorter line.'
  },
  {
    language: 'java',
    code: `public int maxArea(int[] height) {
    int maxArea = 0;
    int left = 0, right = height.length - 1;
    
    while (left < right) {
        int width = right - left;
        int h = Math.min(height[left], height[right]);
        maxArea = Math.max(maxArea, width * h);
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
    explanation: 'Java two-pointer solution with greedy strategy.'
  },
  {
    language: 'cpp',
    code: `int maxArea(vector<int>& height) {
    int maxArea = 0;
    int left = 0, right = height.size() - 1;
    
    while (left < right) {
        int width = right - left;
        int h = min(height[left], height[right]);
        maxArea = max(maxArea, width * h);
        
        // Move pointer with smaller height
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxArea;
}`,
    explanation: 'C++ efficient two-pointer greedy algorithm.'
  }
];

export const containerWithMostWaterNotes: Notes = {
  intuition: `Area = width × min(heights). Start with widest container (maximum width). To increase area, we must find taller lines. Always move the pointer with shorter height because moving taller one can only decrease area (width decreases and height can't increase beyond min).`,
  approaches: [
    {
      title: 'Two Pointers (Greedy)',
      description: 'Start from ends, always move pointer with smaller height to find potentially larger area.',
      timeComplexity: 'O(n) - single pass',
      spaceComplexity: 'O(1) - only pointers',
      steps: [
        'Initialize left=0, right=n-1, maxArea=0',
        'While left < right',
        'Calculate area = (right-left) × min(height[left], height[right])',
        'Update maxArea if current area is larger',
        'Move pointer with smaller height inward',
        'Return maxArea'
      ]
    },
    {
      title: 'Brute Force',
      description: 'Try all pairs, calculate area, track maximum.',
      timeComplexity: 'O(n²) - two nested loops',
      spaceComplexity: 'O(1)',
      steps: [
        'For each line i',
        'For each line j after i',
        'Calculate area between i and j',
        'Track maximum area'
      ]
    }
  ],
  keyPoints: [
    'Area limited by shorter line (water level)',
    'Greedy: always move shorter line inward',
    'Moving taller line never improves if shorter stays',
    'Start with maximum width at edges',
    'Single pass sufficient with two pointers',
    'No need to check all combinations'
  ],
  commonMistakes: [
    'Moving taller pointer (incorrect greedy choice)',
    'Not using min height for water level',
    'Trying all pairs O(n²) when O(n) exists',
    'Incorrect area calculation formula',
    'Off-by-one in width calculation'
  ],
  relatedProblems: [
    'Trapping Rain Water',
    'Largest Rectangle in Histogram',
    'Maximal Rectangle',
    'Most Stones Removed'
  ]
};
