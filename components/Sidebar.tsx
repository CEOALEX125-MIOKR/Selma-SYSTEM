import React, { useState } from 'react';
import { DashboardIcon, PatientsIcon, CalendarIcon, SettingsIcon, LogoutIcon } from './Icons';
import Logo from './Logo';

interface SidebarProps {
  setActiveView: (view: string) => void;
  activeView: string;
}

const Sidebar: React.FC<SidebarProps> = ({ setActiveView, activeView }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const navItems = [
    { id: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
    { id: 'patients', icon: <PatientsIcon />, label: 'Patients' },
    { id: 'calendar', icon: <CalendarIcon />, label: 'Calendar' },
  ];

  return (
    <nav className={`flex flex-col h-full bg-gray-900/70 backdrop-blur-sm border-r border-gray-700/50 transition-all duration-300 ease-in-out ${isExpanded ? 'w-64' : 'w-20'}`}>
      <div className="flex items-center h-20 px-6 border-b border-gray-700/50 overflow-hidden">
        <Logo className="w-8 h-8 flex-shrink-0"/>
        {isExpanded && <span className="ml-3 text-xl font-bold text-white tracking-wider whitespace-nowrap">Selma+</span>}
        <button onClick={() => setIsExpanded(!isExpanded)} className="ml-auto pl-2 text-gray-400 hover:text-white focus:outline-none">
          <i className={`fas ${isExpanded ? 'fa-angles-left' : 'fa-angles-right'}`}></i>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul>
          {navItems.map(item => (
            <li key={item.id} className="px-6 py-2">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); setActiveView(item.id); }}
                className={`flex items-center py-3 px-4 rounded-lg transition-colors duration-200 ${activeView === item.id ? 'bg-green-600/30 text-white' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'}`}
              >
                {item.icon}
                {isExpanded && <span className="ml-4 font-medium">{item.label}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-gray-700/50 p-6">
        <ul>
          <li>
            <a href="#" className="flex items-center py-3 px-4 text-gray-400 hover:bg-gray-700/50 hover:text-white rounded-lg transition-colors duration-200">
              <SettingsIcon />
              {isExpanded && <span className="ml-4 font-medium">Settings</span>}
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center py-3 px-4 text-gray-400 hover:bg-gray-700/50 hover:text-white rounded-lg transition-colors duration-200">
              <LogoutIcon />
              {isExpanded && <span className="ml-4 font-medium">Logout</span>}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;