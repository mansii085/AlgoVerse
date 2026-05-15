import type { Solution, Notes } from '../../types';

export const productOfArrayExceptSelfSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function productExceptSelf(nums) {
    const n = nums.length;
    const result = new Array(n);
    
    // Left pass: result[i] = product of all elements to left of i
    result[0] = 1;
    for (let i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    
    // Right pass: multiply by product of all elements to right
    let rightProduct = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    
    return result;
}`,
    explanation: 'Two-pass O(1) space: first pass computes left products, second pass multiplies by right products.'
  },
  {
    language: 'python',
    code: `def productExceptSelf(nums: List[int]) -> List[int]:
    n = len(nums)
    result = [1] * n
    
    # Left pass
    left_product = 1
    for i in range(n):
        result[i] = left_product
        left_product *= nums[i]
    
    # Right pass
    right_product = 1
    for i in range(n - 1, -1, -1):
        result[i] *= right_product
        right_product *= nums[i]
    
    return result`,
    explanation: 'Python elegant two-pass with running products.'
  },
  {
    language: 'java',
    code: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    
    // Left pass
    result[0] = 1;
    for (int i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    
    // Right pass
    int rightProduct = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    
    return result;
}`,
    explanation: 'Java O(1) extra space solution using output array.'
  },
  {
    language: 'cpp',
    code: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> result(n);
    
    // Left pass
    result[0] = 1;
    for (int i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    
    // Right pass
    int rightProduct = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    
    return result;
}`,
    explanation: 'C++ efficient two-pass with constant extra space.'
  }
];

export const productOfArrayExceptSelfNotes: Notes = {
  intuition: `For each position i, result[i] = (product of all left elements) × (product of all right elements). Can't use division (not allowed + fails with zeros). Two-pass solution: first pass computes left products into result array, second pass multiplies by right products. This achieves O(1) extra space (output array doesn't count).`,
  approaches: [
    {
      title: 'Two-Pass with Output Array',
      description: 'First pass: left products. Second pass: multiply by right products.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) - output array doesn\'t count',
      steps: [
        'Create result array of size n',
        'Left pass: result[i] = product of nums[0..i-1]',
        'Start with result[0] = 1 (no left elements)',
        'For i from 1 to n-1: result[i] = result[i-1] * nums[i-1]',
        'Right pass: multiply result[i] by product of nums[i+1..n-1]',
        'Track rightProduct = 1',
        'For i from n-1 to 0: result[i] *= rightProduct, rightProduct *= nums[i]',
        'Return result'
      ]
    },
    {
      title: 'Prefix and Suffix Arrays',
      description: 'Use separate arrays for left and right products.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        'Create left array: left[i] = product of nums[0..i-1]',
        'Create right array: right[i] = product of nums[i+1..n-1]',
        'result[i] = left[i] * right[i]',
        'Less space-efficient but conceptually clearer'
      ]
    }
  ],
  keyPoints: [
    'Can\'t use division (problem constraint)',
    'result[i] = leftProduct × rightProduct',
    'Two-pass: first left, then right',
    'Store left products in result array',
    'Track right products with variable',
    'O(1) extra space achieved',
    'Works correctly with zeros'
  ],
  commonMistakes: [
    'Trying to use division (not allowed)',
    'Using O(n) extra space when O(1) possible',
    'Not handling edge cases (n=1, n=2)',
    'Wrong initialization (result[0] should be 1)',
    'Multiplying in wrong order',
    'Not tracking rightProduct correctly',
    'Confusion with prefix/suffix products'
  ],
  relatedProblems: [
    'Trapping Rain Water',
    'Maximum Product Subarray',
    'Subarray Product Less Than K',
    'Minimum Size Subarray Sum'
  ]
};
