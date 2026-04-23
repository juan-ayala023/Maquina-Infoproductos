import React from 'react';
import { Bell, Activity, User, Search } from 'lucide-react';

const Topbar = ({ title }) => {
  return (
    <header className="h-20 glass-nav border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-display font-bold uppercase tracking-widest text-white">
          {title || 'Operaciones'}
        </h1>
        <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Sistema Online</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full w-64 group focus-within:border-zenix-purple/50 transition-all">
          <Search className="w-4 h-4 text-white/30 group-focus-within:text-zenix-purple transition-all" />
          <input 
            type="text" 
            placeholder="Buscar en el sistema..." 
            className="bg-transparent border-none outline-none text-xs text-white placeholder:text-white/20 w-full"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="relative w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 transition-all">
            <Bell className="w-5 h-5 text-white/60" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-zenix-accent rounded-full border-2 border-zenix-dark" />
          </button>
          
          <div className="w-px h-6 bg-white/10 mx-2" />

          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="text-right">
              <p className="text-sm font-bold text-white group-hover:text-zenix-purple transition-colors uppercase tracking-tight">Founder</p>
              <p className="text-[10px] text-white/40 uppercase font-medium">Administrator</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-zenix-purple/40 to-zenix-blue/40 rounded-full p-px">
              <div className="w-full h-full bg-zenix-dark rounded-full flex items-center justify-center border border-white/10">
                <User className="w-5 h-5 text-white/60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
