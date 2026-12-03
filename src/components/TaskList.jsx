import React from 'react';
import TaskCard from './TaskCard';
import { CheckSquareIcon, PlusIcon } from './Icons';

export default function TaskList({
  tasks,
  totalTasksCount,
  statusFilter,
  hasActiveFilters,
  onToggleComplete,
  onEdit,
  onDelete,
  onAddTask,
  onClearFilters,
}) {
  if (tasks.length === 0) {
    const isCompletelyEmpty = totalTasksCount === 0;

    let heading = 'No tasks match your filters';
    let message = 'Try adjusting your search term or priority filter.';

    if (isCompletelyEmpty) {
      heading = 'Your task list is empty';
      message = 'Create your first task to start organizing your day with TaskMate.';
    } else if (!hasActiveFilters && statusFilter === 'pending') {
      heading = 'No pending tasks';
      message = 'Great job! Every task on your list is completed.';
    } else if (!hasActiveFilters && statusFilter === 'completed') {
      heading = 'No completed tasks yet';
      message = 'Complete a pending task to see your progress here.';
    }

    return (
      <div className="empty-state">
        <div className="empty-icon">
          <CheckSquareIcon size={34} />
        </div>
        <h3>{heading}</h3>
        <p>{message}</p>
        {isCompletelyEmpty ? (
          <button type="button" className="btn btn-primary" onClick={onAddTask}>
            <PlusIcon size={18} />
            <span>Create First Task</span>
          </button>
        ) : hasActiveFilters ? (
          <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
            Clear Filters
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="task-list" aria-live="polite">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
