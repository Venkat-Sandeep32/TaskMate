import React from 'react';
import { ListIcon, ClockIcon, CheckCircleIcon } from './Icons';

export default function StatsGrid({ counts }) {
  const stats = [
    {
      label: 'Total Tasks',
      value: counts.total,
      icon: ListIcon,
      tone: 'indigo',
    },
    {
      label: 'Pending Tasks',
      value: counts.pending,
      icon: ClockIcon,
      tone: 'amber',
    },
    {
      label: 'Completed Tasks',
      value: counts.completed,
      icon: CheckCircleIcon,
      tone: 'emerald',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Task Statistics">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className={`stat-card stat-${stat.tone}`}>
            <div className="stat-info">
              <span className="stat-label">{stat.label}</span>
              <strong className="stat-value">{stat.value}</strong>
            </div>
            <div className="stat-icon-wrap">
              <Icon size={22} />
            </div>
          </div>
        );
      })}
    </section>
  );
}
