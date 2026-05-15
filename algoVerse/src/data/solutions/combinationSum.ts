import type { Solution, Notes } from '../../types';

export const combinationSumSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function combinationSum(candidates, target) {
    const result = [];
    
    function backtrack(start, current, sum) {
        if (sum === target) {
            result.push([...current]);
            return;
        }
        if (sum > target) return;
        
        for (let i = start; i < candidates.length; i++) {
            current.push(candidates[i]);
            backtrack(i, current, sum + candidates[i]);
            current.pop();
        }
    }
    
    backtrack(0, [], 0);
    return result;
}`,
    explanation: 'Backtracking with reusable elements. O(n^(t/m)) time where t=target, m=min candidate'
  },
  {
    language: 'python',
    code: `class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        result = []
        
        def backtrack(start, current, total):
            if total == target:
                result.append(current[:])
                return
            if total > target:
                return
            
            for i in range(start, len(candidates)):
                current.append(candidates[i])
                backtrack(i, current, total + candidates[i])
                current.pop()
        
        backtrack(0, [], 0)
        return result`,
    explanation: 'Recursive backtracking allowing reuse. O(n^(t/m)) time complexity'
  },
  {
    language: 'java',
    code: `class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }
    
    private void backtrack(int[] candidates, int target, int start, 
                          List<Integer> current, List<List<Integer>> result) {
        if (target == 0) {
            result.add(new ArrayList<>(current));
            return;
        }
        if (target < 0) return;
        
        for (int i = start; i < candidates.length; i++) {
            current.add(candidates[i]);
            backtrack(candidates, target - candidates[i], i, current, result);
            current.remove(current.size() - 1);
        }
    }
}`,
    explanation: 'Backtracking exploring all valid combinations. O(n^(t/m)) time'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        vector<vector<int>> result;
        vector<int> current;
        backtrack(candidates, target, 0, current, result);
        return result;
    }
    
private:
    void backtrack(vector<int>& candidates, int target, int start,
                   vector<int>& current, vector<vector<int>>& result) {
        if (target == 0) {
            result.push_back(current);
            return;
        }
        if (target < 0) return;
        
        for (int i = start; i < candidates.size(); i++) {
            current.push_back(candidates[i]);
            backtrack(candidates, target - candidates[i], i, current, result);
            current.pop_back();
        }
    }
};`,
    explanation: 'Backtracking with unlimited element reuse. O(n^(t/m)) time'
  }
];

export const combinationSumNotes: Notes = {
  intuition: `Find all combinations summing to target, allowing unlimited reuse. Use backtracking to explore all possibilities, pruning when sum exceeds target. Pass index to avoid duplicate combinations.`,
  
  approaches: [
    {
      title: 'Backtracking with Start Index',
      description: 'Recursively try adding each candidate, allowing reuse by not incrementing start',
      timeComplexity: 'O(n^(t/m))',
      spaceComplexity: 'O(t/m)',
      steps: [
        'Use backtracking with start index to avoid duplicates',
        'Base case: if sum equals target, add to result',
        'Pruning: if sum > target, return',
        'For each candidate from start to end:',
        '  Add candidate to current combination',
        '  Recurse with same start index (allowing reuse)',
        '  Remove candidate (backtrack)',
        't = target, m = minimum candidate value'
      ]
    },
    {
      title: 'DP Approach',
      description: 'Build combinations bottom-up for each target value',
      timeComplexity: 'O(n * t²)',
      spaceComplexity: 'O(t²)',
      steps: [
        'Create dp array where dp[i] = all combinations summing to i',
        'Initialize dp[0] = [[]]',
        'For each target from 1 to target:',
        '  For each candidate:',
        '    If candidate <= target:',
        '      Add candidate to each combination in dp[target - candidate]',
        'Less intuitive than backtracking'
      ]
    }
  ],
  
  keyPoints: [
    'Can reuse same element unlimited times',
    'Pass start index, not start+1, to allow reuse',
    'Avoid duplicates by only considering candidates >= previous',
    'Prune early when sum exceeds target',
    'Time complexity hard to analyze precisely (exponential)',
    'Space proportional to recursion depth (O(t/m))',
    'Result combinations can be in any order'
  ],
  
  commonMistakes: [
    'Using start+1 instead of i, preventing element reuse',
    'Not making copy when adding to result',
    'Not pruning when sum > target',
    'Forgetting to backtrack (remove element)',
    'Not avoiding duplicates in result'
  ],
  
  relatedProblems: [
    'Combination Sum II',
    'Combination Sum III',
    'Combination Sum IV',
    'Subsets',
    'Permutations'
  ]
};
