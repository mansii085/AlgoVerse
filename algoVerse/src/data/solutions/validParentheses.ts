import type { Problem } from '../../types';

export const validParenthesesSolutions: Problem = {
  id: 'valid-parentheses',
  title: 'Valid Parentheses',
  description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
  difficulty: 'Easy',
  category: 'Stack',
  tags: ['String', 'Stack'],
  companies: ['Amazon', 'Microsoft', 'Google', 'Facebook', 'Bloomberg'],
  frequency: 'Very High',
  examples: [
    {
      input: 's = "()"',
      output: 'true'
    },
    {
      input: 's = "()[]{}"',
      output: 'true'
    },
    {
      input: 's = "(]"',
      output: 'false'
    },
    {
      input: 's = "([)]"',
      output: 'false'
    }
  ],
  constraints: [
    '1 <= s.length <= 10^4',
    's consists of parentheses only \'()[]{}\'.'
  ],
  acceptance: '40.6%',
  notes: {
    intuition: 'Use a stack to keep track of opening brackets. When we encounter a closing bracket, check if it matches the most recent opening bracket (top of stack). This follows Last-In-First-Out (LIFO) principle.',
    approaches: [
      {
        title: 'Stack (Optimal)',
        description: 'Use a stack to match opening and closing brackets.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        steps: [
          'Create an empty stack',
          'Create a map of closing to opening brackets',
          'Iterate through each character:',
          '  If opening bracket: push to stack',
          '  If closing bracket: check if stack top matches',
          '  If no match or empty stack: return false',
          'After iteration, stack should be empty',
          'Return stack.length === 0'
        ]
      }
    ],
    keyPoints: [
      'Stack is perfect for matching pairs',
      'Process brackets from left to right',
      'Each closing bracket must match most recent opening',
      'Stack must be empty at the end for valid string',
      'Use hash map for efficient bracket matching'
    ],
    commonMistakes: [
      'Not checking if stack is empty before popping',
      'Forgetting to check if stack is empty at the end',
      'Not handling all three types of brackets',
      'Using wrong data structure (queue instead of stack)'
    ],
    relatedProblems: [
      'generate-parentheses',
      'longest-valid-parentheses',
      'remove-invalid-parentheses'
    ]
  },
  solutions: [
    {
      language: 'javascript',
      code: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
    const stack = [];
    const pairs = {
        ')': '(',
        '}': '{',
        ']': '['
    };
    
    for (const char of s) {
        // If closing bracket
        if (char in pairs) {
            // Check if stack is empty or top doesn't match
            if (stack.length === 0 || stack[stack.length - 1] !== pairs[char]) {
                return false;
            }
            stack.pop(); // Remove matched opening bracket
        } else {
            // Opening bracket - push to stack
            stack.push(char);
        }
    }
    
    // Valid if stack is empty (all brackets matched)
    return stack.length === 0;
}

// Test cases
console.log(isValid("()"));       // true
console.log(isValid("()[]{}"));   // true
console.log(isValid("(]"));       // false
console.log(isValid("([)]"));     // false`,
      explanation: 'JavaScript solution using array as stack. Check if character is closing bracket by looking it up in pairs object.'
    },
    {
      language: 'python',
      code: `def isValid(s: str) -> bool:
    """
    Validate parentheses using stack.
    Time: O(n), Space: O(n)
    """
    stack = []
    # Map closing brackets to their opening counterparts
    pairs = {
        ')': '(',
        '}': '{',
        ']': '['
    }
    
    for char in s:
        # If closing bracket
        if char in pairs:
            # Check if stack is empty or top doesn't match
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()  # Remove matched opening bracket
        else:
            # Opening bracket - push to stack
            stack.append(char)
    
    # Valid if all brackets matched (stack empty)
    return len(stack) == 0

# Test cases
print(isValid("()"))        # True
print(isValid("()[]{}"))    # True
print(isValid("(]"))        # False
print(isValid("([)]"))      # False`,
      explanation: 'Python solution using list as stack. Use \'in\' operator to check dictionary membership.'
    },
    {
      language: 'java',
      code: `class Solution {
    /**
     * Validate parentheses using Stack
     * Time: O(n), Space: O(n)
     */
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        Map<Character, Character> pairs = new HashMap<>();
        pairs.put(')', '(');
        pairs.put('}', '{');
        pairs.put(']', '[');
        
        for (char c : s.toCharArray()) {
            // If closing bracket
            if (pairs.containsKey(c)) {
                // Check if stack is empty or top doesn't match
                if (stack.isEmpty() || stack.peek() != pairs.get(c)) {
                    return false;
                }
                stack.pop(); // Remove matched opening bracket
            } else {
                // Opening bracket - push to stack
                stack.push(c);
            }
        }
        
        // Valid if stack is empty
        return stack.isEmpty();
    }
}

// Alternative using switch statement
class SolutionAlt {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        
        return stack.isEmpty();
    }
}`,
      explanation: 'Java solution using Stack class. HashMap provides clean bracket matching. Alternative shows switch-based approach.'
    },
    {
      language: 'cpp',
      code: `class Solution {
public:
    /**
     * Validate parentheses using stack
     * Time: O(n), Space: O(n)
     */
    bool isValid(string s) {
        stack<char> st;
        unordered_map<char, char> pairs = {
            {')', '('},
            {'}', '{'},
            {']', '['}
        };
        
        for (char c : s) {
            // If closing bracket
            if (pairs.find(c) != pairs.end()) {
                // Check if stack is empty or top doesn't match
                if (st.empty() || st.top() != pairs[c]) {
                    return false;
                }
                st.pop(); // Remove matched opening bracket
            } else {
                // Opening bracket - push to stack
                st.push(c);
            }
        }
        
        // Valid if stack is empty
        return st.empty();
    }
};

// More concise version
class SolutionConcise {
public:
    bool isValid(string s) {
        stack<char> st;
        
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else if (st.empty()) {
                return false;
            } else if (c == ')' && st.top() == '(') {
                st.pop();
            } else if (c == '}' && st.top() == '{') {
                st.pop();
            } else if (c == ']' && st.top() == '[') {
                st.pop();
            } else {
                return false;
            }
        }
        
        return st.empty();
    }
};`,
      explanation: 'C++ solution using STL stack. unordered_map for O(1) lookups. Alternative version with explicit comparisons.'
    }
  ]
};
