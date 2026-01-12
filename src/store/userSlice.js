import { createSlice } from '@reduxjs/toolkit';

const loadUserFromStorage = () => {
  try {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  } catch (error) {
    console.error('Error loading user from localStorage:', error);
    return null;
  }
};

const saveUserToStorage = (user) => {
  try {
    localStorage.setItem('user', JSON.stringify(user));
  } catch (error) {
    console.error('Error saving user to localStorage:', error);
  }
};

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: loadUserFromStorage(),
    isAuthenticated: !!loadUserFromStorage(),
    loading: false,
    error: null,
  },
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    
    loginSuccess: (state, action) => {
      state.loading = false;
      state.currentUser = action.payload;
      state.isAuthenticated = true;
      saveUserToStorage(action.payload);
    },
    
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },
    
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('user');
    },
    
    updateProfile: (state, action) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
        saveUserToStorage(state.currentUser);
      }
    },
    
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  logout, 
  updateProfile, 
  clearError 
} = userSlice.actions;

export const login = (credentials) => async (dispatch) => {
  dispatch(loginStart());
  
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUsers = [
      { email: 'user@example.com', password: 'password123', name: 'John Doe' },
      { email: 'admin@example.com', password: 'admin123', name: 'Admin User' },
    ];
    
    const user = mockUsers.find(
      u => u.email === credentials.email && u.password === credentials.password
    );
    
    if (user) {
      const { password, ...userWithoutPassword } = user;
      dispatch(loginSuccess(userWithoutPassword));
      return { success: true };
    } else {
      dispatch(loginFailure('Invalid email or password'));
      return { success: false, error: 'Invalid email or password' };
    }
  } catch (error) {
    dispatch(loginFailure('Login failed. Please try again.'));
    return { success: false, error: 'Login failed. Please try again.' };
  }
};

export const register = (userData) => async (dispatch) => {
  dispatch(loginStart());
  
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      createdAt: new Date().toISOString(),
    };
    
    dispatch(loginSuccess(newUser));
    return { success: true };
  } catch (error) {
    dispatch(loginFailure('Registration failed. Please try again.'));
    return { success: false, error: 'Registration failed. Please try again.' };
  }
};

export const selectCurrentUser = (state) => state.user.currentUser;
export const selectIsAuthenticated = (state) => state.user.isAuthenticated;
export const selectUserLoading = (state) => state.user.loading;
export const selectUserError = (state) => state.user.error;

export default userSlice.reducer;
