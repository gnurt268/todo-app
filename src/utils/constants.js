// Categories
export const CATEGORIES = [
  { id: 'work', name: 'Công việc', color: '#3b82f6', icon: '💼' },
  { id: 'health', name: 'Sức khỏe', color: '#10b981', icon: '💪' },
  { id: 'study', name: 'Học tập', color: '#8b5cf6', icon: '📚' },
  { id: 'personal', name: 'Cá nhân', color: '#f59e0b', icon: '⭐' },
];

// Priorities
export const PRIORITIES = [
  { id: 'high', name: 'Cao', color: '#ef4444', points: 15 },
  { id: 'medium', name: 'Trung bình', color: '#f59e0b', points: 10 },
  { id: 'low', name: 'Thấp', color: '#10b981', points: 5 },
];

// Default tasks - hiển thị mỗi ngày
export const DEFAULT_TASKS = [
  { id: 'default-1', text: 'Code Project', category: 'work', priority: 'high', isDefault: true },
  { id: 'default-2', text: 'Tập Gym', category: 'health', priority: 'high', isDefault: true },
  { id: 'default-3', text: 'Luyện Tiếng Anh', category: 'study', priority: 'high', isDefault: true },
];

// Badge definitions
export const BADGES = [
  { id: 'streak_7', name: 'Tuần hoàn hảo', description: 'Hoàn thành 7 ngày liên tiếp', icon: '🔥', type: 'streak', requirement: 7 },
  { id: 'streak_30', name: 'Tháng kỷ luật', description: 'Hoàn thành 30 ngày liên tiếp', icon: '⚡', type: 'streak', requirement: 30 },
  { id: 'streak_100', name: 'Bậc thầy kiên trì', description: 'Hoàn thành 100 ngày liên tiếp', icon: '👑', type: 'streak', requirement: 100 },
  { id: 'points_100', name: 'Khởi đầu', description: 'Đạt 100 điểm', icon: '🌟', type: 'points', requirement: 100 },
  { id: 'points_500', name: 'Tiến bộ vượt bậc', description: 'Đạt 500 điểm', icon: '💎', type: 'points', requirement: 500 },
  { id: 'points_1000', name: 'Siêu sao', description: 'Đạt 1000 điểm', icon: '🏆', type: 'points', requirement: 1000 },
  { id: 'tasks_10', name: 'Mới bắt đầu', description: 'Hoàn thành 10 công việc', icon: '📝', type: 'tasks', requirement: 10 },
  { id: 'tasks_50', name: 'Chăm chỉ', description: 'Hoàn thành 50 công việc', icon: '📚', type: 'tasks', requirement: 50 },
  { id: 'tasks_100', name: 'Siêng năng', description: 'Hoàn thành 100 công việc', icon: '🎯', type: 'tasks', requirement: 100 },
];

// Helpers
export const getCategoryById = (id) => CATEGORIES.find(c => c.id === id) || CATEGORIES[3];
export const getPriorityById = (id) => PRIORITIES.find(p => p.id === id) || PRIORITIES[1];