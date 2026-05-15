import type { Solution, Notes } from '../../types';

export const accountsMergeSolutions: Solution[] = [
  {
    language: 'javascript',
    code: `function accountsMerge(accounts) {
    const emailToName = new Map();
    const graph = new Map();
    
    // Build graph
    for (const account of accounts) {
        const name = account[0];
        const firstEmail = account[1];
        
        for (let i = 1; i < account.length; i++) {
            const email = account[i];
            emailToName.set(email, name);
            
            if (!graph.has(email)) {
                graph.set(email, []);
            }
            if (!graph.has(firstEmail)) {
                graph.set(firstEmail, []);
            }
            
            // Connect first email with all others
            graph.get(email).push(firstEmail);
            graph.get(firstEmail).push(email);
        }
    }
    
    // DFS to find connected components
    const visited = new Set();
    const result = [];
    
    const dfs = (email, component) => {
        visited.add(email);
        component.push(email);
        
        for (const neighbor of graph.get(email) || []) {
            if (!visited.has(neighbor)) {
                dfs(neighbor, component);
            }
        }
    };
    
    for (const email of graph.keys()) {
        if (!visited.has(email)) {
            const component = [];
            dfs(email, component);
            component.sort();
            result.push([emailToName.get(email), ...component]);
        }
    }
    
    return result;
}`,
    explanation: 'Build graph of emails. DFS to find connected components (merged accounts). Sort emails in each.'
  },
  {
    language: 'python',
    code: `def accountsMerge(accounts: List[List[str]]) -> List[List[str]]:
    from collections import defaultdict
    
    email_to_name = {}
    graph = defaultdict(list)
    
    # Build graph
    for account in accounts:
        name = account[0]
        first_email = account[1]
        
        for email in account[1:]:
            email_to_name[email] = name
            graph[email].append(first_email)
            graph[first_email].append(email)
    
    # DFS
    visited = set()
    result = []
    
    def dfs(email, component):
        visited.add(email)
        component.append(email)
        for neighbor in graph[email]:
            if neighbor not in visited:
                dfs(neighbor, component)
    
    for email in graph:
        if email not in visited:
            component = []
            dfs(email, component)
            component.sort()
            result.append([email_to_name[email]] + component)
    
    return result`,
    explanation: 'Python graph DFS with defaultdict for clean email grouping.'
  },
  {
    language: 'java',
    code: `public List<List<String>> accountsMerge(List<List<String>> accounts) {
    Map<String, String> emailToName = new HashMap<>();
    Map<String, List<String>> graph = new HashMap<>();
    
    // Build graph
    for (List<String> account : accounts) {
        String name = account.get(0);
        String firstEmail = account.get(1);
        
        for (int i = 1; i < account.size(); i++) {
            String email = account.get(i);
            emailToName.put(email, name);
            
            graph.putIfAbsent(email, new ArrayList<>());
            graph.putIfAbsent(firstEmail, new ArrayList<>());
            
            graph.get(email).add(firstEmail);
            graph.get(firstEmail).add(email);
        }
    }
    
    // DFS
    Set<String> visited = new HashSet<>();
    List<List<String>> result = new ArrayList<>();
    
    for (String email : graph.keySet()) {
        if (!visited.contains(email)) {
            List<String> component = new ArrayList<>();
            dfs(email, graph, visited, component);
            Collections.sort(component);
            component.add(0, emailToName.get(email));
            result.add(component);
        }
    }
    
    return result;
}

private void dfs(String email, Map<String, List<String>> graph, 
                 Set<String> visited, List<String> component) {
    visited.add(email);
    component.add(email);
    
    for (String neighbor : graph.get(email)) {
        if (!visited.contains(neighbor)) {
            dfs(neighbor, graph, visited, component);
        }
    }
}`,
    explanation: 'Java DFS on email graph for account merging.'
  },
  {
    language: 'cpp',
    code: `vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) {
    unordered_map<string, string> emailToName;
    unordered_map<string, vector<string>> graph;
    
    // Build graph
    for (const auto& account : accounts) {
        string name = account[0];
        string firstEmail = account[1];
        
        for (int i = 1; i < account.size(); i++) {
            string email = account[i];
            emailToName[email] = name;
            graph[email].push_back(firstEmail);
            graph[firstEmail].push_back(email);
        }
    }
    
    // DFS
    unordered_set<string> visited;
    vector<vector<string>> result;
    
    function<void(const string&, vector<string>&)> dfs = 
        [&](const string& email, vector<string>& component) {
        visited.insert(email);
        component.push_back(email);
        
        for (const string& neighbor : graph[email]) {
            if (visited.find(neighbor) == visited.end()) {
                dfs(neighbor, component);
            }
        }
    };
    
    for (const auto& [email, _] : graph) {
        if (visited.find(email) == visited.end()) {
            vector<string> component;
            dfs(email, component);
            sort(component.begin(), component.end());
            component.insert(component.begin(), emailToName[email]);
            result.push_back(component);
        }
    }
    
    return result;
}`,
    explanation: 'C++ lambda DFS for email graph traversal.'
  }
];

export const accountsMergeNotes: Notes = {
  intuition: `Accounts with common emails belong to same person. Model as graph: emails are nodes, edges connect emails in same account. Find connected components using DFS/BFS - each component is one person's merged account. Build graph where first email of each account connects to all others. Then DFS from unvisited emails to find all connected emails.`,
  approaches: [
    {
      title: 'DFS on Email Graph',
      description: 'Build undirected graph of emails, find connected components with DFS.',
      timeComplexity: 'O(N × K log K) where N = accounts, K = max emails per account',
      spaceComplexity: 'O(N × K) for graph and visited set',
      steps: [
        'Build graph: for each account, connect first email to all others',
        'Create emailToName map for output',
        'For each unvisited email in graph',
        'Start DFS to collect all connected emails (component)',
        'Sort emails in component',
        'Add [name, ...sorted emails] to result',
        'Return result'
      ]
    },
    {
      title: 'Union-Find',
      description: 'Use disjoint set to group emails, union emails in same account.',
      timeComplexity: 'O(N × K × α(N)) where α is inverse Ackermann',
      spaceComplexity: 'O(N × K)',
      steps: [
        'Create Union-Find structure',
        'For each account, union all emails',
        'Group emails by root parent',
        'Sort each group',
        'Build result with names'
      ]
    }
  ],
  keyPoints: [
    'Graph problem: emails as nodes, shared account as edges',
    'Connected components = merged accounts',
    'Connect first email to all others in account',
    'DFS/BFS finds all emails in component',
    'Must sort emails in final result',
    'Map email to name for output',
    'Union-Find also works well'
  ],
  commonMistakes: [
    'Not connecting all emails in account',
    'Forgetting to sort emails in result',
    'Wrong graph construction (directed vs undirected)',
    'Not handling accounts with single email',
    'Not deduplicating emails in final result',
    'Wrong component grouping',
    'Forgetting name in output',
    'Building wrong edge connections'
  ],
  relatedProblems: [
    'Number of Provinces',
    'Redundant Connection',
    'Similar String Groups',
    'Sentence Similarity II'
  ]
};
