import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Book, Trophy, Loader2, AlertCircle, ChevronRight } from 'lucide-react';
import { useDashboardData } from '../hooks/useProgress';
import { StatCard } from '../components/ui/StatCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ActivityChart } from '../components/charts/ActivityChart';
import { CourseFilter } from '../components/ui/CourseFilter';
import './Dashboard.css';

export default function Dashboard() {
  const { data, loading, error } = useDashboardData();
  const [filter, setFilter] = useState('all');

  // Derived state to compute chart data from courses
  const chartData = useMemo(() => {
    if (!data) return [];
    return data.courses.map(c => ({
      name: c.title.substring(0, 10) + '...', // Short name
      value: c.progress
    }));
  }, [data]);

  const filteredCourses = useMemo(() => {
    if (!data) return [];
    if (filter === 'completed') return data.courses.filter(c => c.progress === 100);
    if (filter === 'in-progress') return data.courses.filter(c => c.progress > 0 && c.progress < 100);
    return data.courses; // 'all'
  }, [data, filter]);

  if (loading) {
    return (
      <div className="loading-view" role="status" aria-busy="true">
        <Loader2 size={48} className="loader" />
        <p>Loading your progress...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-view" role="alert">
        <AlertCircle size={48} className="text-secondary" />
        <p>Error loading dashboard: {error}</p>
      </div>
    );
  }

  const formatHours = (mins) => `${Math.floor(mins / 60)}h ${mins % 60}m`;

  return (
    <div className="layout-container dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1 className="page-title">Welcome back, {data?.user?.name}</h1>
          <p className="page-subtitle">Here's an overview of your learning journey.</p>
        </div>
      </header>

      <section className="dashboard-stats" aria-label="Overall Statistics">
        <StatCard 
          title="Overall Progress" 
          value={`${data.stats.overallProgress}%`} 
          icon={Trophy} 
        />
        <StatCard 
          title="Time Spent" 
          value={formatHours(data.stats.totalLearningTime)} 
          icon={Clock} 
        />
        <StatCard 
          title="Courses Completed" 
          value={data.stats.completedCourses} 
          icon={Book} 
        />
      </section>

      <div className="dashboard-layout">
        <section className="courses-section" aria-label="Enrolled Courses">
          <div className="section-header">
            <h2>Your Courses</h2>
            <CourseFilter value={filter} onChange={setFilter} />
          </div>
          
          <div className="courses-grid">
            {filteredCourses.length > 0 ? (
              filteredCourses.map(course => (
                <Link to={`/course/${course.id}`} key={course.id} className="course-card">
                  <div className="course-card-content">
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                  </div>
                  <div className="course-card-footer">
                    <ProgressBar 
                      value={course.progress} 
                      label={`${course.progress}% Completed`} 
                      showLabel 
                    />
                  </div>
                </Link>
              ))
            ) : (
              <div className="empty-state">
                <p>No courses found for this filter.</p>
              </div>
            )}
          </div>
        </section>

        <aside className="dashboard-sidebar">
          <ActivityChart 
            title="Course Completion Breakdown" 
            data={chartData} 
            dataKey="value" 
            nameKey="name" 
          />
        </aside>
      </div>
    </div>
  );
}
