const phase1 = [
  'Arrays basics, sorting, searching, 15 problems',
  'Strings, two pointers, 15 problems',
  'Hashmaps, frequency problems, 15 problems',
  'Sliding window basics, 10 problems',
  'Recursion basics, 10 problems',
  'Stack & Queue, 10 problems',
  'Linked List, 10 problems',
  'Revision + mock test'
];

const phase2 = [
  'Trees (traversal, BFS/DFS), 15 problems',
  'Binary Search Tree, 10 problems',
  'Graphs basics, BFS/DFS, 10 problems',
  'Advanced graph (cycle, shortest path), 10 problems',
  'DP basics (1D), 10 problems',
  'DP patterns (2D), 10 problems',
  'Start backend project (auth, DB setup)',
  'Project (APIs + optimization)'
];

const phase3 = [
  'DSA revision (arrays + strings)',
  'DSA revision (trees + graphs)',
  'DP revision + practice',
  'Mock interviews (2/week)',
  'OS concepts (process, thread, memory)',
  'CN concepts (HTTP, TCP, DNS)',
  'DBMS + OOPS revision',
  'Resume polishing + apply'
];

const phase4 = [
  'Daily DSA + apply to companies',
  'Mock interviews + weak area fix',
  'Revise project + explain clearly',
  'Company-specific prep',
  'Continue applications + networking',
  'Final revision + HR prep'
];

// Returns the topic based on week number since start.
// Start: March 1, 2026
const getTopicForDate = (date) => {
  const startDate = new Date('2026-03-01T00:00:00Z');
  const targetDate = new Date(date);
  
  // Calculate weeks difference
  const diffTime = targetDate - startDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  let weekIndex = Math.floor(diffDays / 7);

  if (weekIndex < 0) weekIndex = 0;

  // Mar 2026 to Jun 2026 (Approx 17 weeks)
  // Jul 2026 to Oct 2026 (Approx 17 weeks)
  // Nov 2026 to Feb 2027 (Approx 17 weeks)
  // Mar 2027 to Jul 2027 (Approx 21 weeks)

  let topic = '';
  if (weekIndex < 17) { // Phase 1
    topic = phase1[weekIndex % phase1.length];
  } else if (weekIndex < 34) { // Phase 2
    topic = phase2[(weekIndex - 17) % phase2.length];
  } else if (weekIndex < 51) { // Phase 3
    topic = phase3[(weekIndex - 34) % phase3.length];
  } else { // Phase 4
    topic = phase4[(weekIndex - 51) % phase4.length];
  }

  // To provide diverse daily tasks, we split the syllabus goal into DSA, Backend, Core.
  // We'll return a structured object for the 4 categories based on the phase's focus.
  return {
    dsa: topic.includes('CN') || topic.includes('OS') || topic.includes('DBMS') ? 'Daily LeetCode (2 problems)' : topic,
    backend: weekIndex < 34 ? 'Backend / Project Development (2hrs)' : 'Project Optimization',
    core: weekIndex < 17 ? 'Core CS Basics' : topic.includes('OS') || topic.includes('CN') ? topic : 'Core CS Revision',
    system: 'Notes / Debugging / SRE concepts (1hr)'
  };
};

module.exports = { getTopicForDate };
