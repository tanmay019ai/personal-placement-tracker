import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [placementCell, setPlacementCell] = useState('SDE');
  const { login, register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegister) {
      await register(name, email, password, placementCell);
    } else {
      await login(email, password);
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <div className="glass-panel w-full max-w-md neon-border p-8">
        <h2 className="text-3xl neon-text mb-6 text-center uppercase tracking-widest">
          {isRegister ? 'New Operator' : 'System Login'}
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <div>
                <label className="block text-gray-400 mb-2 text-sm uppercase tracking-wider">Alias</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-cyber-darker border border-gray-800 rounded p-3 text-white focus:outline-none focus:border-cyber-red focus:shadow-neon-red-sm transition-all"
                  placeholder="Neo"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 text-sm uppercase tracking-wider">Placement Cell Assignment</label>
                <select 
                  value={placementCell}
                  onChange={(e) => setPlacementCell(e.target.value)}
                  className="w-full bg-cyber-darker border border-gray-800 rounded p-3 text-white focus:outline-none focus:border-cyber-red focus:shadow-neon-red-sm transition-all"
                >
                  <option value="SDE">SDE</option>
                  <option value="Full-Stack">Full-Stack</option>
                  <option value="Data">Data</option>
                  <option value="Core CS">Core CS</option>
                  <option value="System Design">System Design</option>
                </select>
              </div>
            </>
          )}
          <div>
            <label className="block text-gray-400 mb-2 text-sm uppercase tracking-wider">Operator ID</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-cyber-darker border border-gray-800 rounded p-3 text-white focus:outline-none focus:border-cyber-red focus:shadow-neon-red-sm transition-all"
              placeholder="operator@system.node"
              required
            />
          </div>
          <div>
            <label className="block text-gray-400 mb-2 text-sm uppercase tracking-wider">Passcode</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-cyber-darker border border-gray-800 rounded p-3 text-white focus:outline-none focus:border-cyber-red focus:shadow-neon-red-sm transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="w-full btn-primary py-3 mt-4">
            Initialize Connection
          </button>
        </form>
        <div className="mt-4 text-center">
          <button 
            type="button" 
            onClick={() => setIsRegister(!isRegister)}
            className="text-gray-500 hover:text-cyber-red transition-colors text-sm"
          >
            {isRegister ? 'Existing Operator? Login' : 'New Operator? Register here'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
