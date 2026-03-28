import React from 'react';
import './CourseFilter.css';

const OPTIONS = [
  { value: 'all', label: 'All Courses' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' }
];

export function CourseFilter({ value, onChange }) {
  return (
    <div className="course-filter" role="group" aria-label="Filter Courses">
      {OPTIONS.map(opt => (
        <button
          key={opt.value}
          className={`filter-btn ${value === opt.value ? 'active' : ''}`}
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
