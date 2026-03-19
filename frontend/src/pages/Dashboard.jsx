import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import DayCard from '../components/DayCard';
import FocusTimer from '../components/FocusTimer';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        
        const taskRes = await axios.get('http://localhost:5000/api/tasks/daily', config);
        setTask(taskRes.data);

        const analyticsRes = await axios.get('http://localhost:5000/api/progress/analytics', config);
        setAnalytics(analyticsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [user, navigate]);

  const handleToggle = async (key, status) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const res = await axios.put('http://localhost:5000/api/tasks/update', {
        taskId: task._id,
        category: key,
        completed: status
      }, config);
      setTask(res.data);
      
      // Refresh analytics softly
      const analyticsRes = await axios.get('http://localhost:5000/api/progress/analytics', config);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  if (!task || !analytics) return <div className="text-center text-cyber-red mt-20">Initializing Secure Connection...</div>;


  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full flex flex-col gap-8"
    >
      <header className="flex justify-between items-end border-b border-gray-800 pb-4">
        <div>
          <h1 className="text-4xl neon-text mb-2 tracking-widest uppercase">Command Center</h1>
          <p className="text-gray-400">March 2026 - July 2027 Placement Protocol</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-rajdhani font-bold">Protocol <span className="text-cyber-red">Active</span></div>
          <div className="text-sm text-gray-500 uppercase tracking-widest">{new Date(task.date).toDateString()}</div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area: Day Card / Roadmap */}
        <div className="lg:col-span-2 space-y-6">
          <DayCard task={task} onToggleStatus={handleToggle} />
          
          <div className="flex justify-end mt-4">
            <button className="btn-primary">Execute Next Protocol</button>
          </div>
        </div>

        {/* Sidebar: Analytics & Timer */}
        <div className="space-y-6">
          <FocusTimer />

          {/* Stats Analytics Area */}
          <div className="glass-panel">
            <h3 className="text-gray-400 mb-4 uppercase tracking-widest font-rajdhani">System Analytics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Overall Progress</span>
                  <span className="text-cyber-red">{analytics.completionPercentage}%</span>
                </div>
                <div className="w-full bg-gray-900 rounded-full h-2">
                  <div className="bg-cyber-red h-2 rounded-full transition-all duration-1000" style={{ width: `${Math.max(analytics.completionPercentage, 2)}%` }}></div>
                </div>
              </div>
              <div className="flex justify-between items-center bg-cyber-darker p-3 rounded border border-gray-800">
                <span className="text-gray-400">Current Streak</span>
                <span className="text-xl font-bold text-cyber-red drop-shadow-[0_0_5px_rgba(255,26,26,0.8)]">{analytics.streak} Days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
