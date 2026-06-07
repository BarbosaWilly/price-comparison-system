import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ShoppingCart, AlertCircle, UserPlus, LogIn } from 'lucide-react';
import { Input, Button } from '../common';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loginAsync, registerAsync, clearAuthError } from '../../store/slices/authSlice';
import { ApiError } from '../../services/apiClient';

const DEMO_USERS = [
  { label: 'Admin', email: 'admin@supermarket.com', password: 'Admin123!' },
  { label: 'User', email: 'user@supermarket.com', password: 'Password123!' },
  { label: 'Demo', email: 'demo@supermarket.com', password: 'Demo1234!' },
  { label: 'Tester', email: 'tester@supermarket.com', password: 'Test123!' },
];

export const LoginCard: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated, loading, error } = useAppSelector((s) => s.auth);

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Once the auth state flips to authenticated, jump to /home.
  useEffect(() => {
    if (isAuthenticated) navigate('/home');
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => {
      // Clear stale errors when the card unmounts (e.g. user navigates away).
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const action =
      mode === 'login'
        ? loginAsync({ email, password })
        : registerAsync({ email, password, name: name || email.split('@')[0] });
    const result = await dispatch(action);
    if ((loginAsync.fulfilled.match(result) || registerAsync.fulfilled.match(result)) && isAuthenticated) {
      navigate('/home');
    }
  };

  const handleFillDemo = (creds: { email: string; password: string }) => {
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
        {/* Logo and Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <ShoppingCart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">PriceScout</h1>
          <p className="text-slate-500 mt-1">Compare prices across supermarkets</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-100 rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              dispatch(clearAuthError());
            }}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
              mode === 'login'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LogIn className="w-4 h-4 inline-block mr-1" />
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              dispatch(clearAuthError());
            }}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
              mode === 'register'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <UserPlus className="w-4 h-4 inline-block mr-1" />
            Register
          </button>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 mb-4 p-3 bg-red-50 border border-red-200 rounded-lg"
          >
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === 'register' && (
            <Input
              type="text"
              label="Name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <Input
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="w-5 h-5" />}
            required
          />

          <Input
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock className="w-5 h-5" />}
            showPasswordToggle
            required
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            className="w-full mt-2"
          >
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </Button>
        </form>

        {/* Demo accounts */}
        {mode === 'login' && (
          <div className="mt-6">
            <p className="text-xs text-slate-500 mb-2 text-center">
              Demo accounts (from <code>db/00_AllInOne.sql</code>):
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_USERS.map((u) => (
                <button
                  key={u.email}
                  type="button"
                  onClick={() => handleFillDemo(u)}
                  className="text-left px-3 py-2 rounded-md border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-colors"
                >
                  <p className="text-xs font-semibold text-slate-700">{u.label}</p>
                  <p className="text-[10px] text-slate-500 truncate">{u.email}</p>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-2 text-center">
              Click a card to autofill, then press <strong>Sign in</strong>.
            </p>
          </div>
        )}

        <div className="mt-6 text-center">
          <p className="text-xs text-slate-400">
            Auth handled by <code>AuthService</code> · JWT in localStorage
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginCard;
