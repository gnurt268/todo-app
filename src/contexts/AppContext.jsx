import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { formatDateKey, isToday, isFuture } from '../utils/dateUtils';
import { DEFAULT_TASKS, BADGES, getPriorityById } from '../utils/constants';

const AppContext = createContext();

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within AppProvider');
    return context;
};

export const AppProvider = ({ children }) => {
    // ========== THEME ==========
    const [darkMode, setDarkMode] = useLocalStorage('todo_darkMode', false);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    // ========== DATE ==========
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [currentMonth, setCurrentMonth] = useState(new Date());

    // ========== TASKS ==========
    // Lưu trữ: { "2024-01-15": { "task-id": { completed: true, ... } } }
    const [taskData, setTaskData] = useLocalStorage('todo_tasks', {});

    // Custom tasks (không phải default)
    const [customTasks, setCustomTasks] = useLocalStorage('todo_customTasks', []);

    // ========== USER STATS ==========
    const [userStats, setUserStats] = useLocalStorage('todo_stats', {
        points: 0,
        totalCompleted: 0,
        earnedBadges: [],
    });

    // ========== NOTIFICATION ==========
    const [notification, setNotification] = useState(null);

    const showNotification = useCallback((message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    }, []);

    // ========== TAB ==========
    const [activeTab, setActiveTab] = useState('calendar');

    // ========== TASK HELPERS ==========

    // Lấy tasks cho 1 ngày cụ thể
    const getTasksForDate = useCallback((date) => {
        const dateKey = formatDateKey(date);
        const dayData = taskData[dateKey] || {};

        // Merge default tasks với trạng thái đã lưu
        const allTasks = DEFAULT_TASKS.map(task => ({
            ...task,
            completed: dayData[task.id]?.completed || false,
            completedAt: dayData[task.id]?.completedAt || null,
        }));

        // Thêm custom tasks
        customTasks.forEach(task => {
            allTasks.push({
                ...task,
                completed: dayData[task.id]?.completed || false,
                completedAt: dayData[task.id]?.completedAt || null,
            });
        });

        return allTasks;
    }, [taskData, customTasks]);

    // Tasks cho ngày đang chọn
    const selectedDateTasks = useMemo(() => {
        return getTasksForDate(selectedDate);
    }, [selectedDate, getTasksForDate]);

    // Toggle hoàn thành task
    const toggleTask = useCallback((taskId) => {
        const dateKey = formatDateKey(selectedDate);

        // Chỉ cho phép toggle ở ngày hôm nay
        if (!isToday(selectedDate)) return;

        setTaskData(prev => {
            const dayData = prev[dateKey] || {};
            const wasCompleted = dayData[taskId]?.completed || false;
            const newCompleted = !wasCompleted;

            // Cập nhật task
            const newDayData = {
                ...dayData,
                [taskId]: {
                    completed: newCompleted,
                    completedAt: newCompleted ? new Date().toISOString() : null,
                },
            };

            return { ...prev, [dateKey]: newDayData };
        });

        // Cập nhật stats
        const task = selectedDateTasks.find(t => t.id === taskId);
        const wasCompleted = taskData[dateKey]?.[taskId]?.completed || false;

        if (task && !wasCompleted) {
            const points = getPriorityById(task.priority).points;
            setUserStats(prev => {
                const newStats = {
                    ...prev,
                    points: prev.points + points,
                    totalCompleted: prev.totalCompleted + 1,
                };

                // Kiểm tra badges mới
                const newBadges = checkNewBadges(newStats, prev.earnedBadges);
                if (newBadges.length > 0) {
                    newStats.earnedBadges = [...prev.earnedBadges, ...newBadges.map(b => b.id)];
                    showNotification(`🎉 Đạt huy hiệu: ${newBadges[0].icon} ${newBadges[0].name}!`);
                }

                return newStats;
            });
        } else if (task && wasCompleted) {
            const points = getPriorityById(task.priority).points;
            setUserStats(prev => ({
                ...prev,
                points: Math.max(0, prev.points - points),
                totalCompleted: Math.max(0, prev.totalCompleted - 1),
            }));
        }
    }, [selectedDate, taskData, selectedDateTasks, setTaskData, setUserStats, showNotification]);

    // Thêm custom task
    const addTask = useCallback((taskData) => {
        const newTask = {
            id: `custom-${Date.now()}`,
            ...taskData,
            isDefault: false,
        };
        setCustomTasks(prev => [...prev, newTask]);
        showNotification('Đã thêm công việc mới!');
    }, [setCustomTasks, showNotification]);

    // Xóa custom task
    const deleteTask = useCallback((taskId) => {
        if (taskId.startsWith('default-')) {
            showNotification('Không thể xóa task mặc định!', 'error');
            return;
        }
        setCustomTasks(prev => prev.filter(t => t.id !== taskId));
        showNotification('Đã xóa công việc!');
    }, [setCustomTasks, showNotification]);

    // Cập nhật task
    const updateTask = useCallback((taskId, updates) => {
        setCustomTasks(prev => prev.map(t =>
            t.id === taskId ? { ...t, ...updates } : t
        ));
        showNotification('Đã cập nhật công việc!');
    }, [setCustomTasks, showNotification]);

    // ========== STATISTICS ==========

    // Tính streak
    const calculateStreak = useCallback(() => {
        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < 365; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateKey = formatDateKey(checkDate);
            const dayData = taskData[dateKey] || {};

            // Kiểm tra tất cả default tasks đã hoàn thành chưa
            const allDefaultCompleted = DEFAULT_TASKS.every(
                task => dayData[task.id]?.completed
            );

            if (allDefaultCompleted) {
                streak++;
            } else if (i > 0) {
                // Ngày hôm nay có thể chưa xong, bỏ qua
                break;
            }
        }

        return streak;
    }, [taskData]);

    const currentStreak = useMemo(() => calculateStreak(), [calculateStreak]);

    // Kiểm tra ngày đã hoàn thành hết chưa
    const isDayCompleted = useCallback((date) => {
        if (isFuture(date)) return null; // Tương lai

        const dateKey = formatDateKey(date);
        const dayData = taskData[dateKey] || {};

        return DEFAULT_TASKS.every(task => dayData[task.id]?.completed);
    }, [taskData]);

    // Tính level
    const level = useMemo(() => Math.floor(userStats.points / 100) + 1, [userStats.points]);

    // ========== BADGES ==========
    const checkNewBadges = (stats, earnedIds) => {
        const newBadges = [];

        BADGES.forEach(badge => {
            if (earnedIds.includes(badge.id)) return;

            let earned = false;
            if (badge.type === 'points' && stats.points >= badge.requirement) earned = true;
            if (badge.type === 'tasks' && stats.totalCompleted >= badge.requirement) earned = true;
            if (badge.type === 'streak' && currentStreak >= badge.requirement) earned = true;

            if (earned) newBadges.push(badge);
        });

        return newBadges;
    };

    // ========== THỐNG KÊ TUẦN/THÁNG ==========
    const statistics = useMemo(() => {
        const today = new Date();
        let weekCompleted = 0, weekTotal = 0;
        let monthCompleted = 0, monthTotal = 0;
        const missedTasks = {};

        for (let i = 0; i < 30; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dateKey = formatDateKey(checkDate);
            const dayData = taskData[dateKey] || {};

            DEFAULT_TASKS.forEach(task => {
                const completed = dayData[task.id]?.completed || false;

                if (i < 7) {
                    weekTotal++;
                    if (completed) weekCompleted++;
                }

                monthTotal++;
                if (completed) monthCompleted++;
                if (!completed) {
                    missedTasks[task.text] = (missedTasks[task.text] || 0) + 1;
                }
            });
        }

        const mostMissed = Object.entries(missedTasks)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([text, count]) => ({ text, count }));

        return {
            weekRate: weekTotal > 0 ? Math.round((weekCompleted / weekTotal) * 100) : 0,
            monthRate: monthTotal > 0 ? Math.round((monthCompleted / monthTotal) * 100) : 0,
            mostMissed,
        };
    }, [taskData]);

    // ========== CONTEXT VALUE ==========
    const value = {
        // Theme
        darkMode,
        setDarkMode,
        toggleDarkMode: () => setDarkMode(prev => !prev),

        // Tab
        activeTab,
        setActiveTab,

        // Date
        selectedDate,
        setSelectedDate,
        currentMonth,
        setCurrentMonth,

        // Tasks
        selectedDateTasks,
        getTasksForDate,
        toggleTask,
        addTask,
        deleteTask,
        updateTask,
        isDayCompleted,

        // Stats
        userStats,
        currentStreak,
        level,
        statistics,

        // Notification
        notification,
        showNotification,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};