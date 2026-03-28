export const initialData = {
  user: {
    id: 'u1',
    name: 'Jane Doe',
  },
  courses: [
    {
      id: 'c1',
      title: 'Advanced React Patterns',
      description: 'Master component composition, hooks, and performance.',
      totalModules: 3,
    },
    {
      id: 'c2',
      title: 'Fullstack Next.js',
      description: 'Build robust SSR applications with App Router.',
      totalModules: 2,
    },
    {
      id: 'c3',
      title: 'CSS Architecture',
      description: 'Scalable styles with vanilla CSS.',
      totalModules: 2,
    }
  ],
  modules: [
    { id: 'm1', courseId: 'c1', title: 'Context & Reducers', order: 1 },
    { id: 'm2', courseId: 'c1', title: 'Custom Hooks', order: 2 },
    { id: 'm3', courseId: 'c1', title: 'Performance Optimization', order: 3 },
    { id: 'm4', courseId: 'c2', title: 'Routing & Layouts', order: 1 },
    { id: 'm5', courseId: 'c2', title: 'Data Fetching', order: 2 },
    { id: 'm6', courseId: 'c3', title: 'CSS Variables', order: 1 },
    { id: 'm7', courseId: 'c3', title: 'Layouts', order: 2 },
  ],
  activities: [
    { id: 'a1', moduleId: 'm1', title: 'Understanding Context Providers', durationMin: 15, type: 'video' },
    { id: 'a2', moduleId: 'm1', title: 'Refactoring to useReducer', durationMin: 25, type: 'exercise' },
    { id: 'a3', moduleId: 'm2', title: 'Building useFetch', durationMin: 20, type: 'video' },
    { id: 'a4', moduleId: 'm3', title: 'React.memo & useMemo', durationMin: 30, type: 'video' },
    { id: 'a5', moduleId: 'm3', title: 'Optimization Lab', durationMin: 45, type: 'exercise' },
    { id: 'a6', moduleId: 'm4', title: 'Nested Routing Basics', durationMin: 15, type: 'video' },
    { id: 'a7', moduleId: 'm5', title: 'Server Components vs Client Components', durationMin: 20, type: 'reading' },
    { id: 'a8', moduleId: 'm6', title: 'Theming Basics', durationMin: 10, type: 'video' },
    { id: 'a9', moduleId: 'm7', title: 'Grid vs Flexbox', durationMin: 20, type: 'reading' },
  ],
  // Progress state mapping: { [activityId]: { completed: boolean, timeSpent: number } }
  progress: {
    'a1': { completed: true, timeSpent: 15 },
    'a2': { completed: true, timeSpent: 30 }, // Took longer than expected
    'a3': { completed: false, timeSpent: 5 },
    'a6': { completed: true, timeSpent: 12 },
    'a8': { completed: true, timeSpent: 10 },
  }
};

// Initialize localStorage if empty
if (!localStorage.getItem('learning_progress_data')) {
  localStorage.setItem('learning_progress_data', JSON.stringify(initialData));
}

const AUTH_USERS_KEY = 'learning_track_auth_users';
const AUTH_SESSION_KEY = 'learning_track_auth_session';

if (!localStorage.getItem(AUTH_USERS_KEY)) {
  localStorage.setItem(
    AUTH_USERS_KEY,
    JSON.stringify([
      {
        id: initialData.user.id,
        name: initialData.user.name,
        email: 'jane@example.com',
        password: 'password123'
      }
    ])
  );
}

if (!localStorage.getItem(AUTH_SESSION_KEY)) {
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ userId: null }));
}

const getStoredData = () => {
  return JSON.parse(localStorage.getItem('learning_progress_data') || '{}');
};

const saveStoredData = (data) => {
  localStorage.setItem('learning_progress_data', JSON.stringify(data));
};

const getAuthUsers = () => JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '[]');

const saveAuthUsers = (users) => {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
};

const getAuthSession = () => JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || '{"userId":null}');

const saveAuthSession = (session) => {
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
};

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email
});

const syncLearningUser = (user) => {
  const data = getStoredData();
  saveStoredData({
    ...data,
    user: { id: user.id, name: user.name }
  });
};

const notifyAuthChanged = () => {
  window.dispatchEvent(new Event('auth-changed'));
};

// Simulated network delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  signup: async ({ name, email, password }) => {
    await delay(350);
    const normalizedEmail = email.trim().toLowerCase();
    const users = getAuthUsers();
    const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      throw new Error('An account with this email already exists');
    }

    const newUser = {
      id: `u${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password
    };

    users.push(newUser);
    saveAuthUsers(users);
    saveAuthSession({ userId: newUser.id });
    syncLearningUser(newUser);
    notifyAuthChanged();
    return sanitizeUser(newUser);
  },

  signin: async ({ email, password }) => {
    await delay(300);
    const normalizedEmail = email.trim().toLowerCase();
    const users = getAuthUsers();
    const user = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!user || user.password !== password) {
      throw new Error('Invalid email or password');
    }

    saveAuthSession({ userId: user.id });
    syncLearningUser(user);
    notifyAuthChanged();
    return sanitizeUser(user);
  },

  signout: async () => {
    await delay(150);
    saveAuthSession({ userId: null });
    notifyAuthChanged();
  },

  getCurrentUser: () => {
    const session = getAuthSession();
    if (!session?.userId) return null;

    const users = getAuthUsers();
    const user = users.find((u) => u.id === session.userId);
    return user ? sanitizeUser(user) : null;
  },

  // Get all dashboard summary data
  getDashboardData: async () => {
    await delay(600);
    const data = getStoredData();

    // Calculate overall stats
    let totalTime = 0;
    let completedActivities = 0;
    Object.values(data.progress).forEach(p => {
      totalTime += p.timeSpent || 0;
      if (p.completed) completedActivities++;
    });

    const totalActivities = data.activities.length;
    const overallProgress = totalActivities === 0 ? 0 : Math.round((completedActivities / totalActivities) * 100);

    // Calculate courses list with their individual progress
    const coursesWithProgress = data.courses.map(course => {
      const courseModules = data.modules.filter(m => m.courseId === course.id);
      const moduleIds = courseModules.map(m => m.id);
      const courseActivities = data.activities.filter(a => moduleIds.includes(a.moduleId));
      
      let courseCompActs = 0;
      courseActivities.forEach(a => {
        if (data.progress[a.id]?.completed) courseCompActs++;
      });
      
      return {
        ...course,
        progress: courseActivities.length === 0 ? 0 : Math.round((courseCompActs / courseActivities.length) * 100)
      };
    });

    return {
      user: data.user,
      stats: {
        overallProgress,
        totalLearningTime: totalTime,
        completedCourses: coursesWithProgress.filter(c => c.progress === 100).length
      },
      courses: coursesWithProgress
    };
  },

  // Get specific course data with modules and activities
  getCourseDetails: async (courseId) => {
    await delay(400);
    const data = getStoredData();
    const course = data.courses.find(c => c.id === courseId);
    if (!course) throw new Error('Course not found');

    const courseModules = data.modules.filter(m => m.courseId === courseId).sort((a,b) => a.order - b.order);
    
    // Attach activities and their progress to each module
    const modulesWithActivities = courseModules.map(module => {
      const activities = data.activities.filter(a => a.moduleId === module.id).map(activity => ({
        ...activity,
        status: data.progress[activity.id] || { completed: false, timeSpent: 0 }
      }));
      
      let modCompletedActs = activities.filter(a => a.status.completed).length;
      let modProgress = activities.length === 0 ? 0 : Math.round((modCompletedActs / activities.length) * 100);

      return {
        ...module,
        activities,
        progress: modProgress
      };
    });

    return {
      ...course,
      modules: modulesWithActivities
    };
  },

  // Update activity progress
  updateActivityProgress: async (activityId, completed, timeSpentAdd = 0) => {
    await delay(300);
    const data = getStoredData();
    const currentProg = data.progress[activityId] || { completed: false, timeSpent: 0 };
    
    data.progress[activityId] = {
      completed,
      timeSpent: currentProg.timeSpent + timeSpentAdd
    };
    
    saveStoredData(data);
    return data.progress[activityId];
  }
};
