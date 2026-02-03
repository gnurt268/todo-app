import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import WarningIcon from '@mui/icons-material/Warning';

const StatsView = () => {
  const { userStats, currentStreak, level, statistics, darkMode } = useApp();

  const statCards = [
    { label: 'Streak hiện tại', value: `${currentStreak} ngày`, icon: LocalFireDepartmentIcon, color: 'orange' },
    { label: 'Tỷ lệ tuần này', value: `${statistics.weekRate}%`, icon: TrendingUpIcon, color: 'blue' },
    { label: 'Tỷ lệ tháng này', value: `${statistics.monthRate}%`, icon: CheckCircleIcon, color: 'green' },
    { label: 'Tổng hoàn thành', value: userStats.totalCompleted, icon: StarIcon, color: 'purple' },
  ];

  const colorMap = {
    orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  };

  // Level progress
  const currentLevelPoints = (level - 1) * 100;
  const nextLevelPoints = level * 100;
  const progressInLevel = userStats.points - currentLevelPoints;
  const progressPercent = (progressInLevel / 100) * 100;

  return (
    <div className="space-y-6">
      {/* Level Progress */}
      <div className="card bg-gradient-to-r from-purple-500 to-indigo-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <StarIcon fontSize="large" />
            <div>
              <h3 className="text-lg font-bold">Level {level}</h3>
              <p className="text-purple-200 text-sm">{userStats.points} điểm tích lũy</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-purple-200">Kế tiếp</p>
            <p className="font-bold">Level {level + 1}</p>
          </div>
        </div>

        <div className="w-full h-4 bg-purple-700/50 rounded-full overflow-hidden">
          <div className="h-full bg-white transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
        <p className="text-sm text-purple-200 mt-2">Còn {100 - progressInLevel} điểm nữa</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div key={index} className={`card ${colorMap[stat.color]}`}>
            <stat.icon fontSize="large" />
            <p className="text-2xl font-bold mt-2">{stat.value}</p>
            <p className="text-sm opacity-80">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Most Missed */}
      <div className="card">
        <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-200">
          ⚠️ Hay bỏ lỡ nhất (30 ngày)
        </h3>

        {statistics.mostMissed.length === 0 ? (
          <p className="text-center text-gray-500 py-4">🎉 Tuyệt vời! Không có công việc nào bị bỏ lỡ.</p>
        ) : (
          <div className="space-y-3">
            {statistics.mostMissed.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-red-400">#{index + 1}</span>
                  <span className="text-gray-700 dark:text-gray-300">{item.text}</span>
                </div>
                <div className="flex items-center gap-1 text-red-500">
                  <WarningIcon fontSize="small" />
                  <span className="font-semibold">{item.count} lần</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsView;