import React from 'react';
import { SearchIcon, CloseIcon } from './Icons';

const PRIORITIES = [
  { id: 'all', label: 'All Priorities' },
  { id: 'high', label: 'High' },
  { id: 'medium', label: 'Medium' },
  { id: 'low', label: 'Low' },
];

export default function FilterBar({
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
}) {
  return (
    <section className="filter-bar" aria-label="Search and Filter Tasks">
      <div className="search-box">
        <SearchIcon size={18} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks by title or description..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <CloseIcon size={15} />
          </button>
        )}
      </div>

      <div className="filter-controls">
        <div className="priority-pills" role="group" aria-label="Filter by priority">
          {PRIORITIES.map((priority) => (
            <button
              key={priority.id}
              type="button"
              className={`filter-pill ${priorityFilter === priority.id ? 'active' : ''}`}
              onClick={() => onPriorityChange(priority.id)}
            >
              {priority.label}
            </button>
          ))}
        </div>

        <div className="sort-wrap">
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort tasks"
          >
            <option value="newest">Sort: Newest</option>
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn-link clear-filters-btn"
              onClick={onClearFilters}
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
