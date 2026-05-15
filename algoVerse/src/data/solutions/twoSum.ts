import type { Problem } from '../../types';

export const twoSumSolutions: Problem = {
  id: 'two-sum',
  title: 'Two Sum',
  description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
  difficulty: 'Easy',
  category: 'Arrays & Hashing',
  tags: ['Array', 'Hash Table'],
  companies: ['Google', 'Amazon', 'Microsoft', 'Facebook', 'Apple', 'Adobe'],
  frequency: 'Very High',
  examples: [
    {
      input: 'nums = [2,7,11,15], target = 9',
      output: '[0,1]',
      explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
    },
    {
      input: 'nums = [3,2,4], target = 6',
      output: '[1,2]'
    },
    {
      input: 'nums = [3,3], target = 6',
      output: '[0,1]'
    }
  ],
  constraints: [
    '2 <= nums.length <= 10^4',
    '-10^9 <= nums[i] <= 10^9',
    '-10^9 <= target <= 10^9',
    'Only one valid answer exists.'
  ],
  acceptance: '49.2%',
  notes: {
    intuition: 'The brute force approach would be to check every pair of numbers, but that would be O(n²). Instead, we can use a hash map to store numbers we\'ve seen and check if the complement (target - current number) exists in the map.',
    approaches: [
      {
        title: 'Hash Map (Optimal)',
        description: 'Use a hash map to store each number and its index. For each number, check if (target - number) exists in the map.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        steps: [
          'Create an empty hash map to store number -> index mappings',
          'Iterate through the array',
          'For each number, calculate complement = target - current number',
          'Check if complement exists in hash map',
          'If yes, return [hash_map[complement], current_index]',
          'If no, add current number and index to hash map',
          'Continue until solution is found'
        ]
      },
      {
        title: 'Brute Force',
        description: 'Check every possible pair of numbers using nested loops.',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        steps: [
          'Use two nested loops',
          'Outer loop: iterate through each element',
          'Inner loop: check all elements after current element',
          'If sum equals target, return indices',
          'Continue until pair is found'
        ]
      }
    ],
    keyPoints: [
      'Hash map provides O(1) lookup time',
      'Store numbers as keys and indices as values',
      'Calculate complement instead of checking all pairs',
      'Only one pass through the array needed',
      'Space-time tradeoff: use extra space for better time complexity'
    ],
    commonMistakes: [
      'Using the same element twice (check index before returning)',
      'Forgetting to handle negative numbers',
      'Not considering the order of indices in output',
      'Using two-pointer approach (only works on sorted arrays)'
    ],
    relatedProblems: [
      'three-sum',
      'four-sum',
      'two-sum-ii-sorted-array'
    ]
  },
  solutions: [
    {
      language: 'javascript',
      code: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Create a hash map to store number -> index
    const map = new Map();
    
    // Iterate through the array
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        // Check if complement exists in map
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        
        // Store current number and index
        map.set(nums[i], i);
    }
    
    // No solution found (shouldn't happen per problem constraints)
    return [];
}

// Test cases
console.log(twoSum([2,7,11,15], 9));  // [0,1]
console.log(twoSum([3,2,4], 6));      // [1,2]
console.log(twoSum([3,3], 6));        // [0,1]`,
      explanation: 'JavaScript solution using Map for O(1) lookups. We iterate once through the array, checking if the complement exists in our map before adding the current number.'
    },
    {
      language: 'python',
      code: `def twoSum(nums: List[int], target: int) -> List[int]:
    """
    Find two numbers that add up to target using hash map.
    
    Args:
        nums: List of integers
        target: Target sum
        
    Returns:
        List containing indices of the two numbers
    """
    # Dictionary to store number -> index mapping
    seen = {}
    
    # Enumerate gives us both index and value
    for i, num in enumerate(nums):
        complement = target - num
        
        # Check if complement exists in dictionary
        if complement in seen:
            return [seen[complement], i]
        
        # Store current number and its index
        seen[num] = i
    
    # No solution found
    return []

# Test cases
print(twoSum([2,7,11,15], 9))  # [0,1]
print(twoSum([3,2,4], 6))      # [1,2]
print(twoSum([3,3], 6))        # [0,1]`,
      explanation: 'Python solution using dictionary. The enumerate() function provides both index and value, making the code cleaner. Dictionary lookup is O(1) average case.'
    },
    {
      language: 'java',
      code: `class Solution {
    /**
     * Find two numbers that add up to target using HashMap.
     * Time Complexity: O(n)
     * Space Complexity: O(n)
     */
    public int[] twoSum(int[] nums, int target) {
        // HashMap to store number -> index mapping
        Map<Integer, Integer> map = new HashMap<>();
        
        // Iterate through array
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            
            // Check if complement exists in map
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            
            // Store current number and index
            map.put(nums[i], i);
        }
        
        // No solution found
        return new int[] {};
    }
    
    // Test method
    public static void main(String[] args) {
        Solution sol = new Solution();
        
        int[] result1 = sol.twoSum(new int[]{2,7,11,15}, 9);
        System.out.println(Arrays.toString(result1));  // [0, 1]
        
        int[] result2 = sol.twoSum(new int[]{3,2,4}, 6);
        System.out.println(Arrays.toString(result2));  // [1, 2]
    }
}`,
      explanation: 'Java solution using HashMap. We use containsKey() to check for the complement and put() to add entries. Return type is int[] array.'
    },
    {
      language: 'cpp',
      code: `class Solution {
public:
    /**
     * Find two numbers that add up to target using unordered_map.
     * Time Complexity: O(n)
     * Space Complexity: O(n)
     */
    vector<int> twoSum(vector<int>& nums, int target) {
        // unordered_map for O(1) average lookup
        unordered_map<int, int> seen;
        
        // Iterate through vector
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            
            // Check if complement exists in map
            if (seen.find(complement) != seen.end()) {
                return {seen[complement], i};
            }
            
            // Store current number and index
            seen[nums[i]] = i;
        }
        
        // No solution found
        return {};
    }
};

// Test cases
int main() {
    Solution sol;
    
    vector<int> nums1 = {2,7,11,15};
    vector<int> result1 = sol.twoSum(nums1, 9);
    // Output: [0, 1]
    
    vector<int> nums2 = {3,2,4};
    vector<int> result2 = sol.twoSum(nums2, 6);
    // Output: [1, 2]
    
    return 0;
}`,
      explanation: 'C++ solution using unordered_map for hash table functionality. We use find() to check existence and return vectors using brace initialization.'
    }
  ]
};
