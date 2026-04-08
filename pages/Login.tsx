
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onNavigateRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigateRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation
    onLogin({
      name: 'Ushan sanuka',
      role: 'VILLAGER',
      village: 'Habarana',
      avatar: 'https://picsum.photos/100/100?random=1'
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      {/* Header Image Section */}
      <div className="relative h-[40vh] min-h-[300px] w-full">
        <div className="absolute inset-0 bg-center bg-cover bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1280&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/50 to-background-dark"></div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center pb-8">
          <div className="w-20 h-20 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-primary/30 mb-4 shadow-[0_0_15px_rgba(19,236,55,0.3)]">
            <span className="material-symbols-outlined text-primary text-[40px]">shield_with_house</span>
          </div>
          <h1 className="text-white text-3xl font-bold tracking-tight drop-shadow-md">EleSafe Lanka</h1>
        </div>
      </div>

      {/* Form Section */}
      <div className="relative z-10 flex-1 -mt-8 bg-background-dark rounded-t-3xl px-6 pt-8 pb-10 flex flex-col">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-gray-400 text-sm">Sign in to report incidents and track activity.</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 ml-1">Username or Email</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors">person</span>
              </div>
              <input 
                className="block w-full rounded-lg border-0 py-4 pl-10 pr-4 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary text-sm shadow-sm transition-all" 
                placeholder="RangerID / Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="text"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 ml-1">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors">lock</span>
              </div>
              <input 
                className="block w-full rounded-lg border-0 py-4 pl-10 pr-12 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary text-sm shadow-sm transition-all" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <button type="button" className="text-gray-500 hover:text-white">
                  <span className="material-symbols-outlined text-[20px]">visibility_off</span>
                </button>
              </div>
            </div>
            <div className="flex justify-end mt-1">
              <a href="#" className="text-xs font-medium text-primary">Forgot Password?</a>
            </div>
          </div>

          <button 
            type="submit"
            className="mt-4 w-full rounded-xl bg-primary px-3 py-4 text-sm font-bold text-background-dark shadow-lg hover:bg-green-400 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">login</span>
            LOG IN
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-background-dark px-2 text-xs text-gray-500 uppercase">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <SocialButton icon="google" label="Google" />
          <SocialButton icon="linkedin" label="LinkedIn" />
        </div>

        <div className="mt-auto pt-8 text-center">
          <p className="text-sm text-gray-500">
            Don't have an account? <button onClick={onNavigateRegister} className="font-bold text-primary hover:underline">Contact Admin</button>
          </p>
        </div>
      </div>
    </div>
  );
};

const SocialButton: React.FC<{ icon: string, label: string }> = ({ icon, label }) => (
  <button className="flex items-center justify-center gap-2 rounded-xl bg-surface-dark px-3 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-white/10 hover:bg-white/5 transition-colors">
    <div className="w-5 h-5 flex items-center justify-center">
      <img src={`https://www.google.com/s2/favicons?sz=64&domain=${label.toLowerCase()}.com`} alt={label} className="w-full h-full rounded" />
    </div>
    <span>{label}</span>
  </button>
);

export default Login;
