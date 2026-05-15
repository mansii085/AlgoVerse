import type { Solution, Notes } from '../../types';

export const courseScheduleIISolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function findOrder(numCourses, prerequisites) {
    const graph = Array(numCourses).fill(0).map(() => []);
    const inDegree = Array(numCourses).fill(0);
    
    for (const [course, prereq] of prerequisites) {
        graph[prereq].push(course);
        inDegree[course]++;
    }
    
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }
    
    const order = [];
    while (queue.length > 0) {
        const course = queue.shift();
        order.push(course);
        
        for (const next of graph[course]) {
            inDegree[next]--;
            if (inDegree[next] === 0) queue.push(next);
        }
    }
    
    return order.length === numCourses ? order : [];
}`,
    explanation: 'Topological sort using BFS (Kahn\'s algorithm). O(V+E) time and space'
  },
  {
    language: 'python',
    code: `class Solution:
    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:
        graph = defaultdict(list)
        in_degree = [0] * numCourses
        
        for course, prereq in prerequisites:
            graph[prereq].append(course)
            in_degree[course] += 1
        
        queue = deque([i for i in range(numCourses) if in_degree[i] == 0])
        order = []
        
        while queue:
            course = queue.popleft()
            order.append(course)
            
            for next_course in graph[course]:
                in_degree[next_course] -= 1
                if in_degree[next_course] == 0:
                    queue.append(next_course)
        
        return order if len(order) == numCourses else []`,
    explanation: 'Kahn\'s algorithm for topological sorting. O(V+E) time, O(V+E) space'
  },
  {
    language: 'java',
    code: `class Solution {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<Integer>[] graph = new ArrayList[numCourses];
        int[] inDegree = new int[numCourses];
        
        for (int i = 0; i < numCourses; i++) {
            graph[i] = new ArrayList<>();
        }
        
        for (int[] prereq : prerequisites) {
            graph[prereq[1]].add(prereq[0]);
            inDegree[prereq[0]]++;
        }
        
        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) queue.offer(i);
        }
        
        int[] order = new int[numCourses];
        int index = 0;
        
        while (!queue.isEmpty()) {
            int course = queue.poll();
            order[index++] = course;
            
            for (int next : graph[course]) {
                if (--inDegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }
        
        return index == numCourses ? order : new int[0];
    }
}`,
    explanation: 'BFS topological sort. O(V+E) time, O(V+E) space'
  },
  {
    language: 'cpp',
    code: `class Solution {
public:
    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> graph(numCourses);
        vector<int> inDegree(numCourses, 0);
        
        for (auto& prereq : prerequisites) {
            graph[prereq[1]].push_back(prereq[0]);
            inDegree[prereq[0]]++;
        }
        
        queue<int> q;
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) q.push(i);
        }
        
        vector<int> order;
        while (!q.empty()) {
            int course = q.front();
            q.pop();
            order.push_back(course);
            
            for (int next : graph[course]) {
                if (--inDegree[next] == 0) {
                    q.push(next);
                }
            }
        }
        
        return order.size() == numCourses ? order : vector<int>();
    }
};`,
    explanation: 'Kahn\'s algorithm implementation. O(V+E) time and space'
  }
];

export const courseScheduleIINotes: Notes = {
  intuition: `Find valid ordering of courses respecting prerequisites. This is topological sort - order nodes in DAG such that all edges go from earlier to later nodes. Use BFS starting from nodes with no prerequisites.`,
  
  approaches: [
    {
      title: 'BFS Topological Sort (Kahn\'s Algorithm)',
      description: 'Process nodes with no incoming edges, remove them and update neighbors',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      steps: [
        'Build adjacency list graph and in-degree array',
        'Add all nodes with in-degree 0 to queue',
        'While queue not empty: remove node, add to result',
        'For each neighbor, decrease in-degree',
        'If neighbor in-degree becomes 0, add to queue',
        'If processed all nodes, return order; else return []'
      ]
    },
    {
      title: 'DFS Topological Sort',
      description: 'DFS post-order traversal, add nodes after visiting all descendants',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      steps: [
        'Build adjacency list',
        'Use visited and recursion stack to detect cycles',
        'DFS from each unvisited node',
        'Add node to result after processing all descendants',
        'Reverse result at end (post-order)',
        'Return empty if cycle detected'
      ]
    }
  ],
  
  keyPoints: [
    'Topological sort only exists for DAGs (Directed Acyclic Graphs)',
    'If cycle exists, no valid ordering possible',
    'BFS (Kahn\'s) processes nodes level by level by dependency',
    'DFS adds nodes in reverse post-order',
    'Multiple valid orderings may exist',
    'V = numCourses, E = prerequisites.length'
  ],
  
  commonMistakes: [
    'Not checking if all courses processed (cycle detection)',
    'Confusing prerequisite direction in graph building',
    'Forgetting to initialize in-degree array',
    'In DFS, not reversing final result',
    'Not handling disconnected components'
  ],
  
  relatedProblems: [
    'Course Schedule',
    'Course Schedule III',
    'Alien Dictionary',
    'Minimum Height Trees',
    'Parallel Courses',
    'Sort Items by Groups Respecting Dependencies'
  ]
};