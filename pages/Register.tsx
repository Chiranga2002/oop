
import React, { useState } from 'react';
import { User } from '../types';

interface RegisterProps {
  onRegister: (user: User) => void;
  onNavigateLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onNavigateLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [village, setVillage] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister({
      name: name || 'New User',
      role: 'VILLAGER',
      village: village || 'Habarana',
      avatar: 'https://picsum.photos/100/100?random=2'
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark p-6">
      <header className="flex items-center justify-between mb-8">
        <button onClick={onNavigateLogin} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold">Create Account</h2>
        <div className="w-10"></div>
      </header>

      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30 mb-4">
          <span className="material-symbols-outlined text-primary text-[40px]">emoji_nature</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">Protect Your Community</h1>
        <p className="text-gray-400 text-sm text-center px-4">Sign up to receive real-time elephant alerts and report incidents.</p>
      </div>

      <form onSubmit={handleRegister} className="flex flex-col gap-5">
        <InputGroup label="Full Name" placeholder="e.g. Kamal Perera" value={name} onChange={setName} />
        <InputGroup label="Email Address" type="email" placeholder="name@example.com" value={email} onChange={setEmail} />
        <InputGroup label="Password" type="password" placeholder="Create a password" />
        
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-white ml-1">Your Village</label>
          <div className="relative">
            <input 
              className="block w-full rounded-xl border-0 py-4 px-4 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-primary text-sm shadow-sm transition-all" 
              placeholder="Select or search village"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:bg-primary/10 p-2 rounded-full">
              <span className="material-symbols-outlined text-[20px]">my_location</span>
            </button>
          </div>
          <p className="text-[10px] text-gray-500 ml-1">We use this to send you localized alerts.</p>
        </div>

        <button 
          type="submit"
          className="mt-6 w-full rounded-2xl bg-primary h-14 text-sm font-bold text-background-dark shadow-lg shadow-primary/20 active:scale-95 transition-all"
        >
          Register
        </button>
      </form>

      <div className="mt-8 text-center">
        <span className="text-sm text-gray-500">Already a member?</span>
        <button onClick={onNavigateLogin} className="text-sm font-bold text-primary ml-1 hover:underline">Log In</button>
      </div>
    </div>
  );
};

const InputGroup: React.FC<{ label: string, type?: string, placeholder: string, value?: string, onChange?: (v: string) => void }> = ({ label, type = 'text', placeholder, value, onChange }) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-white ml-1">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className="block w-full rounded-xl border-0 py-4 px-4 text-white bg-surface-dark ring-1 ring-inset ring-white/10 placeholder:text-gray-600 focus:ring-2 focus:ring-inset focus:ring-primary text-sm shadow-sm transition-all" 
      placeholder={placeholder}
    />
  </div>
);

export default Register;
