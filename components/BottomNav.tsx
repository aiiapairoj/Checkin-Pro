
import React from 'react';
import { View } from '../types';
import { HomeIcon, CalendarIcon, PlusCircleIcon, ClipboardCheckIcon, UserCircleIcon } from './icons/Icons';

interface BottomNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isManager: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView, isManager }) => {
  
  const navItems = [
    { view: View.Dashboard, icon: HomeIcon, label: 'หน้าหลัก' },
    { view: View.History, icon: CalendarIcon, label: 'ประวัติ' },
    { view: View.Request, icon: PlusCircleIcon, label: 'คำขอ' },
    ...(isManager ? [{ view: View.Approvals, icon: ClipboardCheckIcon, label: 'อนุมัติ' }] : []),
    { view: View.Profile, icon: UserCircleIcon, label: 'โปรไฟล์' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white border-t border-gray-200 shadow-[0_-1px_10px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around h-16">
        {navItems.map(item => (
          <button
            key={item.view}
            onClick={() => setCurrentView(item.view)}
            className={`flex flex-col items-center justify-center w-full text-xs font-medium transition-colors duration-300 ${currentView === item.view ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-500'}`}
          >
            <item.icon className="w-6 h-6 mb-1" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
