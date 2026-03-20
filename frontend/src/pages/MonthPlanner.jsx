import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckSquare, Square } from 'lucide-react';

const availableTopics = {
  dsa: [
    'Arrays: Two Pointers & Sliding Window', 'Strings: Anagrams & Palindromes', 'Hashmaps: Frequency & Prefix Sums',
    'Linked List: Reversal & Cycle Detection', 'Stacks & Queues: Next Greater Element', 'Trees: Traversal & Views',
    'Trees: BST Properties & LCA', 'Graphs: BFS & DFS', 'Graphs: Shortest Path Algorithms',
    'DP: 1D Memoization', 'DP: 2D Grid & Knapsack', 'Backtracking: Subsets & Permutations'
  ],
  backend: [
    'Node.js & Event Loop', 'Express Routing & Middleware', 'RESTful API Principles',
    'Authentication (JWT, OAuth)', 'WebSockets & Real-time Comm', 'Caching with Redis',
    'System Design: Load Balancing', 'Message Queues (RabbitMQ/Kafka)'
  ],
  core: [
    'Classes, Objects, & Constructors', 'Encapsulation & Access Modifiers', 'Inheritance (Single, Multi, Hierarchical)',
    'Polymorphism (Overloading & Overriding)', 'Abstraction (Interfaces & Abstract Classes)', 'Virtual Functions & Pointers',
    'Object-Oriented Design Principles (SOLID)', 'Design Patterns: Singleton & Factory', 'Design Patterns: Observer & Strategy'
  ],
  system: [
    'DBMS Architecture & Schemas', 'ER Diagrams & Keys (Primary, Foreign)', 'SQL Basics: DDL, DML, DCL',
    'SQL Queries: Joins & Subqueries', 'SQL Aggregation & Grouping', 'Normalization: 1NF, 2NF, 3NF',
    'Boyce-Codd Normal Form (BCNF)', 'Transactions & ACID Properties', 'Concurrency Control & Locking',
    'Indexing: B-Trees & B+ Trees', 'NoSQL vs SQL Comparison'
  ]
};

const MonthPlanner = () => {
  const { user } = useAuth();
  const [selectedTopics, setSelectedTopics] = useState({
    dsa: [], backend: [], core: [], system: []
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const currentYearMonth = '2026-03';

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get(`http://localhost:5000/api/plan?yearMonth=${currentYearMonth}`, config);
        setSelectedTopics({
          dsa: data.dsaTopics || [],
          backend: data.backendTopics || [],
          core: data.coreTopics || [],
          system: data.systemTopics || []
        });
      } catch (err) {
        console.log('No existing plan found. Defaulting to empty selection.');
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchPlan();
  }, [user]);

  const toggleTopic = (category, topic) => {
    setSelectedTopics(prev => {
      const isSelected = prev[category].includes(topic);
      if (isSelected) {
        return { ...prev, [category]: prev[category].filter(t => t !== topic) };
      } else {
        return { ...prev, [category]: [...prev[category], topic] };
      }
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://localhost:5000/api/plan', {
        yearMonth: currentYearMonth,
        dsaTopics: selectedTopics.dsa,
        backendTopics: selectedTopics.backend,
        coreTopics: selectedTopics.core,
        systemTopics: selectedTopics.system
      }, config);
      alert('Plan committed to system memory successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to save plan.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-cyber-red mt-20 text-center uppercase tracking-widest">Decrypting Monthly Roadmap...</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex justify-center pb-12">
      <div className="w-full max-w-5xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl neon-text uppercase tracking-widest mb-2">Strategic Planner</h1>
          <p className="text-gray-400 uppercase tracking-widest text-sm">Configure your exact objectives for {currentYearMonth}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(availableTopics).map(([category, topics]) => (
            <div key={category} className="glass-panel neon-border hover:shadow-[0_0_15px_rgba(255,26,26,0.3)] transition-all">
              <h3 className="text-2xl text-white font-rajdhani tracking-widest uppercase border-b border-gray-800 pb-2 mb-4">
                {category} Topics
              </h3>
              <div className="flex flex-col gap-3">
                {topics.map((t, idx) => {
                  const isSelected = selectedTopics[category].includes(t);
                  return (
                    <button 
                      key={idx} 
                      onClick={() => toggleTopic(category, t)}
                      className={`flex items-center gap-3 p-3 rounded text-left transition-all ${isSelected ? 'bg-cyber-red/20 border border-cyber-red' : 'bg-cyber-darker border border-gray-800 hover:border-gray-500'}`}
                    >
                      {isSelected ? <CheckSquare className="w-5 h-5 text-cyber-red" /> : <Square className="w-5 h-5 text-gray-500" />}
                      <span className={isSelected ? 'text-white' : 'text-gray-400'}>{t}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button onClick={handleSave} disabled={saving} className="btn-primary text-xl px-12 py-4">
            {saving ? 'COMMITTING TO DATABANK...' : 'COMMIT MONTHLY PLAN'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MonthPlanner;
