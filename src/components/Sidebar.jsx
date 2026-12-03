import React from 'react';
import {
  CheckSquareIcon,
  PlusIcon,
  ListIcon,
  ClockIcon,
  CheckCircleIcon,
  CloseIcon,
} from './Icons';

export default function Sidebar({
  statusFilter,
  onSelectStatus,
  counts,
  isOpen,
  onClose,
  onAddTask,
}) {
  const navItems = [
    { id: 'all', label: 'All Tasks', count: counts.total, icon: ListIcon },
    { id: 'pending', label: 'Pending', count: counts.pending, icon: ClockIcon },
    { id: 'completed', label: 'Completed', count: counts.completed, icon: CheckCircleIcon },
  ];

  const completionRate =
    counts.total > 0 ? Math.round((counts.completed / counts.total) * 100) : 0;

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`} aria-label="Primary Navigation">
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-icon">
              <CheckSquareIcon size={22} />
            </div>
            <div>
              <h1 className="brand-title">TaskMate</h1>
              <p className="brand-subtitle">Smart To-Do List</p>
            </div>
          </div>

          <button
            type="button"
            className="icon-btn mobile-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <button
          type="button"
          className="btn btn-primary sidebar-create-btn"
          onClick={() => {
            onAddTask();
            onClose();
          }}
        >
          <PlusIcon size={18} />
          <span>New Task</span>
        </button>

        <nav className="sidebar-nav">
          <p className="sidebar-section-label">Views</p>
          <ul className="nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = statusFilter === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      onSelectStatus(item.id);
                      onClose();
                    }}
                  >
                    <span className="nav-item-left">
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </span>
                    <span className="nav-badge">{item.count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="progress-card">
            <div className="progress-header">
              <span>Productivity</span>
              <strong>{completionRate}%</strong>
            </div>
            <div className="progress-track" role="progressbar" aria-valuenow={completionRate} aria-valuemin="0" aria-valuemax="100">
              <div
                className="progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <p className="progress-caption">
              {counts.completed} of {counts.total} tasks completed
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
