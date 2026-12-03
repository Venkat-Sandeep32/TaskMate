import React, { useEffect } from 'react';
import { AlertTriangleIcon } from './Icons';

export default function ConfirmModal({ isOpen, task, onConfirm, onCancel }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen || !task) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="modal-card modal-card-sm" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-body">
          <div className="confirm-icon">
            <AlertTriangleIcon size={26} />
          </div>
          <h2 id="confirm-modal-title">Delete Task?</h2>
          <p>
            Are you sure you want to delete <strong>"{task.title}"</strong>? This action cannot be
            undone.
          </p>
        </div>

        <div className="modal-footer confirm-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
}
