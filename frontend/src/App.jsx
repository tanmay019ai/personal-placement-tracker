import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import MonthPlanner from './pages/MonthPlanner';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col items-center w-full">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/plan" element={<MonthPlanner />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;
