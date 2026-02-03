import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { getDaysInMonth, getMonthName, DAY_NAMES, isSameDate, isToday, isFuture } from '../../utils/dateUtils';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CheckIcon from '@mui/icons-material/Check';

const Calendar = () => {
  const { currentMonth, setCurrentMonth, selectedDate, setSelectedDate, isDayCompleted } = useApp();

  const days = getDaysInMonth(currentMonth);

  const changeMonth = (delta) => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + delta);
    setCurrentMonth(newDate);
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    setSelectedDate(today);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <IconButton onClick={() => changeMonth(-1)}>
          <ChevronLeftIcon />
        </IconButton>
        
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">
            {getMonthName(currentMonth.getMonth())} {currentMonth.getFullYear()}
          </h2>
          <button onClick={goToToday} className="text-sm text-blue-500 hover:text-blue-600 mt-1">
            Hôm nay
          </button>
        </div>

        <IconButton onClick={() => changeMonth(1)}>
          <ChevronRightIcon />
        </IconButton>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAY_NAMES.map(day => (
          <div key={day} className="text-center text-sm font-semibold text-gray-500 dark:text-gray-400 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (!day) return <div key={index} className="aspect-square" />;

          const isSelected = isSameDate(day, selectedDate);
          const isTodayDate = isToday(day);
          const isFutureDate = isFuture(day);
          const completed = isDayCompleted(day);

          let bgColor = 'bg-gray-100 dark:bg-gray-700';
          if (!isFutureDate && completed !== null) {
            bgColor = completed ? 'bg-green-200 dark:bg-green-800' : 'bg-red-200 dark:bg-red-800';
          }

          return (
            <button
              key={index}
              onClick={() => setSelectedDate(day)}
              className={`
                aspect-square rounded-lg flex flex-col items-center justify-center relative
                transition-all duration-200 hover:scale-105
                ${bgColor}
                ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-800' : ''}
                ${isTodayDate ? 'border-2 border-amber-500 font-bold' : ''}
              `}
            >
              <span className={`text-sm ${isTodayDate ? 'text-amber-600 dark:text-amber-400' : 'text-gray-700 dark:text-gray-300'}`}>
                {day.getDate()}
              </span>
              
              {!isFutureDate && completed && (
                <CheckIcon className="absolute top-0.5 right-0.5 text-green-600 dark:text-green-400" style={{ fontSize: 12 }} />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4 mt-4 text-sm">
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 rounded bg-green-200 dark:bg-green-800" />
          <span className="text-gray-600 dark:text-gray-400">Hoàn thành</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 rounded bg-red-200 dark:bg-red-800" />
          <span className="text-gray-600 dark:text-gray-400">Chưa xong</span>
        </div>
      </div>
    </div>
  );
};

export default Calendar;