import type { Solution, Notes } from '../../types';

export const minStackSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = []; // Tracks minimum at each level
    }
    
    push(val) {
        this.stack.push(val);
        
        // Update min stack
        if (this.minStack.length === 0 || val <= this.minStack[this.minStack.length - 1]) {
            this.minStack.push(val);
        }
    }
    
    pop() {
        const val = this.stack.pop();
        
        // Remove from min stack if it was the minimum
        if (val === this.minStack[this.minStack.length - 1]) {
            this.minStack.pop();
        }
        
        return val;
    }
    
    top() {
        return this.stack[this.stack.length - 1];
    }
    
    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}

// Alternative: Store (value, currentMin) pairs
class MinStackPairs {
    constructor() {
        this.stack = []; // Store [value, minAtThisLevel]
    }
    
    push(val) {
        if (this.stack.length === 0) {
            this.stack.push([val, val]);
        } else {
            const currentMin = Math.min(val, this.stack[this.stack.length - 1][1]);
            this.stack.push([val, currentMin]);
        }
    }
    
    pop() {
        return this.stack.pop()[0];
    }
    
    top() {
        return this.stack[this.stack.length - 1][0];
    }
    
    getMin() {
        return this.stack[this.stack.length - 1][1];
    }
}`,
    explanation: 'Two stacks: main stack and min stack. Min stack tracks minimum at each level. Both O(1).'
  },
  {
    language: 'python',
    code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []
    
    def push(self, val: int) -> None:
        self.stack.append(val)
        
        if not self.min_stack or val <= self.min_stack[-1]:
            self.min_stack.append(val)
    
    def pop(self) -> None:
        val = self.stack.pop()
        
        if val == self.min_stack[-1]:
            self.min_stack.pop()
    
    def top(self) -> int:
        return self.stack[-1]
    
    def getMin(self) -> int:
        return self.min_stack[-1]

# Using tuples
class MinStackTuples:
    def __init__(self):
        self.stack = []
    
    def push(self, val: int) -> None:
        if not self.stack:
            self.stack.append((val, val))
        else:
            current_min = min(val, self.stack[-1][1])
            self.stack.append((val, current_min))
    
    def pop(self) -> None:
        self.stack.pop()
    
    def top(self) -> int:
        return self.stack[-1][0]
    
    def getMin(self) -> int:
        return self.stack[-1][1]`,
    explanation: 'Python min stack with separate tracking or tuple storage.'
  },
  {
    language: 'java',
    code: `class MinStack {
    private Stack<Integer> stack;
    private Stack<Integer> minStack;
    
    public MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }
    
    public void push(int val) {
        stack.push(val);
        
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }
    
    public void pop() {
        int val = stack.pop();
        
        if (val == minStack.peek()) {
            minStack.pop();
        }
    }
    
    public int top() {
        return stack.peek();
    }
    
    public int getMin() {
        return minStack.peek();
    }
}

// Using pairs
class MinStackPairs {
    private Stack<int[]> stack;
    
    public MinStackPairs() {
        stack = new Stack<>();
    }
    
    public void push(int val) {
        if (stack.isEmpty()) {
            stack.push(new int[]{val, val});
        } else {
            int currentMin = Math.min(val, stack.peek()[1]);
            stack.push(new int[]{val, currentMin});
        }
    }
    
    public void pop() {
        stack.pop();
    }
    
    public int top() {
        return stack.peek()[0];
    }
    
    public int getMin() {
        return stack.peek()[1];
    }
}`,
    explanation: 'Java two-stack approach or pair storage for min tracking.'
  },
  {
    language: 'cpp',
    code: `class MinStack {
private:
    stack<int> st;
    stack<int> minSt;
    
public:
    MinStack() {}
    
    void push(int val) {
        st.push(val);
        
        if (minSt.empty() || val <= minSt.top()) {
            minSt.push(val);
        }
    }
    
    void pop() {
        int val = st.top();
        st.pop();
        
        if (val == minSt.top()) {
            minSt.pop();
        }
    }
    
    int top() {
        return st.top();
    }
    
    int getMin() {
        return minSt.top();
    }
};

// Using pairs
class MinStackPairs {
private:
    stack<pair<int, int>> st; // {value, currentMin}
    
public:
    MinStackPairs() {}
    
    void push(int val) {
        if (st.empty()) {
            st.push({val, val});
        } else {
            int currentMin = min(val, st.top().second);
            st.push({val, currentMin});
        }
    }
    
    void pop() {
        st.pop();
    }
    
    int top() {
        return st.top().first;
    }
    
    int getMin() {
        return st.top().second;
    }
};`,
    explanation: 'C++ dual stack or pair-based min stack implementation.'
  }
];

export const minStackNotes: Notes = {
  intuition: `Need O(1) for all operations including getMin. Can't iterate to find min (would be O(n)). Solution: maintain auxiliary min stack that tracks minimum at each level. When push: if new value ≤ current min, push to both stacks. When pop: if popping current min, pop from both. Alternative: store (value, currentMin) pairs in single stack. Both achieve O(1) for all operations.`,
  approaches: [
    {
      title: 'Two Stacks',
      description: 'Main stack for values, min stack tracks minimum at each level.',
      timeComplexity: 'O(1) for all operations',
      spaceComplexity: 'O(n) for both stacks, worst case O(2n)',
      steps: [
        'push(val): push to main stack; if val ≤ minStack.top, push to minStack',
        'pop(): pop from main; if value == minStack.top, pop from minStack',
        'top(): return main.top()',
        'getMin(): return minStack.top()',
        'Min stack may have fewer elements (only stores new minimums)'
      ]
    },
    {
      title: 'Single Stack with Pairs',
      description: 'Store (value, currentMin) pairs in one stack.',
      timeComplexity: 'O(1) for all operations',
      spaceComplexity: 'O(n) - one stack with pairs',
      steps: [
        'push(val): compute currentMin = min(val, previous min)',
        'Push (val, currentMin) pair',
        'pop(): pop pair',
        'top(): return pair.first',
        'getMin(): return pair.second',
        'Every element stores its own min context'
      ]
    }
  ],
  keyPoints: [
    'All operations must be O(1)',
    'Min stack tracks minimum at each level',
    'Only push to min stack when new minimum',
    'Important: use ≤ not < when comparing',
    'Handles duplicate minimums correctly',
    'Space tradeoff for time efficiency',
    'Pair approach simpler but more space'
  ],
  commonMistakes: [
    'Using < instead of ≤ (fails with duplicate mins)',
    'Not syncing pop operations correctly',
    'Trying to recalculate min on pop (O(n))',
    'Wrong min stack update logic',
    'Not handling empty stack',
    'Popping from min stack when shouldn\'t',
    'Forgetting to push to min stack on first element',
    'Integer overflow in comparisons'
  ],
  relatedProblems: [
    'Max Stack',
    'Min Stack with O(1) Space',
    'Design a Stack With Increment Operation',
    'Implement Queue using Stacks'
  ]
};
