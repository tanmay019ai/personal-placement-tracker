const dsaTopics = [
  'Arrays: Two Pointers & Sliding Window',
  'Strings: Anagrams & Palindromes',
  'Hashmaps: Frequency & Prefix Sums',
  'Linked List: Reversal & Cycle Detection',
  'Stacks & Queues: Next Greater Element',
  'Trees: Traversal & Views',
  'Trees: BST Properties & LCA',
  'Graphs: BFS & DFS',
  'Graphs: Shortest Path Algorithms',
  'DP: 1D Memoization',
  'DP: 2D Grid & Knapsack',
  'Backtracking: Subsets & Permutations'
];

const oopsTopics = [
  'Classes, Objects, & Constructors',
  'Encapsulation & Access Modifiers',
  'Inheritance (Single, Multi, Hierarchical)',
  'Polymorphism (Overloading & Overriding)',
  'Abstraction (Interfaces & Abstract Classes)',
  'Virtual Functions & Pointers',
  'Object-Oriented Design Principles (SOLID)',
  'Design Patterns: Singleton & Factory',
  'Design Patterns: Observer & Strategy'
];

const dbmsTopics = [
  'DBMS Architecture & Schemas',
  'ER Diagrams & Keys (Primary, Foreign)',
  'SQL Basics: DDL, DML, DCL',
  'SQL Queries: Joins & Subqueries',
  'SQL Aggregation & Grouping',
  'Normalization: 1NF, 2NF, 3NF',
  'Boyce-Codd Normal Form (BCNF)',
  'Transactions & ACID Properties',
  'Concurrency Control & Locking',
  'Indexing: B-Trees & B+ Trees',
  'NoSQL vs SQL Comparison'
];

const backendTopics = [
  'Node.js & Event Loop',
  'Express Routing & Middleware',
  'RESTful API Principles',
  'Authentication (JWT, OAuth)',
  'WebSockets & Real-time Comm',
  'Caching with Redis',
  'System Design: Load Balancing',
  'Message Queues (RabbitMQ/Kafka)'
];

// Returns the topic based on day number since start.
// Targeting Placement 2028
// Start: March 1, 2026
const getTopicForDate = (date) => {
  const startDate = new Date('2026-03-01T00:00:00Z');
  const targetDate = new Date(date);
  
  // Calculate days difference
  const diffTime = targetDate - startDate;
  let diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays < 0) diffDays = 0;

  // Cycle through the topics array based on day number
  return {
    dsa: dsaTopics[diffDays % dsaTopics.length],
    backend: backendTopics[diffDays % backendTopics.length],
    core: oopsTopics[diffDays % oopsTopics.length],
    system: dbmsTopics[diffDays % dbmsTopics.length]
  };
};

module.exports = { getTopicForDate };
