import type { Solution, Notes } from '../../types';

export const topKFrequentElementsSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function topKFrequent(nums, k) {
    // Count frequencies
    const freqMap = new Map();
    for (const num of nums) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }
    
    // Bucket sort approach - O(n)
    const buckets = Array(nums.length + 1).fill(null).map(() => []);
    
    for (const [num, freq] of freqMap) {
        buckets[freq].push(num);
    }
    
    // Collect top k from highest frequency
    const result = [];
    for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
        if (buckets[i].length > 0) {
            result.push(...buckets[i]);
        }
    }
    
    return result.slice(0, k);
}

// Min heap approach - O(n log k)
function topKFrequentHeap(nums, k) {
    const freqMap = new Map();
    for (const num of nums) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }
    
    // Use min heap of size k
    const minHeap = new MinPriorityQueue({ priority: x => x[1] });
    
    for (const [num, freq] of freqMap) {
        minHeap.enqueue([num, freq]);
        if (minHeap.size() > k) {
            minHeap.dequeue();
        }
    }
    
    return minHeap.toArray().map(x => x.element[0]);
}`,
    explanation: 'Bucket sort: group by frequency, collect from highest. O(n). Heap: maintain k largest frequencies.'
  },
  {
    language: 'python',
    code: `def topKFrequent(nums: List[int], k: int) -> List[int]:
    from collections import Counter
    
    # Count frequencies
    freq_map = Counter(nums)
    
    # Bucket sort
    buckets = [[] for _ in range(len(nums) + 1)]
    
    for num, freq in freq_map.items():
        buckets[freq].append(num)
    
    # Collect top k
    result = []
    for i in range(len(buckets) - 1, 0, -1):
        if buckets[i]:
            result.extend(buckets[i])
            if len(result) >= k:
                break
    
    return result[:k]

# Using heapq
def topKFrequentHeap(nums: List[int], k: int) -> List[int]:
    from collections import Counter
    import heapq
    
    freq_map = Counter(nums)
    return heapq.nlargest(k, freq_map.keys(), key=freq_map.get)`,
    explanation: 'Python Counter with bucket sort or heapq.nlargest.'
  },
  {
    language: 'java',
    code: `public int[] topKFrequent(int[] nums, int k) {
    // Count frequencies
    Map<Integer, Integer> freqMap = new HashMap<>();
    for (int num : nums) {
        freqMap.put(num, freqMap.getOrDefault(num, 0) + 1);
    }
    
    // Bucket sort
    List<Integer>[] buckets = new ArrayList[nums.length + 1];
    for (int i = 0; i < buckets.length; i++) {
        buckets[i] = new ArrayList<>();
    }
    
    for (Map.Entry<Integer, Integer> entry : freqMap.entrySet()) {
        buckets[entry.getValue()].add(entry.getKey());
    }
    
    // Collect top k
    List<Integer> result = new ArrayList<>();
    for (int i = buckets.length - 1; i >= 0 && result.size() < k; i--) {
        result.addAll(buckets[i]);
    }
    
    return result.stream().limit(k).mapToInt(i -> i).toArray();
}`,
    explanation: 'Java bucket sort with frequency-indexed array.'
  },
  {
    language: 'cpp',
    code: `vector<int> topKFrequent(vector<int>& nums, int k) {
    // Count frequencies
    unordered_map<int, int> freqMap;
    for (int num : nums) {
        freqMap[num]++;
    }
    
    // Bucket sort
    vector<vector<int>> buckets(nums.size() + 1);
    
    for (const auto& [num, freq] : freqMap) {
        buckets[freq].push_back(num);
    }
    
    // Collect top k
    vector<int> result;
    for (int i = buckets.size() - 1; i >= 0 && result.size() < k; i--) {
        if (!buckets[i].empty()) {
            result.insert(result.end(), buckets[i].begin(), buckets[i].end());
        }
    }
    
    result.resize(k);
    return result;
}

// Using priority queue
vector<int> topKFrequentHeap(vector<int>& nums, int k) {
    unordered_map<int, int> freqMap;
    for (int num : nums) {
        freqMap[num]++;
    }
    
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> minHeap;
    
    for (const auto& [num, freq] : freqMap) {
        minHeap.push({freq, num});
        if (minHeap.size() > k) {
            minHeap.pop();
        }
    }
    
    vector<int> result;
    while (!minHeap.empty()) {
        result.push_back(minHeap.top().second);
        minHeap.pop();
    }
    
    return result;
}`,
    explanation: 'C++ bucket sort for O(n) or heap for O(n log k).'
  }
];

export const topKFrequentElementsNotes: Notes = {
  intuition: `Find k most frequent elements. First count frequencies with hash map. Then use bucket sort: create array where index = frequency, value = list of numbers with that frequency. Traverse buckets from highest to lowest, collect k elements. This is O(n) time! Alternative: use min heap of size k to track k largest frequencies - O(n log k) but simpler.`,
  approaches: [
    {
      title: 'Bucket Sort (Optimal)',
      description: 'Group numbers by frequency in buckets, collect from highest frequency.',
      timeComplexity: 'O(n) where n = array length',
      spaceComplexity: 'O(n) for frequency map and buckets',
      steps: [
        'Count frequencies with hash map - O(n)',
        'Create buckets array of size n+1',
        'For each (num, freq) pair, add num to buckets[freq]',
        'Traverse buckets from high to low (n down to 1)',
        'Collect elements until have k elements',
        'Return first k elements'
      ]
    },
    {
      title: 'Min Heap',
      description: 'Maintain heap of k most frequent elements.',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(n) for frequency map, O(k) for heap',
      steps: [
        'Count frequencies - O(n)',
        'Create min heap of size k',
        'For each (num, freq) pair',
        'Add to heap',
        'If heap size > k, remove min',
        'Return elements in heap'
      ]
    },
    {
      title: 'QuickSelect',
      description: 'Partition by frequency to find kth most frequent.',
      timeComplexity: 'O(n) average',
      spaceComplexity: 'O(n)',
      steps: [
        'Count frequencies',
        'Convert to array of (num, freq) pairs',
        'Use QuickSelect to find k largest frequencies',
        'Return the k elements'
      ]
    }
  ],
  keyPoints: [
    'Bucket sort achieves O(n) time',
    'Buckets indexed by frequency',
    'Max frequency is n (all same element)',
    'Collect from highest frequency first',
    'Min heap alternative is O(n log k)',
    'Frequency map is always needed',
    'Result order doesn\'t matter'
  ],
  commonMistakes: [
    'Not using bucket sort (missing O(n) optimization)',
    'Wrong bucket size (should be n+1)',
    'Using max heap instead of min heap',
    'Sorting entire frequency map (O(n log n))',
    'Not handling ties correctly',
    'Wrong heap size (should maintain k elements)',
    'Collecting from lowest frequency instead of highest',
    'Off-by-one in bucket indexing'
  ],
  relatedProblems: [
    'Top K Frequent Words',
    'Kth Largest Element in an Array',
    'Sort Characters By Frequency',
    'Find K Pairs with Smallest Sums'
  ]
};
