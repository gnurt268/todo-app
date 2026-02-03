import React from 'react';
import { useApp } from '../../contexts/AppContext';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import BarChartIcon from '@mui/icons-material/BarChart';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const Navigation = () => {
  const { activeTab, setActiveTab } = useApp();

  const tabs = [
    { id: 'calendar', icon: CalendarMonthIcon, label: 'Lịch' },
    { id: 'stats', icon: BarChartIcon, label: 'Thống kê' },
    { id: 'badges', icon: EmojiEventsIcon, label: 'Huy hiệu' },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 shadow">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex gap-1">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                activeTab === id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <Icon fontSize="small" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;