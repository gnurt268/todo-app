import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { formatDateDisplay, isToday } from '../../utils/dateUtils';
import { CATEGORIES, getCategoryById, getPriorityById } from '../../utils/constants';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import TaskForm from './TaskForm';

const TaskList = () => {
  const { selectedDate, selectedDateTasks, toggleTask, deleteTask } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');

  const isSelectedToday = isToday(selectedDate);

  const filteredTasks = filter === 'all' 
    ? selectedDateTasks 
    : selectedDateTasks.filter(t => t.category === filter);

  const completedCount = selectedDateTasks.filter(t => t.completed).length;
  const totalCount = selectedDateTasks.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            📅 {formatDateDisplay(selectedDate)}
            {isSelectedToday && <span className="ml-2 text-sm text-amber-500">(Hôm nay)</span>}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {completedCount}/{totalCount} hoàn thành ({percent}%)
          </p>
        </div>

        {isSelectedToday && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            <AddIcon fontSize="small" />
            Thêm
          </button>
        )}
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full mb-4 overflow-hidden">
        <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${percent}%` }} />
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
            filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
          }`}
        >
          Tất cả
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-3 py-1 rounded-full text-sm whitespace-nowrap transition-colors ${
              filter === cat.id ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
            }`}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">Không có công việc</p>
        ) : (
          filteredTasks.map(task => {
            const category = getCategoryById(task.category);
            const priority = getPriorityById(task.priority);

            return (
              <div
                key={task.id}
                className={`flex items-center gap-3 p-4 rounded-lg border transition-all ${
                  task.completed
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                } ${!isSelectedToday ? 'opacity-70' : ''}`}
              >
                <Checkbox
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  disabled={!isSelectedToday}
                  sx={{ color: priority.color, '&.Mui-checked': { color: '#10b981' } }}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${category.color}20`, color: category.color }}
                    >
                      {category.icon} {category.name}
                    </span>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: priority.color }} />
                  </div>
                  <p className={`mt-1 ${task.completed ? 'line-through text-gray-400' : 'text-gray-800 dark:text-gray-200'}`}>
                    {task.text}
                  </p>
                </div>

                {isSelectedToday && !task.isDefault && (
                  <div className="flex items-center gap-1">
                    <IconButton size="small" onClick={() => setEditingTask(task)}>
                      <EditIcon fontSize="small" className="text-amber-500" />
                    </IconButton>
                    <IconButton size="small" onClick={() => deleteTask(task.id)}>
                      <DeleteIcon fontSize="small" className="text-red-500" />
                    </IconButton>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Task Form Modal */}
      {(showForm || editingTask) && (
        <TaskForm
          task={editingTask}
          onClose={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
};

export default TaskList;