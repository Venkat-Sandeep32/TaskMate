import React from 'react';
import { CalendarIcon, EditIcon, TrashIcon, CheckIcon } from './Icons';
import { formatDueDate, getDueStatus } from '../utils/storage';

const PRIORITY_LABELS = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export default function TaskCard({ task, onToggleComplete, onEdit, onDelete }) {
  const dueStatus = getDueStatus(task.dueDate, task.completed);

  return (
    <article className={`task-card ${task.completed ? 'task-completed' : ''}`}>
      <div className="task-card-main">
        <button
          type="button"
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggleComplete(task.id)}
          aria-label={task.completed ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
          aria-pressed={task.completed}
        >
          {task.completed && <CheckIcon size={13} />}
        </button>

        <div className="task-content">
          <div className="task-top-row">
            <h3 className="task-title">{task.title}</h3>
            <div className="task-badges">
              <span className={`badge badge-priority-${task.priority}`}>
                {PRIORITY_LABELS[task.priority] || 'Medium'}
              </span>
              <span className={`badge ${task.completed ? 'badge-completed' : 'badge-pending'}`}>
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
          </div>

          {task.description && <p className="task-description">{task.description}</p>}

          <div className="task-meta">
            {task.dueDate ? (
              <span className={`due-date due-${dueStatus}`}>
                <CalendarIcon size={14} />
                <span>
                  {dueStatus === 'overdue' && 'Overdue · '}
                  {dueStatus === 'today' && 'Due Today · '}
                  {formatDueDate(task.dueDate)}
                </span>
              </span>
            ) : (
              <span className="due-date due-none">
                <CalendarIcon size={14} />
                <span>No due date</span>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="action-btn action-edit"
          onClick={() => onEdit(task)}
          aria-label={`Edit task "${task.title}"`}
          title="Edit task"
        >
          <EditIcon size={16} />
        </button>
        <button
          type="button"
          className="action-btn action-delete"
          onClick={() => onDelete(task)}
          aria-label={`Delete task "${task.title}"`}
          title="Delete task"
        >
          <TrashIcon size={16} />
        </button>
      </div>
    </article>
  );
}
