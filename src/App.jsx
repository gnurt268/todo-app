import React from 'react';
import { useApp } from './contexts/AppContext';
import Header from './components/Layout/Header';
import Navigation from './components/Layout/Navigation';
import Notification from './components/Layout/Notification';
import Calendar from './components/Calendar/Calendar';
import TaskList from './components/Tasks/TaskList';
import StatsView from './components/Stats/StatsView';
import BadgeList from './components/Badges/BadgeList';

function App() {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'calendar' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Calendar />
            <TaskList />
          </div>
        )}

        {activeTab === 'stats' && <StatsView />}

        {activeTab === 'badges' && <BadgeList />}
      </main>

      <Notification />
    </div>
  );
}

export default App;