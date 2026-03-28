import React from 'react';
import './StatCard.css';
import { cn } from '../../lib/utils';

export function StatCard({ title, value, icon: Icon, description, className }) {
  return (
    <div className={cn('stat-card', className)}>
      <div className="stat-card-header">
        <h3 className="stat-card-title">{title}</h3>
        {Icon && <Icon className="stat-card-icon" size={24} aria-hidden="true" />}
      </div>
      <div className="stat-card-content">
        <div className="stat-card-value text-gradient">{value}</div>
        {description && <p className="stat-card-description">{description}</p>}
      </div>
    </div>
  );
}
