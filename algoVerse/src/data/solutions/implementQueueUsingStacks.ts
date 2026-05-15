import type { Solution, Notes } from '../../types';

export const implementQueueUsingStacksSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `class MyQueue {
    constructor() {
        this.inStack = [];
        this.outStack = [];
    }
    
    push(x) {
        this.inStack.push(x);
    }
    
    pop() {
        this._moveElements();
        return this.outStack.pop();
    }
    
    peek() {
        this._moveElements();
        return this.outStack[this.outStack.length - 1];
    }
    
    empty() {
        return this.inStack.length === 0 && this.outStack.length === 0;
    }
    
    _moveElements() {
        if (this.outStack.length === 0) {
            while (this.inStack.length > 0) {
                this.outStack.push(this.inStack.pop());
            }
        }
    }
}`,
    explanation: 'Two stacks: inStack for push, outStack for pop/peek. Move elements only when outStack empty. Amortized O(1).'
  },
  {
    language: 'python',
    code: `class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []
    
    def push(self, x: int) -> None:
        self.in_stack.append(x)
    
    def pop(self) -> int:
        self._move_elements()
        return self.out_stack.pop()
    
    def peek(self) -> int:
        self._move_elements()
        return self.out_stack[-1]
    
    def empty(self) -> bool:
        return not self.in_stack and not self.out_stack
    
    def _move_elements(self) -> None:
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())`,
    explanation: 'Python queue implementation with lazy element transfer.'
  },
  {
    language: 'java',
    code: `class MyQueue {
    private Stack<Integer> inStack;
    private Stack<Integer> outStack;
    
    public MyQueue() {
        inStack = new Stack<>();
        outStack = new Stack<>();
    }
    
    public void push(int x) {
        inStack.push(x);
    }
    
    public int pop() {
        moveElements();
        return outStack.pop();
    }
    
    public int peek() {
        moveElements();
        return outStack.peek();
    }
    
    public boolean empty() {
        return inStack.isEmpty() && outStack.isEmpty();
    }
    
    private void moveElements() {
        if (outStack.isEmpty()) {
            while (!inStack.isEmpty()) {
                outStack.push(inStack.pop());
            }
        }
    }
}`,
    explanation: 'Java Stack-based queue with amortized O(1) operations.'
  },
  {
    language: 'cpp',
    code: `class MyQueue {
private:
    stack<int> inStack;
    stack<int> outStack;
    
    void moveElements() {
        if (outStack.empty()) {
            while (!inStack.empty()) {
                outStack.push(inStack.top());
                inStack.pop();
            }
        }
    }
    
public:
    MyQueue() {}
    
    void push(int x) {
        inStack.push(x);
    }
    
    int pop() {
        moveElements();
        int val = outStack.top();
        outStack.pop();
        return val;
    }
    
    int peek() {
        moveElements();
        return outStack.top();
    }
    
    bool empty() {
        return inStack.empty() && outStack.empty();
    }
};`,
    explanation: 'C++ efficient queue using two STL stacks.'
  }
];

export const implementQueueUsingStacksNotes: Notes = {
  intuition: `Queue is FIFO, stack is LIFO. Use two stacks: inStack for enqueue (push), outStack for dequeue (pop/peek). When dequeue needed and outStack empty, transfer all elements from inStack to outStack (reversing order). Now front of queue is at top of outStack. Amortized O(1): each element moved at most once from inStack to outStack.`,
  approaches: [
    {
      title: 'Two Stacks (Optimal)',
      description: 'inStack for push, outStack for pop/peek. Transfer elements lazily.',
      timeComplexity: 'O(1) amortized for all operations',
      spaceComplexity: 'O(n) for storing n elements',
      steps: [
        'push(x): inStack.push(x) - O(1)',
        'pop(): if outStack empty, move all from inStack; return outStack.pop()',
        'peek(): if outStack empty, move all from inStack; return outStack.top()',
        'empty(): return both stacks empty',
        'Move operation: while inStack not empty, pop and push to outStack'
      ]
    }
  ],
  keyPoints: [
    'Two stacks: inStack and outStack',
    'Push always to inStack (O(1))',
    'Pop/peek from outStack (amortized O(1))',
    'Transfer elements only when outStack empty',
    'Each element moved at most once',
    'Amortized analysis: total n pushes cost O(n)',
    'FIFO order maintained through double reversal'
  ],
  commonMistakes: [
    'Transferring elements on every operation (inefficient)',
    'Not checking if outStack empty before transfer',
    'Forgetting to transfer before peek',
    'Wrong amortized analysis',
    'Not handling empty queue',
    'Transferring wrong direction',
    'Clearing outStack before transfer'
  ],
  relatedProblems: [
    'Implement Stack using Queues',
    'Min Stack',
    'Max Stack',
    'Design Circular Queue'
  ]
};
