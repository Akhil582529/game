import React, { useState, useEffect } from 'react';
import { Shield, Sword, Users, BarChart3, Trophy, LogIn, UserPlus, Target, Zap, Activity } from 'lucide-react';
import './App.css'

const API = {
  async login(email, password) {
    await new Promise(resolve => setTimeout(resolve, 800));
    if (email && password.length >= 6) {
      return { success: true, user: { id: 1, name: email.split('@')[0], email } };
    }
    throw new Error('Invalid credentials');
  },
  async register(name, email, password) {
    await new Promise(resolve => setTimeout(resolve, 800));
    if (name && email && password.length >= 6) {
      return { success: true, user: { id: 2, name, email } };
    }
    throw new Error('Registration failed');
  },
  async fetchBattles() {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { id: 1, name: 'Desert Storm', players: 8, status: 'active', score: 2450 },
      { id: 2, name: 'Arctic Siege', players: 12, status: 'completed', score: 3200 },
      { id: 3, name: 'Urban Warfare', players: 6, status: 'active', score: 1800 }
    ];
  },
  async getAIRecommendation(battles) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const activeBattles = battles.filter(b => b.status === 'active');
    const avgScore = activeBattles.reduce((sum, b) => sum + b.score, 0) / activeBattles.length;
    return {
      suggestion: avgScore > 2000 
        ? "Deploy heavy artillery in high-scoring battles for maximum impact"
        : "Focus on reconnaissance missions to gather intelligence",
      nextBattle: activeBattles[0]?.name || "No active battles",
      confidence: 87
    };
  }
};

// Login Component
const LoginForm = ({ onSuccess, onToggle }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await API.login(email, password);
      onSuccess(result.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-700">
        <div className="flex items-center justify-center mb-8">
          <Shield className="w-12 h-12 text-red-500 mr-3" />
          <h1 className="text-3xl font-bold text-white">WarZone</h1>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Command Login</h2>
        
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-slate-300 mb-2 text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="commander@warzone.com"
            />
          </div>
          
          <div>
            <label className="block text-slate-300 mb-2 text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="••••••••"
            />
          </div>
          
          <button
            onClick={handleSubmit}
            disabled={loading || !email || password.length < 6}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <Activity className="w-5 h-5 mr-2 animate-spin" />
                Authenticating...
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5 mr-2" />
                Login
              </>
            )}
          </button>
        </div>
        
        <div className="mt-6 text-center">
          <button
            onClick={onToggle}
            className="text-red-400 hover:text-red-300 transition-colors text-sm"
          >
            Don't have an account? Register here
          </button>
        </div>
      </div>
    </div>
  );
};

// Register Component
const RegisterForm = ({ onSuccess, onToggle }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await API.register(name, email, password);
      onSuccess(result.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-700">
        <div className="flex items-center justify-center mb-8">
          <Shield className="w-12 h-12 text-red-500 mr-3" />
          <h1 className="text-3xl font-bold text-white">WarZone</h1>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Join the Battle</h2>
        
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}
        
        <div className="space-y-4">
          <div>
            <label className="block text-slate-300 mb-2 text-sm font-medium">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Commander Name"
            />
          </div>
          
          <div>
            <label className="block text-slate-300 mb-2 text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="commander@warzone.com"
            />
          </div>
          
          <div>
            <label className="block text-slate-300 mb-2 text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="••••••••"
            />
          </div>
          
          <button
            onClick={handleSubmit}
            disabled={loading || !name || !email || password.length < 6}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <Activity className="w-5 h-5 mr-2 animate-spin" />
                Creating Account...
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5 mr-2" />
                Register
              </>
            )}
          </button>
        </div>
        
        <div className="mt-6 text-center">
          <button
            onClick={onToggle}
            className="text-red-400 hover:text-red-300 transition-colors text-sm"
          >
            Already have an account? Login here
          </button>
        </div>
      </div>
    </div>
  );
};

// Dashboard Component
const Dashboard = ({ user, onLogout }) => {
  const [battles, setBattles] = useState([]);
  const [aiRecommendation, setAiRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const battleData = await API.fetchBattles();
      setBattles(battleData);
      const recommendation = await API.getAIRecommendation(battleData);
      setAiRecommendation(recommendation);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalBattles: battles.length,
    activeBattles: battles.filter(b => b.status === 'active').length,
    totalPlayers: battles.reduce((sum, b) => sum + b.players, 0),
    avgScore: Math.round(battles.reduce((sum, b) => sum + b.score, 0) / battles.length) || 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Shield className="w-8 h-8 text-red-500 mr-3" />
            <h1 className="text-2xl font-bold text-white">WarZone Command</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center text-slate-300">
              <span className="mr-2">Commander:</span>
              <span className="font-semibold text-white">{user.name}</span>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Activity className="w-12 h-12 text-red-500 animate-spin" />
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Total Battles</p>
                    <p className="text-3xl font-bold text-white">{stats.totalBattles}</p>
                  </div>
                  <Sword className="w-12 h-12 text-red-500 opacity-50" />
                </div>
              </div>
              
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Active Battles</p>
                    <p className="text-3xl font-bold text-white">{stats.activeBattles}</p>
                  </div>
                  <Target className="w-12 h-12 text-orange-500 opacity-50" />
                </div>
              </div>
              
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Total Players</p>
                    <p className="text-3xl font-bold text-white">{stats.totalPlayers}</p>
                  </div>
                  <Users className="w-12 h-12 text-blue-500 opacity-50" />
                </div>
              </div>
              
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Avg Score</p>
                    <p className="text-3xl font-bold text-white">{stats.avgScore}</p>
                  </div>
                  <Trophy className="w-12 h-12 text-yellow-500 opacity-50" />
                </div>
              </div>
            </div>

            {/* AI Recommendation */}
            {aiRecommendation && (
              <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-700/50 mb-8">
                <div className="flex items-start">
                  <Zap className="w-8 h-8 text-purple-400 mr-4 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">AI Strategic Recommendation</h3>
                    <p className="text-slate-300 mb-3">{aiRecommendation.suggestion}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center">
                        <span className="text-slate-400 mr-2">Next Target:</span>
                        <span className="text-white font-semibold">{aiRecommendation.nextBattle}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-slate-400 mr-2">Confidence:</span>
                        <span className="text-green-400 font-semibold">{aiRecommendation.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Battles List */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden">
              <div className="p-6 border-b border-slate-700">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <BarChart3 className="w-6 h-6 mr-3 text-red-500" />
                  Battle Operations
                </h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-700/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Battle Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Players</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {battles.map((battle) => (
                      <tr key={battle.id} className="hover:bg-slate-700/30 transition-colors">
                        <td className="px-6 py-4 text-white font-medium">{battle.name}</td>
                        <td className="px-6 py-4 text-slate-300">{battle.players}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            battle.status === 'active' 
                              ? 'bg-green-500/20 text-green-300 border border-green-500/50' 
                              : 'bg-slate-500/20 text-slate-300 border border-slate-500/50'
                          }`}>
                            {battle.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-white font-bold">{battle.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

// Main App
export default function App() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return isLogin ? (
      <LoginForm onSuccess={handleAuthSuccess} onToggle={() => setIsLogin(false)} />
    ) : (
      <RegisterForm onSuccess={handleAuthSuccess} onToggle={() => setIsLogin(true)} />
    );
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}