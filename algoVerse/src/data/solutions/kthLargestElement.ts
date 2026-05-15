import type { Solution, Notes } from '../../types';

export const kthLargestElementSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function findKthLargest(nums, k) {
    // Quick Select - Average O(n)
    const quickSelect = (left, right, kSmallest) => {
        if (left === right) return nums[left];
        
        // Random pivot for better average case
        const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
        const pivot = nums[pivotIndex];
        
        // Partition
        [nums[pivotIndex], nums[right]] = [nums[right], nums[pivotIndex]];
        let storeIndex = left;
        
        for (let i = left; i < right; i++) {
            if (nums[i] < pivot) {
                [nums[i], nums[storeIndex]] = [nums[storeIndex], nums[i]];
                storeIndex++;
            }
        }
        
        [nums[storeIndex], nums[right]] = [nums[right], nums[storeIndex]];
        
        // Recurse on correct side
        if (kSmallest === storeIndex) {
            return nums[storeIndex];
        } else if (kSmallest < storeIndex) {
            return quickSelect(left, storeIndex - 1, kSmallest);
        } else {
            return quickSelect(storeIndex + 1, right, kSmallest);
        }
    };
    
    return quickSelect(0, nums.length - 1, nums.length - k);
}

// Min heap approach - O(n log k)
function findKthLargestHeap(nums, k) {
    const minHeap = new MinPriorityQueue();
    
    for (const num of nums) {
        minHeap.enqueue(num);
        if (minHeap.size() > k) {
            minHeap.dequeue();
        }
    }
    
    return minHeap.front().element;
}`,
    explanation: 'QuickSelect: partition array, recurse on correct half. Average O(n). Heap: maintain k largest, return min.'
  },
  {
    language: 'python',
    code: `def findKthLargest(nums: List[int], k: int) -> int:
    import random
    
    def quick_select(left, right, k_smallest):
        if left == right:
            return nums[left]
        
        # Random pivot
        pivot_index = random.randint(left, right)
        pivot = nums[pivot_index]
        
        # Partition
        nums[pivot_index], nums[right] = nums[right], nums[pivot_index]
        store_index = left
        
        for i in range(left, right):
            if nums[i] < pivot:
                nums[i], nums[store_index] = nums[store_index], nums[i]
                store_index += 1
        
        nums[store_index], nums[right] = nums[right], nums[store_index]
        
        # Recurse
        if k_smallest == store_index:
            return nums[store_index]
        elif k_smallest < store_index:
            return quick_select(left, store_index - 1, k_smallest)
        else:
            return quick_select(store_index + 1, right, k_smallest)
    
    return quick_select(0, len(nums) - 1, len(nums) - k)

# Using heapq
def findKthLargestHeap(nums: List[int], k: int) -> int:
    import heapq
    return heapq.nlargest(k, nums)[-1]`,
    explanation: 'Python QuickSelect with random pivot, or heapq.nlargest for simplicity.'
  },
  {
    language: 'java',
    code: `public int findKthLargest(int[] nums, int k) {
    return quickSelect(nums, 0, nums.length - 1, nums.length - k);
}

private int quickSelect(int[] nums, int left, int right, int kSmallest) {
    if (left == right) return nums[left];
    
    Random random = new Random();
    int pivotIndex = left + random.nextInt(right - left + 1);
    int pivot = nums[pivotIndex];
    
    // Partition
    swap(nums, pivotIndex, right);
    int storeIndex = left;
    
    for (int i = left; i < right; i++) {
        if (nums[i] < pivot) {
            swap(nums, i, storeIndex);
            storeIndex++;
        }
    }
    
    swap(nums, storeIndex, right);
    
    if (kSmallest == storeIndex) {
        return nums[storeIndex];
    } else if (kSmallest < storeIndex) {
        return quickSelect(nums, left, storeIndex - 1, kSmallest);
    } else {
        return quickSelect(nums, storeIndex + 1, right, kSmallest);
    }
}

private void swap(int[] nums, int i, int j) {
    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}`,
    explanation: 'Java QuickSelect with random pivot for average O(n).'
  },
  {
    language: 'cpp',
    code: `int findKthLargest(vector<int>& nums, int k) {
    return quickSelect(nums, 0, nums.size() - 1, nums.size() - k);
}

int quickSelect(vector<int>& nums, int left, int right, int kSmallest) {
    if (left == right) return nums[left];
    
    // Random pivot
    int pivotIndex = left + rand() % (right - left + 1);
    int pivot = nums[pivotIndex];
    
    // Partition
    swap(nums[pivotIndex], nums[right]);
    int storeIndex = left;
    
    for (int i = left; i < right; i++) {
        if (nums[i] < pivot) {
            swap(nums[i], nums[storeIndex]);
            storeIndex++;
        }
    }
    
    swap(nums[storeIndex], nums[right]);
    
    if (kSmallest == storeIndex) {
        return nums[storeIndex];
    } else if (kSmallest < storeIndex) {
        return quickSelect(nums, left, storeIndex - 1, kSmallest);
    } else {
        return quickSelect(nums, storeIndex + 1, right, kSmallest);
    }
}

// Using priority queue - O(n log k)
int findKthLargestHeap(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    
    for (int num : nums) {
        minHeap.push(num);
        if (minHeap.size() > k) {
            minHeap.pop();
        }
    }
    
    return minHeap.top();
}`,
    explanation: 'C++ QuickSelect or min heap for k largest elements.'
  }
];

export const kthLargestElementNotes: Notes = {
  intuition: `Find kth largest = find (n-k)th smallest in sorted order. QuickSelect: partition array like QuickSort, but only recurse on side containing target. Average O(n) because we eliminate half each time. Alternatively, maintain min heap of k largest elements - top is kth largest. Heap is O(n log k), slower but simpler and guarantees performance.`,
  approaches: [
    {
      title: 'QuickSelect (Optimal Average)',
      description: 'Partition-based selection, recurse only on relevant side.',
      timeComplexity: 'O(n) average, O(n²) worst case',
      spaceComplexity: 'O(1) - in-place',
      steps: [
        'Choose random pivot to avoid worst case',
        'Partition array around pivot',
        'If pivot at position (n-k), return it',
        'If (n-k) < pivot position, recurse left',
        'If (n-k) > pivot position, recurse right',
        'Average case eliminates half each recursion'
      ]
    },
    {
      title: 'Min Heap',
      description: 'Maintain heap of k largest elements, top is kth largest.',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(k) for heap',
      steps: [
        'Create min heap',
        'For each element in array',
        'Add to heap',
        'If heap size > k, remove min',
        'Return top of heap (kth largest)'
      ]
    },
    {
      title: 'Sorting',
      description: 'Sort array, return nums[n-k].',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) or O(n) depending on sort',
      steps: [
        'Sort array in ascending order',
        'Return nums[n-k]',
        'Simple but not optimal'
      ]
    }
  ],
  keyPoints: [
    'kth largest = (n-k)th smallest',
    'QuickSelect average O(n) but worst O(n²)',
    'Random pivot improves average case',
    'Min heap guarantees O(n log k)',
    'QuickSelect modifies array in-place',
    'Heap approach doesn\'t modify input',
    'For small k, heap is very efficient'
  ],
  commonMistakes: [
    'Confusing kth largest with kth smallest',
    'Not using random pivot (gets worst case)',
    'Wrong partition logic',
    'Using max heap instead of min heap',
    'Not handling k > n or k < 1',
    'Sorting when QuickSelect is faster',
    'Off-by-one: k=1 is largest, not 0-indexed',
    'Wrong recursion termination'
  ],
  relatedProblems: [
    'Kth Smallest Element in a Sorted Matrix',
    'Top K Frequent Elements',
    'Find K Closest Elements',
    'Wiggle Sort II'
  ]
};
