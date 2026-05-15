import type { Solution, Notes } from '../../types';

export const courseScheduleSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function canFinish(numCourses, prerequisites) {
    // Build adjacency list
    const graph = Array.from({ length: numCourses }, () => []);
    const inDegree = new Array(numCourses).fill(0);
    
    for (const [course, prereq] of prerequisites) {
        graph[prereq].push(course);
        inDegree[course]++;
    }
    
    // Kahn's algorithm (BFS topological sort)
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) {
            queue.push(i);
        }
    }
    
    let processed = 0;
    while (queue.length > 0) {
        const course = queue.shift();
        processed++;
        
        for (const next of graph[course]) {
            inDegree[next]--;
            if (inDegree[next] === 0) {
                queue.push(next);
            }
        }
    }
    
    return processed === numCourses;
}`,
    explanation: 'Topological sort using BFS (Kahn\'s algorithm). Can finish if no cycle (process all courses).'
  },
  {
    language: 'python',
    code: `def canFinish(numCourses: int, prerequisites: List[List[int]]) -> bool:
    from collections import deque, defaultdict
    
    # Build graph
    graph = defaultdict(list)
    in_degree = [0] * numCourses
    
    for course, prereq in prerequisites:
        graph[prereq].append(course)
        in_degree[course] += 1
    
    # Kahn's algorithm
    queue = deque([i for i in range(numCourses) if in_degree[i] == 0])
    processed = 0
    
    while queue:
        course = queue.popleft()
        processed += 1
        
        for next_course in graph[course]:
            in_degree[next_course] -= 1
            if in_degree[next_course] == 0:
                queue.append(next_course)
    
    return processed == numCourses`,
    explanation: 'Python topological sort with deque for efficient queue operations.'
  },
  {
    language: 'java',
    code: `public boolean canFinish(int numCourses, int[][] prerequisites) {
    // Build graph
    List<List<Integer>> graph = new ArrayList<>();
    int[] inDegree = new int[numCourses];
    
    for (int i = 0; i < numCourses; i++) {
        graph.add(new ArrayList<>());
    }
    
    for (int[] pair : prerequisites) {
        graph.get(pair[1]).add(pair[0]);
        inDegree[pair[0]]++;
    }
    
    // Kahn's algorithm
    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < numCourses; i++) {
        if (inDegree[i] == 0) {
            queue.offer(i);
        }
    }
    
    int processed = 0;
    while (!queue.isEmpty()) {
        int course = queue.poll();
        processed++;
        
        for (int next : graph.get(course)) {
            inDegree[next]--;
            if (inDegree[next] == 0) {
                queue.offer(next);
            }
        }
    }
    
    return processed == numCourses;
}`,
    explanation: 'Java implementation with ArrayList adjacency list.'
  },
  {
    language: 'cpp',
    code: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    // Build graph
    vector<vector<int>> graph(numCourses);
    vector<int> inDegree(numCourses, 0);
    
    for (const auto& pair : prerequisites) {
        graph[pair[1]].push_back(pair[0]);
        inDegree[pair[0]]++;
    }
    
    // Kahn's algorithm
    queue<int> q;
    for (int i = 0; i < numCourses; i++) {
        if (inDegree[i] == 0) {
            q.push(i);
        }
    }
    
    int processed = 0;
    while (!q.empty()) {
        int course = q.front();
        q.pop();
        processed++;
        
        for (int next : graph[course]) {
            inDegree[next]--;
            if (inDegree[next] == 0) {
                q.push(next);
            }
        }
    }
    
    return processed == numCourses;
}`,
    explanation: 'C++ topological sort with STL queue and vectors.'
  }
];

export const courseScheduleNotes: Notes = {
  intuition: `Course scheduling is cycle detection in directed graph. Each course is a node, prerequisite is edge. Can finish all courses if and only if no cycle exists (acyclic graph allows topological ordering). Use Kahn's algorithm (BFS topological sort): start with courses having no prerequisites (in-degree 0), process them, reduce in-degree of dependent courses, continue until all processed or stuck (cycle detected).`,
  approaches: [
    {
      title: 'Topological Sort (Kahn\'s Algorithm - BFS)',
      description: 'Process courses with no prerequisites, reduce dependencies, detect if all courses processed.',
      timeComplexity: 'O(V + E) where V = courses, E = prerequisites',
      spaceComplexity: 'O(V + E) for graph and queue',
      steps: [
        'Build adjacency list and compute in-degree for each course',
        'Enqueue all courses with in-degree 0',
        'While queue not empty',
        'Dequeue course, increment processed count',
        'For each dependent course, reduce in-degree',
        'If in-degree becomes 0, enqueue',
        'Return true if processed == numCourses'
      ]
    },
    {
      title: 'DFS Cycle Detection',
      description: 'Use DFS with three states: unvisited, visiting, visited. Cycle if visit a "visiting" node.',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V) for recursion + states',
      steps: [
        'Build adjacency list',
        'Maintain state array: 0=unvisited, 1=visiting, 2=visited',
        'For each unvisited course, start DFS',
        'Mark as visiting, explore neighbors',
        'If neighbor is visiting, cycle detected',
        'Mark as visited after exploring all',
        'Return true if no cycle found'
      ]
    }
  ],
  keyPoints: [
    'Graph representation: adjacency list from prerequisites',
    'Kahn\'s algorithm: BFS topological sort',
    'In-degree = number of prerequisites',
    'Start with courses having no prerequisites',
    'If can\'t process all courses, cycle exists',
    'DFS alternative: detect back edges',
    'Both approaches O(V+E) time'
  ],
  commonMistakes: [
    'Building graph in wrong direction (edge from course to prereq)',
    'Not checking if all courses processed (returning early)',
    'Forgetting to track in-degree',
    'Using wrong data structure for queue',
    'In DFS, not maintaining three states properly',
    'Not handling disconnected components in DFS',
    'Confusing prerequisites order [course, prereq] vs [prereq, course]'
  ],
  relatedProblems: [
    'Course Schedule II',
    'Course Schedule IV',
    'Find Eventual Safe States',
    'Alien Dictionary'
  ]
};
