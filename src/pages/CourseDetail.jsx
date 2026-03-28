import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Circle, PlayCircle, BookOpen, Clock, Loader2, AlertCircle } from 'lucide-react';
import { useCourseDetail } from '../hooks/useProgress';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CircularProgress } from '../components/ui/CircularProgress';
import './CourseDetail.css';

export default function CourseDetail() {
  const { courseId } = useParams();
  const { data: course, loading, error, updateProgress } = useCourseDetail(courseId);

  if (loading) {
    return (
      <div className="loading-view" role="status" aria-busy="true">
        <Loader2 size={48} className="loader" />
        <p>Loading course details...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="error-view" role="alert">
        <AlertCircle size={48} className="text-secondary" />
        <p>Error: {error || 'Course not found'}</p>
        <Link to="/" className="btn btn-primary mt-4">Return to Dashboard</Link>
      </div>
    );
  }

  const handleToggleActivity = (activity) => {
    // If not completed, we add its duration to the time spent. Reversing it removes time.
    const isCompleted = activity.status.completed;
    const timeSpentDelta = isCompleted ? -activity.durationMin : activity.durationMin;
    updateProgress(activity.id, !isCompleted, timeSpentDelta);
  };

  const getActivityIcon = (type, isCompleted) => {
    if (isCompleted) return <CheckCircle className="activity-icon text-success" size={20} />;
    if (type === 'video') return <PlayCircle className="activity-icon text-primary" size={20} />;
    if (type === 'reading') return <BookOpen className="activity-icon text-primary" size={20} />;
    return <Circle className="activity-icon text-secondary" size={20} />;
  };

  // Derive overall course progress from modules
  const allActivities = course.modules.flatMap(m => m.activities);
  const completedActs = allActivities.filter(a => a.status.completed).length;
  const overallProgress = allActivities.length === 0 ? 0 : Math.round((completedActs / allActivities.length) * 100);

  return (
    <div className="layout-container course-page">
      <Link to="/" className="back-link" aria-label="Back to Dashboard">
        <ArrowLeft size={20} /> Dashboard
      </Link>

      <header className="course-header">
        <div className="course-title-section">
          <h1 className="page-title">{course.title}</h1>
          <p className="page-subtitle mb-0">{course.description}</p>
        </div>
        <div className="course-progress-summary">
          <CircularProgress 
            value={overallProgress} 
            size={100} 
            strokeWidth={8} 
            label="Overall Course Progress" 
          />
        </div>
      </header>

      <div className="modules-list">
        {course.modules.map((module, idx) => (
          <section key={module.id} className="module-card" aria-labelledby={`module-title-${module.id}`}>
            <header className="module-header">
              <div>
                <span className="module-label">Module {idx + 1}</span>
                <h2 id={`module-title-${module.id}`} className="module-title">{module.title}</h2>
              </div>
              <div className="module-progress">
                <ProgressBar 
                  value={module.progress} 
                  label={`${module.progress}%`} 
                  showLabel 
                  color={module.progress === 100 ? 'var(--success-color)' : 'var(--primary-color)'}
                />
              </div>
            </header>
            
            <ul className="activities-list">
              {module.activities.map(activity => (
                <li key={activity.id} className={`activity-item ${activity.status.completed ? 'completed' : ''}`}>
                  <button 
                    className="activity-toggle-btn" 
                    onClick={() => handleToggleActivity(activity)}
                    aria-label={`Mark ${activity.title} as ${activity.status.completed ? 'incomplete' : 'complete'}`}
                    aria-pressed={activity.status.completed}
                  >
                    {getActivityIcon(activity.type, activity.status.completed)}
                    <div className="activity-details">
                      <span className="activity-title">{activity.title}</span>
                      <span className="activity-meta">
                        <Clock size={14} /> {activity.durationMin} min • {activity.type}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
