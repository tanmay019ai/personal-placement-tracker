import { CheckCircle, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

const DayCard = ({ task, onToggleStatus }) => {
  const topics = [
    { title: 'DSA', detail: task.dsa?.topic, status: task.dsa?.completed, key: 'dsa' },
    { title: 'Backend', detail: task.backend?.topic, status: task.backend?.completed, key: 'backend' },
    { title: 'Core CS', detail: task.core?.topic, status: task.core?.completed, key: 'core' },
    { title: 'System', detail: task.system?.topic, status: task.system?.completed, key: 'system' }
  ];

  return (
    <div className="glass-panel neon-border mb-6">
      <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-2">
        <h3 className="text-xl font-rajdhani tracking-widest text-gray-300">Phase Objectives</h3>
        <span className="text-sm text-gray-500">
          {new Date(task.date).toLocaleDateString()}
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {topics.map((t, idx) => (
          <motion.div 
            whileHover={{ scale: 1.01 }}
            key={idx} 
            className={`flex justify-between items-center p-4 rounded border transition-colors ${
              t.status ? 'border-green-500/50 bg-green-900/10 shadow-[0_0_10px_rgba(0,255,0,0.1)]' : 'border-gray-800 bg-cyber-darker hover:border-cyber-red/50'
            }`}
          >
            <div>
              <div className={`text-sm tracking-wider uppercase ${t.status ? 'text-green-500' : 'text-gray-500'}`}>
                {t.title}
              </div>
              <div className={`text-lg ${t.status ? 'text-gray-300' : 'text-white'}`}>
                {t.detail}
              </div>
            </div>
            <button 
              onClick={() => onToggleStatus(t.key, !t.status)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {t.status ? (
                <CheckCircle className="w-8 h-8 text-green-500 drop-shadow-[0_0_5px_rgba(0,255,0,0.8)]" />
              ) : (
                <Circle className="w-8 h-8 hover:text-cyber-red transition-colors" />
              )}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DayCard;
