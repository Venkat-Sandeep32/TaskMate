const STORAGE_KEY = 'taskmate_tasks_v1';

const INITIAL_TASKS = [
  {
    id: 'sample-1',
    title: 'Finalize Q4 project roadmap',
    description: 'Review sprint milestones with the engineering and design leads before Friday.',
    priority: 'high',
    dueDate: getRelativeDate(1),
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'sample-2',
    title: 'Update portfolio case studies',
    description: 'Add screenshots and metrics from the recent dashboard redesign.',
    priority: 'medium',
    dueDate: getRelativeDate(4),
    completed: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'sample-3',
    title: 'Organize workspace & desk setup',
    description: 'Clear old sticky notes and label charger cables.',
    priority: 'low',
    dueDate: getRelativeDate(-1),
    completed: true,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
];

function getRelativeDate(offsetDays) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TASKS));
      return INITIAL_TASKS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load tasks from localStorage:', error);
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks to localStorage:', error);
  }
}

export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function parseLocalDate(dateString) {
  if (!dateString) return null;
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

export function formatDueDate(dateString) {
  const date = parseLocalDate(dateString);
  if (!date) return '';
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getDueStatus(dateString, completed) {
  if (!dateString || completed) return 'normal';
  const due = parseLocalDate(dateString);
  if (!due) return 'normal';

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (due < today) return 'overdue';
  if (due.getTime() === today.getTime()) return 'today';
  return 'normal';
}
