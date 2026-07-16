import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginProps {
  onLogin: (userId: string, userType: 'admin' | 'rider') => void;
  onBack: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState<'admin' | 'rider'>('rider');
  const [riderId, setRiderId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (loginType === 'admin') {
      // Admin credentials stored in localStorage
      const adminData = localStorage.getItem('adminCredentials');
      const admin = adminData ? JSON.parse(adminData) : { username: 'admin', password: 'admin123' };
      
      if (riderId === admin.username && password === admin.password) {
        onLogin('admin', 'admin');
        navigate('/admin');
      } else {
        setError('Invalid admin credentials');
      }
    } else {
      // Rider login
      const ridersData = localStorage.getItem('riders');
      const riders = ridersData ? JSON.parse(ridersData) : [];
      const rider = riders.find((r: any) => r.id === riderId && r.password === password);
      
      if (rider) {
        onLogin(rider.id, 'rider');
        navigate('/rider');
      } else {
        setError('Invalid rider ID or password');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <button
          onClick={onBack}
          className="text-emerald-600 hover:text-emerald-800 font-medium mb-4"
        >
          ← Back to Home
        </button>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          🔐 Login
        </h1>
        <p className="text-gray-600 text-center mb-6">
          FORDO - ফর্দ
        </p>

        {/* Login Type Selection */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => setLoginType('rider')}
            className={`p-4 rounded-lg border-2 transition ${
              loginType === 'rider'
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <div className="text-2xl mb-2">🏍️</div>
            <div className="font-semibold">Rider</div>
          </button>
          <button
            type="button"
            onClick={() => setLoginType('admin')}
            className={`p-4 rounded-lg border-2 transition ${
              loginType === 'admin'
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <div className="text-2xl mb-2">👨‍💼</div>
            <div className="font-semibold">Admin</div>
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {loginType === 'admin' ? 'Username' : 'Rider ID'}
            </label>
            <input
              type="text"
              value={riderId}
              onChange={(e) => setRiderId(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder={loginType === 'admin' ? 'Enter username' : 'Enter your rider ID'}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition shadow-lg"
          >
            Login
          </button>
        </form>

        {loginType === 'admin' && (
          <div className="mt-4 text-sm text-gray-600 bg-gray-50 p-3 rounded">
            <p className="font-semibold">Default Admin Credentials:</p>
            <p>Username: <code className="bg-gray-200 px-2 py-1 rounded">admin</code></p>
            <p>Password: <code className="bg-gray-200 px-2 py-1 rounded">admin123</code></p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
