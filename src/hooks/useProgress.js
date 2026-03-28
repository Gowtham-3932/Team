import { useState, useCallback, useEffect } from 'react';
import { api } from '../services/api';

export function useDashboardData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getDashboardData();
      setData(res);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  return { data, loading, error, refetch: fetchDashboard };
}

export function useCourseDetail(courseId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCourse = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getCourseDetails(courseId);
      setData(res);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchCourse();
  }, [fetchCourse]);

  const updateProgress = async (activityId, completed, timeSpentAdd) => {
    // Optimistic update
    setData(prev => {
      if (!prev) return prev;
      const newModules = prev.modules.map(mod => {
        const hasActivity = mod.activities.some(a => a.id === activityId);
        if (!hasActivity) return mod;

        const newActivities = mod.activities.map(act => {
          if (act.id === activityId) {
            return {
              ...act,
              status: {
                completed,
                timeSpent: act.status.timeSpent + timeSpentAdd
              }
            };
          }
          return act;
        });

        const modCompletedActs = newActivities.filter(a => a.status.completed).length;
        const modProgress = newActivities.length === 0 ? 0 : Math.round((modCompletedActs / newActivities.length) * 100);

        return {
          ...mod,
          activities: newActivities,
          progress: modProgress
        };
      });

      return { ...prev, modules: newModules };
    });

    try {
      await api.updateActivityProgress(activityId, completed, timeSpentAdd);
    } catch (err) {
      // Revert if API fails
      fetchCourse();
      console.error('Failed to update progress', err);
    }
  };

  return { data, loading, error, refetch: fetchCourse, updateProgress };
}
