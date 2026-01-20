/**
 * API Service
 * Simulasi API calls untuk integrasi backend
 * Di masa depan, replace dengan actual API calls ke Laravel backend
 */

// Simulasi delay network
const NETWORK_DELAY = 500; // milliseconds

const delay = (ms = NETWORK_DELAY) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authApi = {
  // Login endpoint
  login: async (email, password) => {
    await delay();
    // Placeholder untuk actual API call:
    // const response = await fetch('https://api.company.com/auth/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, password })
    // });
    // return await response.json();
    
    return { success: true, message: 'Login berhasil' };
  },

  // Logout endpoint
  logout: async (token) => {
    await delay();
    // Placeholder untuk actual API call
    return { success: true, message: 'Logout berhasil' };
  },

  // Get current user
  getCurrentUser: async (token) => {
    await delay();
    return { success: true, user: {} };
  },
};

// Task API
export const taskApi = {
  // Get all tasks
  getAllTasks: async (token) => {
    await delay();
    // Placeholder untuk actual API call:
    // const response = await fetch('https://api.company.com/tasks', {
    //   headers: { 'Authorization': `Bearer ${token}` }
    // });
    // return await response.json();
    
    return { success: true, tasks: [] };
  },

  // Get task by ID
  getTaskById: async (taskId, token) => {
    await delay();
    return { success: true, task: {} };
  },

  // Create task
  createTask: async (taskData, token) => {
    await delay();
    // Placeholder untuk actual API call:
    // const response = await fetch('https://api.company.com/tasks', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify(taskData)
    // });
    // return await response.json();
    
    return { success: true, task: taskData };
  },

  // Update task
  updateTask: async (taskId, updates, token) => {
    await delay();
    return { success: true, task: updates };
  },

  // Delete task
  deleteTask: async (taskId, token) => {
    await delay();
    return { success: true, message: 'Task deleted' };
  },

  // Submit task
  submitTask: async (taskId, submissionData, token) => {
    await delay();
    return { success: true, submission: submissionData };
  },

  // Approve task submission
  approveTask: async (taskId, token) => {
    await delay();
    return { success: true, message: 'Task approved' };
  },

  // Reject task submission
  rejectTask: async (taskId, reason, token) => {
    await delay();
    return { success: true, message: 'Task rejected', reason };
  },

  // Get tasks by user
  getTasksByUser: async (userId, token) => {
    await delay();
    return { success: true, tasks: [] };
  },

  // Get tasks pending approval
  getTasksPendingApproval: async (token) => {
    await delay();
    return { success: true, tasks: [] };
  },
};

// User API
export const userApi = {
  // Get all users
  getAllUsers: async (token) => {
    await delay();
    return { success: true, users: [] };
  },

  // Get user by ID
  getUserById: async (userId, token) => {
    await delay();
    return { success: true, user: {} };
  },

  // Update user
  updateUser: async (userId, updates, token) => {
    await delay();
    return { success: true, user: updates };
  },
};

// Report API
export const reportApi = {
  // Get performance report
  getPerformanceReport: async (filters, token) => {
    await delay();
    return { success: true, report: {} };
  },

  // Get task completion report
  getTaskCompletionReport: async (filters, token) => {
    await delay();
    return { success: true, report: {} };
  },
};

export default {
  authApi,
  taskApi,
  userApi,
  reportApi,
};
