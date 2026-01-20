import React, { createContext, useReducer, useCallback } from 'react';
import { DUMMY_TASKS } from '../utils/dummyData';

// Create Task Context
export const TaskContext = createContext();

// Initial state
const initialState = {
  tasks: DUMMY_TASKS,
  loading: false,
  error: null,
};

// Reducer function
const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TASKS':
      return {
        ...state,
        tasks: action.payload,
      };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, ...action.payload.updates } : task
        ),
      };
    case 'CREATE_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

// Task Context Provider
export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const contextValue = {
    tasks: state.tasks,
    loading: state.loading,
    error: state.error,

    // Get all tasks
    getTasks: useCallback(() => {
      return state.tasks;
    }, [state.tasks]),

    // Get task by ID
    getTaskById: useCallback((id) => {
      return state.tasks.find(task => task.id === id);
    }, [state.tasks]),

    // Get tasks by user (untuk Staff)
    getTasksByUser: useCallback((userId) => {
      return state.tasks.filter(task => task.assigneeId === userId);
    }, [state.tasks]),

    // Get tasks for approval (untuk Manager)
    getTasksForApproval: useCallback(() => {
      return state.tasks.filter(task => task.submission && task.submission.status === 'Pending');
    }, [state.tasks]),

    // Update task status
    updateTaskStatus: useCallback((taskId, newStatus) => {
      dispatch({
        type: 'UPDATE_TASK',
        payload: {
          id: taskId,
          updates: { status: newStatus },
        },
      });
    }, []),

    // Submit task
    submitTask: useCallback((taskId, submissionData) => {
      dispatch({
        type: 'UPDATE_TASK',
        payload: {
          id: taskId,
          updates: {
            status: 'Done',
            submission: {
              ...submissionData,
              id: Date.now(),
              status: 'Pending',
            },
          },
        },
      });
    }, []),

    // Approve task
    approveTask: useCallback((taskId, approver) => {
      const task = state.tasks.find(t => t.id === taskId);
      if (task && task.submission) {
        dispatch({
          type: 'UPDATE_TASK',
          payload: {
            id: taskId,
            updates: {
              submission: {
                ...task.submission,
                status: 'Approved',
                approvedBy: approver,
                approvedDate: new Date().toISOString().split('T')[0],
              },
            },
          },
        });
      }
    }, [state.tasks]),

    // Reject task
    rejectTask: useCallback((taskId, rejectionReason) => {
      const task = state.tasks.find(t => t.id === taskId);
      if (task && task.submission) {
        dispatch({
          type: 'UPDATE_TASK',
          payload: {
            id: taskId,
            updates: {
              status: 'In Progress',
              submission: {
                ...task.submission,
                status: 'Rejected',
                rejectionReason,
              },
            },
          },
        });
      }
    }, [state.tasks]),

    // Create task
    createTask: useCallback((taskData) => {
      const newTask = {
        id: Math.max(...state.tasks.map(t => t.id), 0) + 1,
        ...taskData,
        status: 'Pending',
        createdDate: new Date().toISOString().split('T')[0],
        submission: null,
      };
      dispatch({
        type: 'CREATE_TASK',
        payload: newTask,
      });
      return newTask;
    }, [state.tasks]),

    // Delete task
    deleteTask: useCallback((taskId) => {
      dispatch({
        type: 'DELETE_TASK',
        payload: taskId,
      });
    }, []),

    // Add comment to task
    addComment: useCallback((taskId, comment) => {
      const task = state.tasks.find(t => t.id === taskId);
      if (task) {
        const newComment = {
          id: (task.comments?.length || 0) + 1,
          author: comment.author,
          text: comment.text,
          date: new Date().toISOString().split('T')[0],
        };
        dispatch({
          type: 'UPDATE_TASK',
          payload: {
            id: taskId,
            updates: {
              comments: [...(task.comments || []), newComment],
            },
          },
        });
      }
    }, [state.tasks]),
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};

// Hook untuk menggunakan Task Context
export const useTask = () => {
  const context = React.useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};
