// Import all individual solution files
import { twoSumSolutions } from './twoSum';
import { reverseLinkedListSolutions } from './reverseLinkedList';
import { validParenthesesSolutions } from './validParentheses';
import { bestTimeToBuyStock } from './bestTimeToBuyStock';
import { longestSubstringSolutions, longestSubstringNotes } from './longestSubstringWithoutRepeating';
import { groupAnagramsSolutions, groupAnagramsNotes } from './groupAnagrams';
import { mergeSortedListsSolutions, mergeSortedListsNotes } from './mergeSortedLists';
import { trappingRainWaterSolutions, trappingRainWaterNotes } from './trappingRainWater';
import { cloneGraphSolutions, cloneGraphNotes } from './cloneGraph';
import { medianSortedArraysSolutions, medianSortedArraysNotes } from './medianSortedArrays';
import { lruCacheSolutions, lruCacheNotes } from './lruCache';
import { wordLadderSolutions, wordLadderNotes } from './wordLadder';
import { richestCustomerWealthSolutions, richestCustomerWealthNotes } from './richestCustomerWealth';
import { countNegativesSolutions, countNegativesNotes } from './countNegatives';
import { nextPermutationSolutions, nextPermutationNotes } from './nextPermutation';
import { containerWithMostWaterSolutions, containerWithMostWaterNotes } from './containerWithMostWater';
import { maxSubarraySolutions, maxSubarrayNotes } from './maxSubarray';
import { searchRotatedArraySolutions, searchRotatedArrayNotes } from './searchRotatedArray';
import { linkedListCycleSolutions, linkedListCycleNotes } from './linkedListCycle';
import { spiralMatrixSolutions, spiralMatrixNotes } from './spiralMatrix';
import { climbingStairsSolutions, climbingStairsNotes } from './climbingStairs';
import { coinChangeSolutions, coinChangeNotes } from './coinChange';
import { longestIncreasingSubsequenceSolutions, longestIncreasingSubsequenceNotes } from './longestIncreasingSubsequence';
import { courseScheduleSolutions, courseScheduleNotes } from './courseSchedule';
import { validAnagramSolutions, validAnagramNotes } from './validAnagram';
import { middleLinkedListSolutions, middleLinkedListNotes } from './middleLinkedList';
import { invertBinaryTreeSolutions, invertBinaryTreeNotes } from './invertBinaryTree';
import { binaryTreeLevelOrderSolutions, binaryTreeLevelOrderNotes } from './binaryTreeLevelOrder';
import { mergeTwoSortedArraysSolutions, mergeTwoSortedArraysNotes } from './mergeTwoSortedArrays';
import { houseRobberSolutions, houseRobberNotes } from './houseRobber';
import { productOfArrayExceptSelfSolutions, productOfArrayExceptSelfNotes } from './productOfArrayExceptSelf';
import { rottingOrangesSolutions, rottingOrangesNotes } from './rottingOranges';
import { implementQueueUsingStacksSolutions, implementQueueUsingStacksNotes } from './implementQueueUsingStacks';
import { removeNthNodeFromEndSolutions, removeNthNodeFromEndNotes } from './removeNthNodeFromEnd';
import { findMinimumInRotatedSortedArraySolutions, findMinimumInRotatedSortedArrayNotes } from './findMinimumInRotatedSortedArray';
import { maximumDepthBinaryTreeSolutions, maximumDepthBinaryTreeNotes } from './maximumDepthBinaryTree';
import { numberOfIslandsSolutions, numberOfIslandsNotes } from './numberOfIslands';
import { longestCommonSubsequenceSolutions, longestCommonSubsequenceNotes } from './longestCommonSubsequence';
import { lowestCommonAncestorBSTSolutions, lowestCommonAncestorBSTNotes } from './lowestCommonAncestorBST';
import { kthLargestElementSolutions, kthLargestElementNotes } from './kthLargestElement';
import { accountsMergeSolutions, accountsMergeNotes } from './accountsMerge';
import { topKFrequentElementsSolutions, topKFrequentElementsNotes } from './topKFrequentElements';
import { palindromeLinkedListSolutions, palindromeLinkedListNotes } from './palindromeLinkedList';
import { minStackSolutions, minStackNotes } from './minStack';
import { mergeTwoSortedListsSolutions, mergeTwoSortedListsNotes } from './mergeTwoSortedLists';
import { validateBSTSolutions, validateBSTNotes } from './validateBST';
import { uniquePathsSolutions, uniquePathsNotes } from './uniquePaths';
import { courseScheduleIISolutions, courseScheduleIINotes } from './courseScheduleII';
import { subtreeOfAnotherTreeSolutions, subtreeOfAnotherTreeNotes } from './subtreeOfAnotherTree';
import { decodeWaysSolutions, decodeWaysNotes } from './decodeWays';
import { addTwoNumbersSolutions, addTwoNumbersNotes } from './addTwoNumbers';
import { constructBinaryTreeSolutions, constructBinaryTreeNotes } from './constructBinaryTree';
import { jumpGameSolutions, jumpGameNotes } from './jumpGame';
import { combinationSumSolutions, combinationSumNotes } from './combinationSum';
import { serializeDeserializeBTSolutions, serializeDeserializeBTNotes } from './serializeDeserializeBT';
import { partitionEqualSubsetSumSolutions, partitionEqualSubsetSumNotes } from './partitionEqualSubsetSum';
import { binaryTreeRightSideViewSolutions, binaryTreeRightSideViewNotes } from './binaryTreeRightSideView';
import { wordBreakSolutions, wordBreakNotes } from './wordBreak';
import { diameterOfBinaryTreeSolutions, diameterOfBinaryTreeNotes } from './diameterOfBinaryTree';
import { implementTrieSolutions, implementTrieNotes } from './implementTrie';
import { longestPalindromicSubstringSolutions, longestPalindromicSubstringNotes } from './longestPalindromicSubstring';
import { editDistanceSolutions, editDistanceNotes } from './editDistance';
import type { Problem } from '../types';

// Export all solutions as a single array
export const problemsWithSolutions: Problem[] = [
  twoSumSolutions,
  reverseLinkedListSolutions,
  validParenthesesSolutions,
  bestTimeToBuyStock,
  {
    id: 'longest-substring-without-repeating',
    title: 'Longest Substring Without Repeating Characters',
    description: 'Given a string `s`, find the length of the longest substring without repeating characters.',
    difficulty: 'Medium',
    category: 'Strings',
    tags: ['String', 'Hash Table', 'Sliding Window'],
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.'
      },
      {
        input: 's = "bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.'
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: 'The answer is "wke", with the length of 3.'
      }
    ],
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.'
    ],
    acceptance: '34.2%',
    solutions: longestSubstringSolutions,
    notes: longestSubstringNotes,
    companies: ['amazon', 'google', 'facebook', 'microsoft', 'adobe'],
    frequency: 'Very High',
    youtubeQuery: 'Longest Substring Without Repeating Characters LeetCode explanation',
    solved: false
  },
  {
    id: 'group-anagrams',
    title: 'Group Anagrams',
    description: 'Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.\n\nAn Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
    difficulty: 'Medium',
    category: 'Arrays & Hashing',
    tags: ['Array', 'Hash Table', 'String', 'Sorting'],
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]'
      },
      {
        input: 'strs = [""]',
        output: '[[""]]'
      },
      {
        input: 'strs = ["a"]',
        output: '[["a"]]'
      }
    ],
    constraints: [
      '1 <= strs.length <= 10^4',
      '0 <= strs[i].length <= 100',
      'strs[i] consists of lowercase English letters.'
    ],
    acceptance: '67.8%',
    solutions: groupAnagramsSolutions,
    notes: groupAnagramsNotes,
    companies: ['amazon', 'facebook', 'uber', 'google', 'microsoft'],
    frequency: 'Very High',
    youtubeQuery: 'Group Anagrams LeetCode solution explained',
    solved: false
  },
  {
    id: 'merge-two-sorted-lists',
    title: 'Merge Two Sorted Lists',
    description: 'You are given the heads of two sorted linked lists `list1` and `list2`.\n\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.',
    difficulty: 'Easy',
    category: 'Linked Lists',
    tags: ['Linked List', 'Recursion'],
    examples: [
      {
        input: 'list1 = [1,2,4], list2 = [1,3,4]',
        output: '[1,1,2,3,4,4]'
      },
      {
        input: 'list1 = [], list2 = []',
        output: '[]'
      },
      {
        input: 'list1 = [], list2 = [0]',
        output: '[0]'
      }
    ],
    constraints: [
      'The number of nodes in both lists is in the range [0, 50].',
      '-100 <= Node.val <= 100',
      'Both list1 and list2 are sorted in non-decreasing order.'
    ],
    acceptance: '62.4%',
    solutions: mergeSortedListsSolutions,
    notes: mergeSortedListsNotes,
    companies: ['amazon', 'microsoft', 'facebook', 'apple', 'google'],
    frequency: 'Very High',
    youtubeQuery: 'Merge Two Sorted Lists LeetCode solution',
    solved: false
  },
  {
    id: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    description: 'Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.',
    difficulty: 'Hard',
    category: 'Arrays & Hashing',
    tags: ['Array', 'Two Pointers', 'Dynamic Programming', 'Stack', 'Monotonic Stack'],
    examples: [
      {
        input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
        output: '6',
        explanation: 'The elevation map is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water are being trapped.'
      },
      {
        input: 'height = [4,2,0,3,2,5]',
        output: '9'
      }
    ],
    constraints: [
      'n == height.length',
      '1 <= n <= 2 * 10^4',
      '0 <= height[i] <= 10^5'
    ],
    acceptance: '59.1%',
    solutions: trappingRainWaterSolutions,
    notes: trappingRainWaterNotes,
    companies: ['google', 'amazon', 'facebook', 'microsoft', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Trapping Rain Water LeetCode two pointers solution',
    solved: false
  },
  {
    id: 'clone-graph',
    title: 'Clone Graph',
    description: 'Given a reference of a node in a connected undirected graph.\n\nReturn a deep copy (clone) of the graph.\n\nEach node in the graph contains a value (int) and a list (List[Node]) of its neighbors.',
    difficulty: 'Medium',
    category: 'Graph',
    tags: ['Hash Table', 'Depth-First Search', 'Breadth-First Search', 'Graph'],
    examples: [
      {
        input: 'adjList = [[2,4],[1,3],[2,4],[1,3]]',
        output: '[[2,4],[1,3],[2,4],[1,3]]',
        explanation: 'There are 4 nodes in the graph.'
      },
      {
        input: 'adjList = [[]]',
        output: '[[]]'
      },
      {
        input: 'adjList = []',
        output: '[]'
      }
    ],
    constraints: [
      'The number of nodes in the graph is in the range [0, 100].',
      '1 <= Node.val <= 100',
      'Node.val is unique for each node.',
      'There are no repeated edges and no self-loops in the graph.',
      'The Graph is connected and all nodes can be visited starting from the given node.'
    ],
    acceptance: '52.3%',
    solutions: cloneGraphSolutions,
    notes: cloneGraphNotes,
    companies: ['facebook', 'google', 'amazon', 'microsoft', 'uber'],
    frequency: 'High',
    youtubeQuery: 'Clone Graph LeetCode DFS BFS explanation',
    solved: false
  },
  {
    id: 'median-of-two-sorted-arrays',
    title: 'Median of Two Sorted Arrays',
    description: 'Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be O(log (m+n)).',
    difficulty: 'Hard',
    category: 'Binary Search',
    tags: ['Array', 'Binary Search', 'Divide and Conquer'],
    examples: [
      {
        input: 'nums1 = [1,3], nums2 = [2]',
        output: '2.00000',
        explanation: 'merged array = [1,2,3] and median is 2.'
      },
      {
        input: 'nums1 = [1,2], nums2 = [3,4]',
        output: '2.50000',
        explanation: 'merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.'
      }
    ],
    constraints: [
      'nums1.length == m',
      'nums2.length == n',
      '0 <= m <= 1000',
      '0 <= n <= 1000',
      '1 <= m + n <= 2000',
      '-10^6 <= nums1[i], nums2[i] <= 10^6'
    ],
    acceptance: '37.9%',
    solutions: medianSortedArraysSolutions,
    notes: medianSortedArraysNotes,
    companies: ['google', 'amazon', 'microsoft', 'facebook', 'apple'],
    frequency: 'High',
    youtubeQuery: 'Median of Two Sorted Arrays LeetCode binary search',
    solved: false
  },
  {
    id: 'lru-cache',
    title: 'LRU Cache',
    description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.\n\nImplement the LRUCache class:\n- LRUCache(int capacity) Initialize the LRU cache with positive size capacity.\n- int get(int key) Return the value of the key if the key exists, otherwise return -1.\n- void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.',
    difficulty: 'Medium',
    category: 'Design',
    tags: ['Hash Table', 'Linked List', 'Design', 'Doubly-Linked List'],
    examples: [
      {
        input: '["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]',
        output: '[null, null, null, 1, null, -1, null, -1, 3, 4]',
        explanation: 'LRUCache lRUCache = new LRUCache(2);\nlRUCache.put(1, 1); // cache is {1=1}\nlRUCache.put(2, 2); // cache is {1=1, 2=2}\nlRUCache.get(1);    // return 1\nlRUCache.put(3, 3); // LRU key was 2, evicts key 2, cache is {1=1, 3=3}\nlRUCache.get(2);    // returns -1 (not found)\nlRUCache.put(4, 4); // LRU key was 1, evicts key 1, cache is {4=4, 3=3}\nlRUCache.get(1);    // return -1 (not found)\nlRUCache.get(3);    // return 3\nlRUCache.get(4);    // return 4'
      }
    ],
    constraints: [
      '1 <= capacity <= 3000',
      '0 <= key <= 10^4',
      '0 <= value <= 10^5',
      'At most 2 * 10^5 calls will be made to get and put.'
    ],
    acceptance: '42.7%',
    solutions: lruCacheSolutions,
    notes: lruCacheNotes,
    companies: ['amazon', 'microsoft', 'facebook', 'google', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'LRU Cache LeetCode design implementation',
    solved: false
  },
  {
    id: 'word-ladder',
    title: 'Word Ladder',
    description: 'A transformation sequence from word `beginWord` to word `endWord` using a dictionary `wordList` is a sequence of words `beginWord -> s1 -> s2 -> ... -> sk` such that:\n- Every adjacent pair of words differs by a single letter.\n- Every `si` for `1 <= i <= k` is in `wordList`. Note that `beginWord` does not need to be in `wordList`.\n- `sk == endWord`\n\nGiven two words, `beginWord` and `endWord`, and a dictionary `wordList`, return the number of words in the shortest transformation sequence from `beginWord` to `endWord`, or `0` if no such sequence exists.',
    difficulty: 'Hard',
    category: 'Graph',
    tags: ['Hash Table', 'String', 'Breadth-First Search'],
    examples: [
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
        output: '5',
        explanation: 'One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog", which is 5 words long.'
      },
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
        output: '0',
        explanation: 'The endWord "cog" is not in wordList, therefore there is no valid transformation sequence.'
      }
    ],
    constraints: [
      '1 <= beginWord.length <= 10',
      'endWord.length == beginWord.length',
      '1 <= wordList.length <= 5000',
      'wordList[i].length == beginWord.length',
      'beginWord, endWord, and wordList[i] consist of lowercase English letters.',
      'beginWord != endWord',
      'All the words in wordList are unique.'
    ],
    acceptance: '38.6%',
    solutions: wordLadderSolutions,
    notes: wordLadderNotes,
    companies: ['amazon', 'facebook', 'google', 'linkedin', 'microsoft'],
    frequency: 'High',
    youtubeQuery: 'Word Ladder LeetCode BFS shortest path',
    solved: false
  },
  {
    id: 'richest-customer-wealth',
    title: 'Richest Customer Wealth',
    description: 'You are given an `m x n` integer grid `accounts` where `accounts[i][j]` is the amount of money the `ith` customer has in the `jth` bank. Return the wealth that the richest customer has.\n\nA customer\'s wealth is the amount of money they have in all their bank accounts. The richest customer is the customer that has the maximum wealth.',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    tags: ['Array', 'Matrix'],
    examples: [
      { input: 'accounts = [[1,2,3],[3,2,1]]', output: '6' },
      { input: 'accounts = [[1,5],[7,3],[3,5]]', output: '10' }
    ],
    constraints: ['m == accounts.length', 'n == accounts[i].length', '1 <= m, n <= 50', '1 <= accounts[i][j] <= 100'],
    acceptance: '88.2%',
    solutions: richestCustomerWealthSolutions,
    notes: richestCustomerWealthNotes,
    companies: ['amazon', 'microsoft', 'facebook'],
    frequency: 'Medium',
    youtubeQuery: 'Richest Customer Wealth LeetCode array sum',
    solved: false
  },
  {
    id: 'count-negatives-sorted-matrix',
    title: 'Count Negative Numbers in a Sorted Matrix',
    description: 'Given a `m x n` matrix `grid` which is sorted in non-increasing order both row-wise and column-wise, return the number of negative numbers in `grid`.',
    difficulty: 'Easy',
    category: 'Binary Search',
    tags: ['Array', 'Binary Search', 'Matrix'],
    examples: [
      { input: 'grid = [[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]', output: '8' },
      { input: 'grid = [[3,2],[1,0]]', output: '0' }
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 100', '-100 <= grid[i][j] <= 100'],
    acceptance: '75.8%',
    solutions: countNegativesSolutions,
    notes: countNegativesNotes,
    companies: ['amazon', 'microsoft'],
    frequency: 'Medium',
    youtubeQuery: 'Count Negatives in Sorted Matrix binary search',
    solved: false
  },
  {
    id: 'next-permutation',
    title: 'Next Permutation',
    description: 'A permutation of an array of integers is an arrangement of its members into a sequence or linear order. The next permutation of an array of integers is the next lexicographically greater permutation of its integer. Implement next permutation, which rearranges numbers into the lexicographically next greater permutation of numbers. If such an arrangement is not possible, it must rearrange it as the lowest possible order (i.e., sorted in ascending order). The replacement must be in place and use only constant extra memory.',
    difficulty: 'Medium',
    category: 'Arrays & Hashing',
    tags: ['Array', 'Two Pointers'],
    examples: [
      { input: 'nums = [1,2,3]', output: '[1,3,2]' },
      { input: 'nums = [3,2,1]', output: '[1,2,3]' },
      { input: 'nums = [1,1,5]', output: '[1,5,1]' }
    ],
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 100'],
    acceptance: '37.5%',
    solutions: nextPermutationSolutions,
    notes: nextPermutationNotes,
    companies: ['google', 'amazon', 'facebook', 'microsoft'],
    frequency: 'High',
    youtubeQuery: 'Next Permutation LeetCode explanation',
    solved: false
  },
  {
    id: 'container-with-most-water',
    title: 'Container With Most Water',
    description: 'You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `ith` line are `(i, 0)` and `(i, height[i])`. Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.',
    difficulty: 'Medium',
    category: 'Two Pointers',
    tags: ['Array', 'Two Pointers', 'Greedy'],
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' },
      { input: 'height = [1,1]', output: '1' }
    ],
    constraints: ['n == height.length', '2 <= n <= 10^5', '0 <= height[i] <= 10^4'],
    acceptance: '54.3%',
    solutions: containerWithMostWaterSolutions,
    notes: containerWithMostWaterNotes,
    companies: ['amazon', 'google', 'facebook', 'microsoft', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Container With Most Water LeetCode two pointers',
    solved: false
  },
  {
    id: 'maximum-subarray',
    title: 'Maximum Subarray',
    description: 'Given an integer array `nums`, find the subarray with the largest sum, and return its sum.',
    difficulty: 'Medium',
    category: 'Prefix Sum',
    tags: ['Array', 'Divide and Conquer', 'Dynamic Programming'],
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' },
      { input: 'nums = [1]', output: '1' },
      { input: 'nums = [5,4,-1,7,8]', output: '23' }
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    acceptance: '50.1%',
    solutions: maxSubarraySolutions,
    notes: maxSubarrayNotes,
    companies: ['amazon', 'google', 'microsoft', 'facebook', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Maximum Subarray Kadane Algorithm LeetCode',
    solved: false
  },
  {
    id: 'search-in-rotated-sorted-array',
    title: 'Search in Rotated Sorted Array',
    description: 'There is an integer array `nums` sorted in ascending order (with distinct values). Prior to being passed to your function, `nums` is possibly rotated at an unknown pivot index `k` such that the resulting array is `[nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]`. Given the array `nums` after the possible rotation and an integer `target`, return the index of `target` if it is in `nums`, or `-1` if it is not in `nums`. You must write an algorithm with `O(log n)` runtime complexity.',
    difficulty: 'Medium',
    category: 'Binary Search',
    tags: ['Array', 'Binary Search'],
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' },
      { input: 'nums = [1], target = 0', output: '-1' }
    ],
    constraints: ['1 <= nums.length <= 5000', '-10^4 <= nums[i] <= 10^4', 'All values of nums are unique', 'nums is an ascending array that is possibly rotated', '-10^4 <= target <= 10^4'],
    acceptance: '39.0%',
    solutions: searchRotatedArraySolutions,
    notes: searchRotatedArrayNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'linkedin'],
    frequency: 'Very High',
    youtubeQuery: 'Search in Rotated Sorted Array LeetCode binary search',
    solved: false
  },
  {
    id: 'linked-list-cycle',
    title: 'Linked List Cycle',
    description: 'Given `head`, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the `next` pointer. Return `true` if there is a cycle in the linked list. Otherwise, return `false`.',
    difficulty: 'Easy',
    category: 'Linked Lists',
    tags: ['Hash Table', 'Linked List', 'Two Pointers'],
    examples: [
      { input: 'head = [3,2,0,-4], pos = 1', output: 'true', explanation: 'There is a cycle, where the tail connects to the 1st node (0-indexed).' },
      { input: 'head = [1,2], pos = 0', output: 'true' },
      { input: 'head = [1], pos = -1', output: 'false' }
    ],
    constraints: ['The number of nodes in the list is in the range [0, 10^4]', '-10^5 <= Node.val <= 10^5', 'pos is -1 or a valid index in the linked list'],
    acceptance: '48.7%',
    solutions: linkedListCycleSolutions,
    notes: linkedListCycleNotes,
    companies: ['amazon', 'microsoft', 'facebook', 'google', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Linked List Cycle Floyd algorithm fast slow pointers',
    solved: false
  },
  {
    id: 'spiral-matrix',
    title: 'Spiral Matrix',
    description: 'Given an `m x n` matrix, return all elements of the matrix in spiral order.',
    difficulty: 'Medium',
    category: 'Arrays',
    tags: ['Array', 'Matrix', 'Simulation'],
    examples: [
      { input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', output: '[1,2,3,6,9,8,7,4,5]' },
      { input: 'matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]', output: '[1,2,3,4,8,12,11,10,9,5,6,7]' }
    ],
    constraints: ['m == matrix.length', 'n == matrix[i].length', '1 <= m, n <= 10', '-100 <= matrix[i][j] <= 100'],
    acceptance: '45.6%',
    solutions: spiralMatrixSolutions,
    notes: spiralMatrixNotes,
    companies: ['google', 'amazon', 'microsoft', 'facebook', 'apple'],
    frequency: 'High',
    youtubeQuery: 'Spiral Matrix LeetCode simulation',
    solved: false
  },
  {
    id: 'climbing-stairs',
    title: 'Climbing Stairs',
    description: 'You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    tags: ['Math', 'Dynamic Programming', 'Memoization'],
    examples: [
      { input: 'n = 2', output: '2', explanation: 'There are two ways: 1+1 and 2' },
      { input: 'n = 3', output: '3', explanation: 'There are three ways: 1+1+1, 1+2, and 2+1' }
    ],
    constraints: ['1 <= n <= 45'],
    acceptance: '52.5%',
    solutions: climbingStairsSolutions,
    notes: climbingStairsNotes,
    companies: ['google', 'amazon', 'microsoft', 'adobe', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Climbing Stairs LeetCode dynamic programming Fibonacci',
    solved: false
  },
  {
    id: 'coin-change',
    title: 'Coin Change',
    description: 'You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return `-1`. You may assume that you have an infinite number of each kind of coin.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['Array', 'Dynamic Programming', 'Breadth-First Search'],
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1' },
      { input: 'coins = [1], amount = 0', output: '0' }
    ],
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
    acceptance: '43.2%',
    solutions: coinChangeSolutions,
    notes: coinChangeNotes,
    companies: ['amazon', 'google', 'facebook', 'microsoft', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Coin Change LeetCode dynamic programming',
    solved: false
  },
  {
    id: 'longest-increasing-subsequence',
    title: 'Longest Increasing Subsequence',
    description: 'Given an integer array `nums`, return the length of the longest strictly increasing subsequence.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['Array', 'Binary Search', 'Dynamic Programming'],
    examples: [
      { input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', explanation: 'The longest increasing subsequence is [2,3,7,101]' },
      { input: 'nums = [0,1,0,3,2,3]', output: '4' },
      { input: 'nums = [7,7,7,7,7,7,7]', output: '1' }
    ],
    constraints: ['1 <= nums.length <= 2500', '-10^4 <= nums[i] <= 10^4'],
    acceptance: '54.8%',
    solutions: longestIncreasingSubsequenceSolutions,
    notes: longestIncreasingSubsequenceNotes,
    companies: ['microsoft', 'amazon', 'google', 'apple', 'adobe'],
    frequency: 'Very High',
    youtubeQuery: 'Longest Increasing Subsequence LeetCode DP binary search',
    solved: false
  },
  {
    id: 'course-schedule',
    title: 'Course Schedule',
    description: 'There are a total of `numCourses` courses you have to take, labeled from `0` to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [ai, bi]` indicates that you must take course `bi` first if you want to take course `ai`. Return `true` if you can finish all courses. Otherwise, return `false`.',
    difficulty: 'Medium',
    category: 'Graph',
    tags: ['Depth-First Search', 'Breadth-First Search', 'Graph', 'Topological Sort'],
    examples: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true', explanation: 'Take course 0, then course 1' },
      { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', explanation: 'Cycle detected' }
    ],
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000', 'prerequisites[i].length == 2', '0 <= ai, bi < numCourses', 'All pairs [ai, bi] are unique'],
    acceptance: '47.3%',
    solutions: courseScheduleSolutions,
    notes: courseScheduleNotes,
    companies: ['google', 'amazon', 'microsoft', 'facebook', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Course Schedule LeetCode topological sort cycle detection',
    solved: false
  },
  {
    id: 'valid-anagram',
    title: 'Valid Anagram',
    description: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
    difficulty: 'Easy',
    category: 'Hashing',
    tags: ['Hash Table', 'String', 'Sorting'],
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' }
    ],
    constraints: ['1 <= s.length, t.length <= 5 * 10^4', 's and t consist of lowercase English letters'],
    acceptance: '63.2%',
    solutions: validAnagramSolutions,
    notes: validAnagramNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'adobe'],
    frequency: 'Very High',
    youtubeQuery: 'Valid Anagram LeetCode hash map solution',
    solved: false
  },
  {
    id: 'middle-linked-list',
    title: 'Middle of the Linked List',
    description: 'Given the `head` of a singly linked list, return the middle node of the linked list. If there are two middle nodes, return the second middle node.',
    difficulty: 'Easy',
    category: 'Linked Lists',
    tags: ['Linked List', 'Two Pointers'],
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[3,4,5]', explanation: 'The middle node is 3' },
      { input: 'head = [1,2,3,4,5,6]', output: '[4,5,6]', explanation: 'Two middles, return second' }
    ],
    constraints: ['The number of nodes in the list is in the range [1, 100]', '1 <= Node.val <= 100'],
    acceptance: '76.5%',
    solutions: middleLinkedListSolutions,
    notes: middleLinkedListNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'apple'],
    frequency: 'High',
    youtubeQuery: 'Middle of Linked List LeetCode fast slow pointers',
    solved: false
  },
  {
    id: 'invert-binary-tree',
    title: 'Invert Binary Tree',
    description: 'Given the root of a binary tree, invert the tree, and return its root.',
    difficulty: 'Easy',
    category: 'Trees',
    tags: ['Tree', 'Depth-First Search', 'Breadth-First Search', 'Binary Tree'],
    examples: [
      { input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' },
      { input: 'root = [2,1,3]', output: '[2,3,1]' },
      { input: 'root = []', output: '[]' }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 100]', '-100 <= Node.val <= 100'],
    acceptance: '76.8%',
    solutions: invertBinaryTreeSolutions,
    notes: invertBinaryTreeNotes,
    companies: ['google', 'amazon', 'microsoft', 'facebook', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Invert Binary Tree LeetCode recursive DFS solution',
    solved: false
  },
  {
    id: 'binary-tree-level-order-traversal',
    title: 'Binary Tree Level Order Traversal',
    description: 'Given the root of a binary tree, return the level order traversal of its nodes\' values. (i.e., from left to right, level by level).',
    difficulty: 'Medium',
    category: 'Trees',
    tags: ['Tree', 'Breadth-First Search', 'Binary Tree'],
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
      { input: 'root = [1]', output: '[[1]]' },
      { input: 'root = []', output: '[]' }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 2000]', '-1000 <= Node.val <= 1000'],
    acceptance: '66.4%',
    solutions: binaryTreeLevelOrderSolutions,
    notes: binaryTreeLevelOrderNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Binary Tree Level Order Traversal LeetCode BFS queue',
    solved: false
  },
  {
    id: 'merge-sorted-array',
    title: 'Merge Sorted Array',
    description: 'You are given two integer arrays `nums1` and `nums2`, sorted in non-decreasing order, and two integers `m` and `n`, representing the number of elements in `nums1` and `nums2` respectively. Merge `nums1` and `nums2` into a single array sorted in non-decreasing order. The final sorted array should not be returned by the function, but instead be stored inside the array `nums1`. To accommodate this, `nums1` has a length of `m + n`, where the first `m` elements denote the elements that should be merged, and the last `n` elements are set to 0 and should be ignored.',
    difficulty: 'Easy',
    category: 'Arrays',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    examples: [
      { input: 'nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3', output: '[1,2,2,3,5,6]' },
      { input: 'nums1 = [1], m = 1, nums2 = [], n = 0', output: '[1]' }
    ],
    constraints: ['nums1.length == m + n', 'nums2.length == n', '0 <= m, n <= 200', '1 <= m + n <= 200', '-10^9 <= nums1[i], nums2[j] <= 10^9'],
    acceptance: '48.3%',
    solutions: mergeTwoSortedArraysSolutions,
    notes: mergeTwoSortedArraysNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'adobe'],
    frequency: 'Very High',
    youtubeQuery: 'Merge Sorted Array LeetCode two pointers',
    solved: false
  },
  {
    id: 'house-robber',
    title: 'House Robber',
    description: 'You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Given an integer array `nums` representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['Array', 'Dynamic Programming'],
    examples: [
      { input: 'nums = [1,2,3,1]', output: '4', explanation: 'Rob house 1 (money = 1) and then rob house 3 (money = 3). Total = 1 + 3 = 4.' },
      { input: 'nums = [2,7,9,3,1]', output: '12', explanation: 'Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1). Total = 2 + 9 + 1 = 12.' }
    ],
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 400'],
    acceptance: '49.2%',
    solutions: houseRobberSolutions,
    notes: houseRobberNotes,
    companies: ['amazon', 'google', 'microsoft', 'adobe', 'linkedin'],
    frequency: 'Very High',
    youtubeQuery: 'House Robber LeetCode dynamic programming',
    solved: false
  },
  {
    id: 'product-of-array-except-self',
    title: 'Product of Array Except Self',
    description: 'Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. The product of any prefix or suffix of `nums` is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation.',
    difficulty: 'Medium',
    category: 'Arrays',
    tags: ['Array', 'Prefix Sum'],
    examples: [
      { input: 'nums = [1,2,3,4]', output: '[24,12,8,6]' },
      { input: 'nums = [-1,1,0,-3,3]', output: '[0,0,9,0,0]' }
    ],
    constraints: ['2 <= nums.length <= 10^5', '-30 <= nums[i] <= 30', 'The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer'],
    acceptance: '66.5%',
    solutions: productOfArrayExceptSelfSolutions,
    notes: productOfArrayExceptSelfNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Product of Array Except Self LeetCode prefix suffix',
    solved: false
  },
  {
    id: 'rotting-oranges',
    title: 'Rotting Oranges',
    description: 'You are given an `m x n` grid where each cell can have one of three values: 0 representing an empty cell, 1 representing a fresh orange, or 2 representing a rotten orange. Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.',
    difficulty: 'Medium',
    category: 'Graph',
    tags: ['Array', 'Breadth-First Search', 'Matrix'],
    examples: [
      { input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', output: '4' },
      { input: 'grid = [[2,1,1],[0,1,1],[1,0,1]]', output: '-1', explanation: 'The orange in the bottom left corner (row 2, column 0) is never rotten' },
      { input: 'grid = [[0,2]]', output: '0' }
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 10', 'grid[i][j] is 0, 1, or 2'],
    acceptance: '53.7%',
    solutions: rottingOrangesSolutions,
    notes: rottingOrangesNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'bloomberg'],
    frequency: 'Very High',
    youtubeQuery: 'Rotting Oranges LeetCode BFS multi-source',
    solved: false
  },
  {
    id: 'implement-queue-using-stacks',
    title: 'Implement Queue using Stacks',
    description: 'Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty).',
    difficulty: 'Easy',
    category: 'Stack/Queue',
    tags: ['Stack', 'Design', 'Queue'],
    examples: [
      { input: '["MyQueue", "push", "push", "peek", "pop", "empty"]\n[[], [1], [2], [], [], []]', output: '[null, null, null, 1, 1, false]' }
    ],
    constraints: ['1 <= x <= 9', 'At most 100 calls will be made to push, pop, peek, and empty', 'All the calls to pop and peek are valid'],
    acceptance: '64.5%',
    solutions: implementQueueUsingStacksSolutions,
    notes: implementQueueUsingStacksNotes,
    companies: ['amazon', 'microsoft', 'google', 'bloomberg', 'adobe'],
    frequency: 'Very High',
    youtubeQuery: 'Implement Queue using Stacks LeetCode design',
    solved: false
  },
  {
    id: 'remove-nth-node-from-end',
    title: 'Remove Nth Node From End of List',
    description: 'Given the head of a linked list, remove the nth node from the end of the list and return its head.',
    difficulty: 'Medium',
    category: 'Linked Lists',
    tags: ['Linked List', 'Two Pointers'],
    examples: [
      { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]' },
      { input: 'head = [1], n = 1', output: '[]' },
      { input: 'head = [1,2], n = 1', output: '[1]' }
    ],
    constraints: ['The number of nodes in the list is sz', '1 <= sz <= 30', '0 <= Node.val <= 100', '1 <= n <= sz'],
    acceptance: '42.8%',
    solutions: removeNthNodeFromEndSolutions,
    notes: removeNthNodeFromEndNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Remove Nth Node From End LeetCode two pointers',
    solved: false
  },
  {
    id: 'find-minimum-in-rotated-sorted-array',
    title: 'Find Minimum in Rotated Sorted Array',
    description: 'Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the sorted rotated array nums of unique elements, return the minimum element of this array. You must write an algorithm that runs in O(log n) time.',
    difficulty: 'Medium',
    category: 'Binary Search',
    tags: ['Array', 'Binary Search'],
    examples: [
      { input: 'nums = [3,4,5,1,2]', output: '1' },
      { input: 'nums = [4,5,6,7,0,1,2]', output: '0' },
      { input: 'nums = [11,13,15,17]', output: '11' }
    ],
    constraints: ['n == nums.length', '1 <= n <= 5000', '-5000 <= nums[i] <= 5000', 'All integers are unique', 'nums is sorted and rotated between 1 and n times'],
    acceptance: '50.2%',
    solutions: findMinimumInRotatedSortedArraySolutions,
    notes: findMinimumInRotatedSortedArrayNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'bloomberg'],
    frequency: 'Very High',
    youtubeQuery: 'Find Minimum in Rotated Sorted Array LeetCode binary search',
    solved: false
  },
  {
    id: 'maximum-depth-of-binary-tree',
    title: 'Maximum Depth of Binary Tree',
    description: 'Given the root of a binary tree, return its maximum depth. A binary tree\'s maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.',
    difficulty: 'Easy',
    category: 'Trees',
    tags: ['Tree', 'Depth-First Search', 'Breadth-First Search', 'Binary Tree'],
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
      { input: 'root = [1,null,2]', output: '2' }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 10^4]', '-100 <= Node.val <= 100'],
    acceptance: '74.9%',
    solutions: maximumDepthBinaryTreeSolutions,
    notes: maximumDepthBinaryTreeNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'linkedin'],
    frequency: 'Very High',
    youtubeQuery: 'Maximum Depth of Binary Tree LeetCode recursive DFS',
    solved: false
  },
  {
    id: 'number-of-islands',
    title: 'Number of Islands',
    description: 'Given an m x n 2D binary grid which represents a map of \'1\'s (land) and \'0\'s (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.',
    difficulty: 'Medium',
    category: 'Graph',
    tags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Union Find', 'Matrix'],
    examples: [
      { input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1' },
      { input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: '3' }
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300', 'grid[i][j] is \'0\' or \'1\''],
    acceptance: '58.4%',
    solutions: numberOfIslandsSolutions,
    notes: numberOfIslandsNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Number of Islands LeetCode DFS BFS flood fill',
    solved: false
  },
  {
    id: 'longest-common-subsequence',
    title: 'Longest Common Subsequence',
    description: 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0. A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['String', 'Dynamic Programming'],
    examples: [
      { input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: 'The longest common subsequence is "ace"' },
      { input: 'text1 = "abc", text2 = "abc"', output: '3' },
      { input: 'text1 = "abc", text2 = "def"', output: '0' }
    ],
    constraints: ['1 <= text1.length, text2.length <= 1000', 'text1 and text2 consist of only lowercase English characters'],
    acceptance: '58.9%',
    solutions: longestCommonSubsequenceSolutions,
    notes: longestCommonSubsequenceNotes,
    companies: ['google', 'amazon', 'microsoft', 'facebook', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Longest Common Subsequence LeetCode dynamic programming',
    solved: false
  },
  {
    id: 'lowest-common-ancestor-bst',
    title: 'Lowest Common Ancestor of a Binary Search Tree',
    description: 'Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST. The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).',
    difficulty: 'Medium',
    category: 'Tree',
    tags: ['Tree', 'Binary Search Tree', 'Depth-First Search'],
    examples: [
      { input: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8', output: '6', explanation: 'The LCA of nodes 2 and 8 is 6' },
      { input: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4', output: '2', explanation: 'The LCA of nodes 2 and 4 is 2, since a node can be a descendant of itself' }
    ],
    constraints: ['The number of nodes in the tree is in the range [2, 10^5]', '-10^9 <= Node.val <= 10^9', 'All Node.val are unique', 'p != q', 'p and q will exist in the BST'],
    acceptance: '61.2%',
    solutions: lowestCommonAncestorBSTSolutions,
    notes: lowestCommonAncestorBSTNotes,
    companies: ['amazon', 'facebook', 'microsoft', 'google', 'bloomberg'],
    frequency: 'Very High',
    youtubeQuery: 'Lowest Common Ancestor BST LeetCode solution',
    solved: false
  },
  {
    id: 'kth-largest-element',
    title: 'Kth Largest Element in an Array',
    description: 'Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in the sorted order, not the kth distinct element. Can you solve it without sorting?',
    difficulty: 'Medium',
    category: 'Heap',
    tags: ['Array', 'Divide and Conquer', 'Heap', 'Quickselect', 'Sorting'],
    examples: [
      { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
      { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' }
    ],
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    acceptance: '66.8%',
    solutions: kthLargestElementSolutions,
    notes: kthLargestElementNotes,
    companies: ['facebook', 'amazon', 'microsoft', 'google', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Kth Largest Element LeetCode heap quickselect',
    solved: false
  },
  {
    id: 'accounts-merge',
    title: 'Accounts Merge',
    description: 'Given a list of accounts where each element accounts[i] is a list of strings, where the first element accounts[i][0] is a name, and the rest of the elements are emails representing emails of the account. Now, we would like to merge these accounts. Two accounts definitely belong to the same person if there is some common email to both accounts. Return the accounts in the following format: the first element of each account is the name, and the rest of the elements are emails in sorted order.',
    difficulty: 'Medium',
    category: 'Graph',
    tags: ['Array', 'String', 'Depth-First Search', 'Breadth-First Search', 'Union Find'],
    examples: [
      { input: 'accounts = [["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]', output: '[["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]', explanation: 'The first and second John are the same person as they have the common email "johnsmith@mail.com"' }
    ],
    constraints: ['1 <= accounts.length <= 1000', '2 <= accounts[i].length <= 10', '1 <= accounts[i][j].length <= 30', 'accounts[i][0] consists of English letters', 'accounts[i][j] (for j > 0) is a valid email'],
    acceptance: '56.7%',
    solutions: accountsMergeSolutions,
    notes: accountsMergeNotes,
    companies: ['facebook', 'google', 'amazon', 'microsoft', 'bloomberg'],
    frequency: 'Very High',
    youtubeQuery: 'Accounts Merge LeetCode union find DFS',
    solved: false
  },
  {
    id: 'top-k-frequent-elements',
    title: 'Top K Frequent Elements',
    description: 'Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.',
    difficulty: 'Medium',
    category: 'Heap',
    tags: ['Array', 'Hash Table', 'Divide and Conquer', 'Sorting', 'Heap', 'Bucket Sort', 'Counting', 'Quickselect'],
    examples: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]' },
      { input: 'nums = [1], k = 1', output: '[1]' }
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4', 'k is in the range [1, the number of unique elements in the array]', 'It is guaranteed that the answer is unique'],
    acceptance: '64.9%',
    solutions: topKFrequentElementsSolutions,
    notes: topKFrequentElementsNotes,
    companies: ['amazon', 'facebook', 'google', 'microsoft', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Top K Frequent Elements LeetCode heap bucket sort',
    solved: false
  },
  {
    id: 'palindrome-linked-list',
    title: 'Palindrome Linked List',
    description: 'Given the head of a singly linked list, return true if it is a palindrome or false otherwise.',
    difficulty: 'Easy',
    category: 'Linked List',
    tags: ['Linked List', 'Two Pointers', 'Stack', 'Recursion'],
    examples: [
      { input: 'head = [1,2,2,1]', output: 'true' },
      { input: 'head = [1,2]', output: 'false' }
    ],
    constraints: ['The number of nodes in the list is in the range [1, 10^5]', '0 <= Node.val <= 9'],
    acceptance: '51.8%',
    solutions: palindromeLinkedListSolutions,
    notes: palindromeLinkedListNotes,
    companies: ['amazon', 'microsoft', 'facebook', 'google', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Palindrome Linked List LeetCode two pointers reverse',
    solved: false
  },
  {
    id: 'min-stack',
    title: 'Min Stack',
    description: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. Implement the MinStack class: MinStack() initializes the stack object, void push(int val) pushes the element val onto the stack, void pop() removes the element on the top of the stack, int top() gets the top element of the stack, int getMin() retrieves the minimum element in the stack. You must implement a solution with O(1) time complexity for each function.',
    difficulty: 'Medium',
    category: 'Stack',
    tags: ['Stack', 'Design'],
    examples: [
      { input: '["MinStack","push","push","push","getMin","pop","top","getMin"] [[],[-2],[0],[-3],[],[],[],[]]', output: '[null,null,null,null,-3,null,0,-2]', explanation: 'MinStack minStack = new MinStack(); minStack.push(-2); minStack.push(0); minStack.push(-3); minStack.getMin(); // return -3; minStack.pop(); minStack.top(); // return 0; minStack.getMin(); // return -2' }
    ],
    constraints: ['-2^31 <= val <= 2^31 - 1', 'Methods pop, top and getMin operations will always be called on non-empty stacks', 'At most 3 * 10^4 calls will be made to push, pop, top, and getMin'],
    acceptance: '52.4%',
    solutions: minStackSolutions,
    notes: minStackNotes,
    companies: ['amazon', 'bloomberg', 'microsoft', 'google', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Min Stack LeetCode design O(1) solution',
    solved: false
  },
  {
    id: 'merge-two-sorted-lists',
    title: 'Merge Two Sorted Lists',
    description: 'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.',
    difficulty: 'Easy',
    category: 'Linked List',
    tags: ['Linked List', 'Recursion'],
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'list1 = [], list2 = []', output: '[]' },
      { input: 'list1 = [], list2 = [0]', output: '[0]' }
    ],
    constraints: ['The number of nodes in both lists is in the range [0, 50]', '-100 <= Node.val <= 100', 'Both list1 and list2 are sorted in non-decreasing order'],
    acceptance: '62.1%',
    solutions: mergeTwoSortedListsSolutions,
    notes: mergeTwoSortedListsNotes,
    companies: ['amazon', 'microsoft', 'facebook', 'google', 'apple'],
    frequency: 'Very High',
    solved: false
  },
  {
    id: 'validate-bst',
    title: 'Validate Binary Search Tree',
    description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST is defined as follows: The left subtree of a node contains only nodes with keys less than the node\'s key. The right subtree of a node contains only nodes with keys greater than the node\'s key. Both the left and right subtrees must also be binary search trees.',
    difficulty: 'Medium',
    category: 'Tree',
    tags: ['Tree', 'Depth-First Search', 'Binary Search Tree', 'Binary Tree'],
    examples: [
      { input: 'root = [2,1,3]', output: 'true' },
      { input: 'root = [5,1,4,null,null,3,6]', output: 'false', explanation: 'The root node\'s value is 5 but its right child\'s value is 4' }
    ],
    constraints: ['The number of nodes in the tree is in the range [1, 10^4]', '-2^31 <= Node.val <= 2^31 - 1'],
    acceptance: '32.1%',
    solutions: validateBSTSolutions,
    notes: validateBSTNotes,
    companies: ['facebook', 'amazon', 'microsoft', 'bloomberg', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Validate Binary Search Tree LeetCode DFS inorder',
    solved: false
  },
  {
    id: 'unique-paths',
    title: 'Unique Paths',
    description: 'There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time. Given the two integers m and n, return the number of possible unique paths that the robot can take to reach the bottom-right corner.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['Math', 'Dynamic Programming', 'Combinatorics'],
    examples: [
      { input: 'm = 3, n = 7', output: '28' },
      { input: 'm = 3, n = 2', output: '3', explanation: 'From the top-left corner, there are a total of 3 ways to reach the bottom-right corner: 1. Right -> Down -> Down 2. Down -> Down -> Right 3. Down -> Right -> Down' }
    ],
    constraints: ['1 <= m, n <= 100'],
    acceptance: '63.2%',
    solutions: uniquePathsSolutions,
    notes: uniquePathsNotes,
    companies: ['google', 'amazon', 'microsoft', 'facebook', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Unique Paths LeetCode dynamic programming combinatorics',
    solved: false
  },
  {
    id: 'course-schedule-ii',
    title: 'Course Schedule II',
    description: 'There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return the ordering of courses you should take to finish all courses. If there are many valid answers, return any of them. If it is impossible to finish all courses, return an empty array.',
    difficulty: 'Medium',
    category: 'Graph',
    tags: ['Depth-First Search', 'Breadth-First Search', 'Graph', 'Topological Sort'],
    examples: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: '[0,1]', explanation: 'There are a total of 2 courses to take. To take course 1 you should have finished course 0. So the correct course order is [0,1]' },
      { input: 'numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]', output: '[0,2,1,3]', explanation: 'There are a total of 4 courses to take. To take course 3 you should have finished both courses 1 and 2. Both courses 1 and 2 should be taken after you finished course 0. So one correct course order is [0,1,2,3]. Another correct ordering is [0,2,1,3]' }
    ],
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= numCourses * (numCourses - 1)', 'prerequisites[i].length == 2', '0 <= ai, bi < numCourses', 'ai != bi', 'All the pairs [ai, bi] are distinct'],
    acceptance: '48.7%',
    solutions: courseScheduleIISolutions,
    notes: courseScheduleIINotes,
    companies: ['amazon', 'facebook', 'google', 'microsoft', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Course Schedule II LeetCode topological sort Kahn',
    solved: false
  },
  {
    id: 'subtree-of-another-tree',
    title: 'Subtree of Another Tree',
    description: 'Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise. A subtree of a binary tree tree is a tree that consists of a node in tree and all of this node\'s descendants. The tree tree could also be considered as a subtree of itself.',
    difficulty: 'Easy',
    category: 'Tree',
    tags: ['Tree', 'Depth-First Search', 'String Matching', 'Binary Tree', 'Hash Function'],
    examples: [
      { input: 'root = [3,4,5,1,2], subRoot = [4,1,2]', output: 'true' },
      { input: 'root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]', output: 'false' }
    ],
    constraints: ['The number of nodes in the root tree is in the range [1, 2000]', 'The number of nodes in the subRoot tree is in the range [1, 1000]', '-10^4 <= root.val <= 10^4', '-10^4 <= subRoot.val <= 10^4'],
    acceptance: '46.8%',
    solutions: subtreeOfAnotherTreeSolutions,
    notes: subtreeOfAnotherTreeNotes,
    companies: ['facebook', 'amazon', 'microsoft', 'google', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Subtree of Another Tree LeetCode recursive DFS',
    solved: false
  },
  {
    id: 'decode-ways',
    title: 'Decode Ways',
    description: 'A message containing letters from A-Z can be encoded into numbers using the following mapping: \'A\' -> "1", \'B\' -> "2", ..., \'Z\' -> "26". To decode an encoded message, all the digits must be grouped then mapped back into letters using the reverse of the mapping above (there may be multiple ways). Given a string s containing only digits, return the number of ways to decode it.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['String', 'Dynamic Programming'],
    examples: [
      { input: 's = "12"', output: '2', explanation: '"12" could be decoded as "AB" (1 2) or "L" (12)' },
      { input: 's = "226"', output: '3', explanation: '"226" could be decoded as "BZ" (2 26), "VF" (22 6), or "BBF" (2 2 6)' },
      { input: 's = "06"', output: '0', explanation: '"06" cannot be mapped to "F" because of the leading zero' }
    ],
    constraints: ['1 <= s.length <= 100', 's contains only digits and may contain leading zero(s)'],
    acceptance: '32.9%',
    solutions: decodeWaysSolutions,
    notes: decodeWaysNotes,
    companies: ['facebook', 'amazon', 'google', 'microsoft', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Decode Ways LeetCode dynamic programming',
    solved: false
  },
  {
    id: 'construct-binary-tree',
    title: 'Construct Binary Tree from Preorder and Inorder Traversal',
    description: 'Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.',
    difficulty: 'Medium',
    category: 'Tree',
    tags: ['Tree', 'Binary Tree', 'Array', 'Hash Table', 'Divide and Conquer'],
    examples: [
      { input: 'preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]', output: '[3,9,20,null,null,15,7]' },
      { input: 'preorder = [-1], inorder = [-1]', output: '[-1]' }
    ],
    constraints: ['1 <= preorder.length <= 3000', 'inorder.length == preorder.length', '-3000 <= preorder[i], inorder[i] <= 3000', 'preorder and inorder consist of unique values', 'Each value of inorder also appears in preorder', 'preorder is guaranteed to be the preorder traversal of the tree', 'inorder is guaranteed to be the inorder traversal of the tree'],
    acceptance: '62.4%',
    solutions: constructBinaryTreeSolutions,
    notes: constructBinaryTreeNotes,
    companies: ['facebook', 'amazon', 'microsoft', 'bloomberg', 'adobe'],
    frequency: 'High',
    youtubeQuery: 'Construct Binary Tree Preorder Inorder LeetCode',
    solved: false
  },
  {
    id: 'jump-game',
    title: 'Jump Game',
    description: 'You are given an integer array nums. You are initially positioned at the array\'s first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.',
    difficulty: 'Medium',
    category: 'Greedy',
    tags: ['Array', 'Dynamic Programming', 'Greedy'],
    examples: [
      { input: 'nums = [2,3,1,1,4]', output: 'true', explanation: 'Jump 1 step from index 0 to 1, then 3 steps to the last index' },
      { input: 'nums = [3,2,1,0,4]', output: 'false', explanation: 'You will always arrive at index 3 no matter what. Its maximum jump length is 0, which makes it impossible to reach the last index' }
    ],
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^5'],
    acceptance: '38.5%',
    solutions: jumpGameSolutions,
    notes: jumpGameNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'bloomberg'],
    frequency: 'Very High',
    youtubeQuery: 'Jump Game LeetCode greedy dynamic programming',
    solved: false
  },
  {
    id: 'combination-sum',
    title: 'Combination Sum',
    description: 'Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order. The same number may be chosen from candidates an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.',
    difficulty: 'Medium',
    category: 'Backtracking',
    tags: ['Array', 'Backtracking'],
    examples: [
      { input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]' },
      { input: 'candidates = [2,3,5], target = 8', output: '[[2,2,2,2],[2,3,3],[3,5]]' },
      { input: 'candidates = [2], target = 1', output: '[]' }
    ],
    constraints: ['1 <= candidates.length <= 30', '2 <= candidates[i] <= 40', 'All elements of candidates are distinct', '1 <= target <= 40'],
    acceptance: '70.8%',
    solutions: combinationSumSolutions,
    notes: combinationSumNotes,
    companies: ['amazon', 'facebook', 'airbnb', 'google', 'microsoft'],
    frequency: 'High',
    youtubeQuery: 'Combination Sum LeetCode backtracking recursion',
    solved: false
  },
  {
    id: 'serialize-deserialize-binary-tree',
    title: 'Serialize and Deserialize Binary Tree',
    description: 'Serialization is the process of converting a data structure or object into a sequence of bits so that it can be stored in a file or memory buffer, or transmitted across a network connection link to be reconstructed later in the same or another computer environment. Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. You just need to ensure that a binary tree can be serialized to a string and this string can be deserialized to the original tree structure.',
    difficulty: 'Hard',
    category: 'Tree',
    tags: ['Tree', 'Binary Tree', 'Design', 'String', 'BFS', 'DFS'],
    examples: [
      { input: 'root = [1,2,3,null,null,4,5]', output: '[1,2,3,null,null,4,5]' },
      { input: 'root = []', output: '[]' }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 10^4]', '-1000 <= Node.val <= 1000'],
    acceptance: '56.3%',
    solutions: serializeDeserializeBTSolutions,
    notes: serializeDeserializeBTNotes,
    companies: ['amazon', 'facebook', 'microsoft', 'google', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Serialize Deserialize Binary Tree LeetCode DFS BFS',
    solved: false
  },
  {
    id: 'partition-equal-subset-sum',
    title: 'Partition Equal Subset Sum',
    description: 'Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['Array', 'Dynamic Programming'],
    examples: [
      { input: 'nums = [1,5,11,5]', output: 'true', explanation: 'The array can be partitioned as [1, 5, 5] and [11]' },
      { input: 'nums = [1,2,3,5]', output: 'false', explanation: 'The array cannot be partitioned into equal sum subsets' }
    ],
    constraints: ['1 <= nums.length <= 200', '1 <= nums[i] <= 100'],
    acceptance: '47.1%',
    solutions: partitionEqualSubsetSumSolutions,
    notes: partitionEqualSubsetSumNotes,
    companies: ['amazon', 'facebook', 'google', 'microsoft', 'uber'],
    frequency: 'High',
    youtubeQuery: 'Partition Equal Subset Sum LeetCode 0/1 knapsack DP',
    solved: false
  },
  {
    id: 'binary-tree-right-side-view',
    title: 'Binary Tree Right Side View',
    description: 'Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.',
    difficulty: 'Medium',
    category: 'Tree',
    tags: ['Tree', 'Binary Tree', 'BFS', 'DFS', 'Depth-First Search', 'Breadth-First Search'],
    examples: [
      { input: 'root = [1,2,3,null,5,null,4]', output: '[1,3,4]' },
      { input: 'root = [1,null,3]', output: '[1,3]' },
      { input: 'root = []', output: '[]' }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 100]', '-100 <= Node.val <= 100'],
    acceptance: '63.5%',
    solutions: binaryTreeRightSideViewSolutions,
    notes: binaryTreeRightSideViewNotes,
    companies: ['amazon', 'facebook', 'microsoft', 'bloomberg', 'google'],
    frequency: 'Very High',
    youtubeQuery: 'Binary Tree Right Side View LeetCode BFS level order',
    solved: false
  },
  {
    id: 'word-break',
    title: 'Word Break',
    description: 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Note that the same word in the dictionary may be reused multiple times in the segmentation.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['String', 'Dynamic Programming', 'Hash Table', 'Trie', 'Memoization'],
    examples: [
      { input: 's = "leetcode", wordDict = ["leet","code"]', output: 'true', explanation: 'Return true because "leetcode" can be segmented as "leet code"' },
      { input: 's = "applepenapple", wordDict = ["apple","pen"]', output: 'true', explanation: 'Return true because "applepenapple" can be segmented as "apple pen apple"' },
      { input: 's = "catsandog", wordDict = ["cats","dog","sand","and","cat"]', output: 'false' }
    ],
    constraints: ['1 <= s.length <= 300', '1 <= wordDict.length <= 1000', '1 <= wordDict[i].length <= 20', 's and wordDict[i] consist of only lowercase English letters', 'All the strings of wordDict are unique'],
    acceptance: '45.7%',
    solutions: wordBreakSolutions,
    notes: wordBreakNotes,
    companies: ['amazon', 'google', 'facebook', 'microsoft', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Word Break LeetCode dynamic programming memoization',
    solved: false
  },
  {
    id: 'diameter-of-binary-tree',
    title: 'Diameter of Binary Tree',
    description: 'Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root. The length of a path between two nodes is represented by the number of edges between them.',
    difficulty: 'Easy',
    category: 'Tree',
    tags: ['Tree', 'Binary Tree', 'DFS', 'Depth-First Search'],
    examples: [
      { input: 'root = [1,2,3,4,5]', output: '3', explanation: 'The diameter is the path [4,2,1,3] or [5,2,1,3] with length 3' },
      { input: 'root = [1,2]', output: '1' }
    ],
    constraints: ['The number of nodes in the tree is in the range [1, 10^4]', '-100 <= Node.val <= 100'],
    acceptance: '57.2%',
    solutions: diameterOfBinaryTreeSolutions,
    notes: diameterOfBinaryTreeNotes,
    companies: ['facebook', 'amazon', 'google', 'microsoft', 'bloomberg'],
    frequency: 'Very High',
    youtubeQuery: 'Diameter of Binary Tree LeetCode DFS recursion',
    solved: false
  },
  {
    id: 'implement-trie',
    title: 'Implement Trie (Prefix Tree)',
    description: 'A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. There are various applications of this data structure, such as autocomplete and spellchecker. Implement the Trie class: Trie() Initializes the trie object. void insert(String word) Inserts the string word into the trie. boolean search(String word) Returns true if the string word is in the trie (i.e., was inserted before), and false otherwise. boolean startsWith(String prefix) Returns true if there is a previously inserted string word that has the prefix prefix, and false otherwise.',
    difficulty: 'Medium',
    category: 'Trie',
    tags: ['Hash Table', 'String', 'Design', 'Trie'],
    examples: [
      { input: '["Trie", "insert", "search", "search", "startsWith", "insert", "search"]\\n[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]', output: '[null, null, true, false, true, null, true]' }
    ],
    constraints: ['1 <= word.length, prefix.length <= 2000', 'word and prefix consist only of lowercase English letters', 'At most 3 * 10^4 calls in total will be made to insert, search, and startsWith'],
    acceptance: '63.8%',
    solutions: implementTrieSolutions,
    notes: implementTrieNotes,
    companies: ['amazon', 'google', 'microsoft', 'facebook', 'uber'],
    frequency: 'Very High',
    youtubeQuery: 'Implement Trie LeetCode prefix tree design',
    solved: false
  },
  {
    id: 'longest-palindromic-substring',
    title: 'Longest Palindromic Substring',
    description: 'Given a string s, return the longest palindromic substring in s.',
    difficulty: 'Medium',
    category: 'String',
    tags: ['String', 'Dynamic Programming'],
    examples: [
      { input: 's = "babad"', output: '"bab"', explanation: '"aba" is also a valid answer' },
      { input: 's = "cbbd"', output: '"bb"' }
    ],
    constraints: ['1 <= s.length <= 1000', 's consist of only digits and English letters'],
    acceptance: '33.2%',
    solutions: longestPalindromicSubstringSolutions,
    notes: longestPalindromicSubstringNotes,
    companies: ['amazon', 'microsoft', 'google', 'facebook', 'adobe'],
    frequency: 'Very High',
    youtubeQuery: 'Longest Palindromic Substring LeetCode expand around center',
    solved: false
  },
  {
    id: 'edit-distance',
    title: 'Edit Distance',
    description: 'Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have the following three operations permitted on a word: Insert a character, Delete a character, Replace a character.',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    tags: ['String', 'Dynamic Programming'],
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: '3', explanation: 'horse -> rorse (replace \'h\' with \'r\'), rorse -> rose (remove \'r\'), rose -> ros (remove \'e\')' },
      { input: 'word1 = "intention", word2 = "execution"', output: '5', explanation: 'intention -> inention (remove \'t\'), inention -> enention (replace \'i\' with \'e\'), enention -> exention (replace \'n\' with \'x\'), exention -> exection (replace \'n\' with \'c\'), exection -> execution (insert \'u\')' }
    ],
    constraints: ['0 <= word1.length, word2.length <= 500', 'word1 and word2 consist of lowercase English letters'],
    acceptance: '55.3%',
    solutions: editDistanceSolutions,
    notes: editDistanceNotes,
    companies: ['google', 'facebook', 'amazon', 'microsoft', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Edit Distance LeetCode dynamic programming Levenshtein',
    solved: false
  },
  {
    id: 'add-two-numbers',
    title: 'Add Two Numbers',
    description: 'You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list. You may assume the two numbers do not contain any leading zero, except the number 0 itself.',
    difficulty: 'Medium',
    category: 'Linked List',
    tags: ['Linked List', 'Math', 'Recursion'],
    examples: [
      { input: 'l1 = [2,4,3], l2 = [5,6,4]', output: '[7,0,8]', explanation: '342 + 465 = 807' },
      { input: 'l1 = [0], l2 = [0]', output: '[0]' },
      { input: 'l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]', output: '[8,9,9,9,0,0,0,1]' }
    ],
    constraints: ['The number of nodes in each linked list is in the range [1, 100]', '0 <= Node.val <= 9', 'It is guaranteed that the list represents a number that does not have leading zeros'],
    acceptance: '41.3%',
    solutions: addTwoNumbersSolutions,
    notes: addTwoNumbersNotes,
    companies: ['amazon', 'microsoft', 'facebook', 'google', 'apple'],
    frequency: 'Very High',
    youtubeQuery: 'Add Two Numbers LeetCode linked list carry simulation',
    solved: false
  }
];
