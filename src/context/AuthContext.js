import React, { createContext, useReducer, useCallback } from 'react';
import { DUMMY_USERS } from '../utils/dummyData';

// Create Auth Context
export const AuthContext = createContext();

// Initial state
const initialState = {
  user: null,
  isLoading: false,
  isSignout: false,
  errorMessage: null,
};

// Reducer function
const authReducer = (state, action) => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        user: action.payload,
        isLoading: false,
      };
    case 'SIGN_IN':
      return {
        ...state,
        isSignout: false,
        user: action.payload,
        errorMessage: null,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isSignout: true,
        user: null,
      };
    case 'SIGN_UP':
      return {
        ...state,
        isSignout: false,
        user: action.payload,
      };
    case 'SET_ERROR':
      return {
        ...state,
        errorMessage: action.payload,
      };
    default:
      return state;
  }
};

// Auth Context Provider
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Bootstrap async function
  const bootstrapAsync = useCallback(async () => {
    // Simulasi loading
    try {
      // In real app, would restore token here
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (e) {
      console.error('Failed to restore session', e);
    }
  }, []);

  // Sign in
  const authContext = {
    signIn: useCallback(async (email, password) => {
      const user = DUMMY_USERS.find(u => u.email === email && u.password === password);
      
      if (!user) {
        dispatch({
          type: 'SET_ERROR',
          payload: 'Email atau password salah',
        });
        return false;
      }

      dispatch({
        type: 'SIGN_IN',
        payload: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      });
      return true;
    }, []),

    // Sign out
    signOut: useCallback(async () => {
      dispatch({ type: 'SIGN_OUT' });
    }, []),

    // Sign up (untuk future implementation)
    signUp: useCallback(async (credentials) => {
      dispatch({
        type: 'SIGN_UP',
        payload: credentials,
      });
    }, []),

    bootstrapAsync,
  };

  return (
    <AuthContext.Provider value={{ state, ...authContext }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook untuk menggunakan Auth Context
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
