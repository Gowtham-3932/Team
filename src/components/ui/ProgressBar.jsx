import React from 'react';
import './ProgressBar.css';
import { cn } from '../../lib/utils';

export function ProgressBar({ 
  value = 0, 
  max = 100, 
  color = 'var(--primary-color)', 
  height = '8px',
  label = 'Progress',
  showLabel = false,
  className 
}) {
  const percentage = Math.round((Math.min(Math.max(value, 0), max) / max) * 100);

  return (
    <div className={cn('progress-container', className)}>
      {showLabel && (
        <div className="progress-label-row">
          <span className="progress-label" id="progress-label">{label}</span>
          <span className="progress-value">{percentage}%</span>
        </div>
      )}
      <div 
        className="progress-track"
        style={{ height }}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-labelledby={showLabel ? "progress-label" : undefined}
        aria-label={!showLabel ? label : undefined}
      >
        <div 
          className="progress-fill" 
          style={{ 
            width: `${percentage}%`,
            backgroundColor: color 
          }}
        />
      </div>
    </div>
  );
}
