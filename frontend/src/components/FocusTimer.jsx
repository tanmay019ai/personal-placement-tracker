import { useState, useEffect } from 'react';
import { Play, Square, RotateCcw } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const FocusTimer = ({ socket, cellName, userId, userName }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 mins
  const [isActive, setIsActive] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      saveSession(25); // Save the completed 25 mins session
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Synchronize status with Placement Cell
  useEffect(() => {
    if (socket && cellName) {
      socket.emit('timer-update', {
        cellName,
        userId,
        userName,
        status: isActive ? 'started' : 'idle',
        timeRemaining: timeLeft
      });
    }
  }, [isActive, socket, cellName, userId, userName, timeLeft]);

  const saveSession = async (durationMinutes) => {
    if (!user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://localhost:5000/api/progress/focus', { duration: durationMinutes }, config);
      console.log('Session saved');
    } catch (error) {
      console.error('Failed to save session:', error);
    }
  };

  const toggle = () => setIsActive(!isActive);
  const reset = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="glass-panel text-center flex flex-col items-center neon-border hover:shadow-[0_0_15px_rgba(255,26,26,0.3)] transition-all">
      <h3 className="text-gray-400 mb-2 uppercase tracking-widest font-rajdhani text-sm">Focus Module</h3>
      
      <div className={`text-6xl font-rajdhani font-bold my-6 tracking-wider ${isActive ? 'neon-text animate-pulse' : 'text-white'}`}>
        {mins.toString().padStart(2, '0')}:{secs.toString().padStart(2, '0')}
      </div>
      
      <div className="flex gap-6 mt-2">
        <button 
          onClick={toggle}
          className="p-3 rounded-full border border-cyber-red/50 text-cyber-red hover:bg-cyber-red hover:text-white hover:shadow-neon-red transition-all"
        >
          {isActive ? <Square className="fill-current w-5 h-5" /> : <Play className="fill-current w-5 h-5" />}
        </button>
        <button 
          onClick={reset}
          className="p-3 rounded-full border border-gray-700 text-gray-400 hover:border-gray-400 hover:text-white transition-all"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;
