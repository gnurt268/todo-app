import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { BADGES } from '../../utils/constants';
import LockIcon from '@mui/icons-material/Lock';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const BadgeList = () => {
  const { userStats, currentStreak } = useApp();

  const getCurrentValue = (type) => {
    switch (type) {
      case 'streak': return currentStreak;
      case 'points': return userStats.points;
      case 'tasks': return userStats.totalCompleted;
      default: return 0;
    }
  };

  const groupedBadges = {
    streak: BADGES.filter(b => b.type === 'streak'),
    points: BADGES.filter(b => b.type === 'points'),
    tasks: BADGES.filter(b => b.type === 'tasks'),
  };

  const typeLabels = {
    streak: { title: '🔥 Streak', current: currentStreak, unit: 'ngày' },
    points: { title: '💎 Điểm', current: userStats.points, unit: 'điểm' },
    tasks: { title: '✅ Hoàn thành', current: userStats.totalCompleted, unit: 'việc' },
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="card bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
        <h3 className="text-xl font-bold mb-2">🏆 Bộ sưu tập huy hiệu</h3>
        <p className="text-yellow-100">
          Đã đạt: {userStats.earnedBadges.length}/{BADGES.length} huy hiệu
        </p>
      </div>

      {/* Badge Groups */}
      {Object.entries(groupedBadges).map(([type, badges]) => (
        <div key={type} className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">
              {typeLabels[type].title}
            </h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Hiện tại: {typeLabels[type].current} {typeLabels[type].unit}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map(badge => {
              const isEarned = userStats.earnedBadges.includes(badge.id);
              const current = getCurrentValue(badge.type);
              const progress = Math.min((current / badge.requirement) * 100, 100);

              return (
                <div
                  key={badge.id}
                  className={`relative p-4 rounded-xl border-2 transition-all ${
                    isEarned
                      ? 'bg-gradient-to-br from-yellow-50 to-amber-100 dark:from-yellow-900/30 dark:to-amber-900/30 border-yellow-400'
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {isEarned && (
                    <div className="absolute -top-2 -right-2">
                      <CheckCircleIcon className="text-green-500" />
                    </div>
                  )}

                  {!isEarned && (
                    <div className="absolute top-2 left-2">
                      <LockIcon fontSize="small" className="text-gray-400" />
                    </div>
                  )}

                  <div className="text-center mb-3">
                    <span className={`text-4xl ${!isEarned ? 'opacity-50 grayscale' : ''}`}>
                      {badge.icon}
                    </span>
                  </div>

                  <h4 className={`text-center font-bold ${isEarned ? 'text-gray-800 dark:text-gray-200' : 'text-gray-500'}`}>
                    {badge.name}
                  </h4>

                  <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {badge.description}
                  </p>

                  {!isEarned && (
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>{current}</span>
                        <span>{badge.requirement}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BadgeList;