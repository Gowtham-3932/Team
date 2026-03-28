import React from 'react';
import './CircularProgress.css';
import { cn } from '../../lib/utils';

export function CircularProgress({ 
  value = 0, 
  size = 120, 
  strokeWidth = 10,
  color = 'var(--primary-color)',
  trackColor = 'var(--bg-tertiary)',
  label,
  className
}) {
  const percentage = Math.round(Math.min(Math.max(value, 0), 100));
  
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div 
      className={cn('circular-progress-container', className)} 
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label={label || `${percentage}% completed`}
    >
      <svg
        className="circular-progress-svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          className="circular-progress-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={trackColor}
          fill="none"
        />
        <circle
          className="circular-progress-fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={color}
          fill="none"
          strokeLinecap="round"
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: strokeDashoffset
          }}
        />
      </svg>
      <div className="circular-progress-content">
        <span className="circular-progress-value">{percentage}%</span>
      </div>
    </div>
  );
}
