import React from 'react';
import { useApp } from '../../contexts/AppContext';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import DiamondIcon from '@mui/icons-material/Diamond';
import StarIcon from '@mui/icons-material/Star';

const Header = () => {
  const { darkMode, toggleDarkMode, userStats, currentStreak, level } = useApp();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            📋 Todo Pro
          </h1>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-3 py-1.5 rounded-full text-sm font-semibold">
              <StarIcon fontSize="small" />
              <span>Lv.{level}</span>
            </div>

            <div className="flex items-center gap-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-full text-sm font-semibold">
              <DiamondIcon fontSize="small" />
              <span>{userStats.points}</span>
            </div>

            <div className="flex items-center gap-1 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 px-3 py-1.5 rounded-full text-sm font-semibold">
              <LocalFireDepartmentIcon fontSize="small" />
              <span>{currentStreak} ngày</span>
            </div>

            <IconButton onClick={toggleDarkMode} size="small">
              {darkMode ? <LightModeIcon className="text-yellow-500" /> : <DarkModeIcon className="text-gray-600" />}
            </IconButton>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;