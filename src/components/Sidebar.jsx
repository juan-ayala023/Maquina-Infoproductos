import React from 'react';
import { NavLink } from 'react-router-dom';
import { Sparkles, Search, Cpu, Settings } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: Sparkles, label: 'Crear', path: '/' },
    { icon: Search, label: 'Investigación', path: '/investigacion' },
  ];

  return (
    <aside className="w-64 h-screen glass-nav fixed left-0 top-0 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-zenix-purple to-zenix-blue rounded shadow-lg flex items-center justify-center">
          <Cpu className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-display font-bold tracking-widest text-white">ZENIX</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all group
              ${isActive
                ? 'bg-zenix-purple/20 text-zenix-purple border border-zenix-purple/30'
                : 'text-white/50 hover:bg-white/5 hover:text-white'}
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wide uppercase">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5">
        <button className="flex items-center gap-3 text-white/40 hover:text-white transition-colors w-full px-4 text-sm font-medium uppercase tracking-widest">
          <Settings className="w-5 h-5" />
          Configuración
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
