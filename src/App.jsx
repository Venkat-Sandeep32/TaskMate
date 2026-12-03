
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import StatsGrid from './components/StatsGrid';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import ConfirmModal from './components/ConfirmModal';
import { MenuIcon, PlusIcon, CheckSquareIcon } from './components/Icons';
import { loadTasks, saveTasks, generateId, parseLocalDate } from './utils/storage';

const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 };

const VIEW_TITLES = {
  all: { title: 'All Tasks', subtitle: 'Manage everything on your plate in one place.' },
  pending: { title: 'Pending Tasks', subtitle: 'Focus on tasks waiting to be completed.' },
  completed: { title: 'Completed Tasks', subtitle: 'Review everything you have accomplished.' },
};

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const counts = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    const total = tasks.length;
    return {
      total,
      completed,
      pending: total - completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (statusFilter === 'pending' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;

      if (query) {
        const matchesTitle = task.title.toLowerCase().includes(query);
        const matchesDesc = (task.description || '').toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'priority') {
        const diff = (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
        if (diff !== 0) return diff;
      } else if (sortBy === 'dueDate') {
        const dateA = parseLocalDate(a.dueDate);
        const dateB = parseLocalDate(b.dueDate);
        if (dateA && dateB) return dateA - dateB;
        if (dateA) return -1;
        if (dateB) return 1;
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [tasks, statusFilter, priorityFilter, searchQuery, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || priorityFilter !== 'all' || sortBy !== 'newest';

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = (formData) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id ? { ...task, ...formData } : task
        )
      );
    } else {
      const newTask = {
        id: generateId(),
        ...formData,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }
    handleCloseTaskModal();
  };

  const handleToggleComplete = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    setTasks((prev) => prev.filter((task) => task.id !== taskToDelete.id));
    setTaskToDelete(null);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setPriorityFilter('all');
    setSortBy('newest');
  };

  const currentView = VIEW_TITLES[statusFilter] || VIEW_TITLES.all;

  return (
    <div className="app-shell">
      <Sidebar
        statusFilter={statusFilter}
        onSelectStatus={setStatusFilter}
        counts={counts}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onAddTask={handleOpenCreateModal}
      />

      <div className="main-wrapper">
        {/* Mobile Top Bar */}
        <header className="mobile-header">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon size={22} />
          </button>

          <div className="mobile-brand">
            <CheckSquareIcon size={20} className="mobile-brand-icon" />
            <span>TaskMate</span>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleOpenCreateModal}
          >
            <PlusIcon size={16} />
            <span>Add</span>
          </button>
        </header>

        <main className="main-content">
          <div className="page-header">
            <div>
              <h2 className="page-title">{currentView.title}</h2>
              <p className="page-subtitle">{currentView.subtitle}</p>
            </div>

            <button
              type="button"
              className="btn btn-primary desktop-add-btn"
              onClick={handleOpenCreateModal}
            >
              <PlusIcon size={18} />
              <span>Add Task</span>
            </button>
          </div>

          <StatsGrid counts={counts} />

          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />

          <div className="results-summary">
            <span>
              Showing <strong>{filteredTasks.length}</strong>{' '}
              {filteredTasks.length === 1 ? 'task' : 'tasks'}
              {' · '}
              <strong>{counts.pending}</strong> pending overall
            </span>
          </div>

          <TaskList
            tasks={filteredTasks}
            totalTasksCount={tasks.length}
            statusFilter={statusFilter}
            hasActiveFilters={hasActiveFilters}
            onToggleComplete={handleToggleComplete}
            onEdit={handleOpenEditModal}
            onDelete={(task) => setTaskToDelete(task)}
            onAddTask={handleOpenCreateModal}
            onClearFilters={handleClearFilters}
          />
        </main>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        editingTask={editingTask}
        onClose={handleCloseTaskModal}
        onSave={handleSaveTask}
      />

      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        task={taskToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
