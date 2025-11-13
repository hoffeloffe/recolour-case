import { defineStore } from 'pinia';
import { authAPI } from '../api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    isAuthenticated: !!localStorage.getItem('user')
  }),

  getters: {
    isManager: (state) => state.user?.role === 'manager',
    isOperator: (state) => state.user?.role === 'operator',
    username: (state) => state.user?.username || '',
    fullName: (state) => state.user?.fullName || ''
  },

  actions: {
    async login(credentials) {
      try {
        const response = await authAPI.login(credentials);
        if (response.data.success) {
          this.user = response.data.user;
          this.isAuthenticated = true;
          localStorage.setItem('user', JSON.stringify(response.data.user));
          return { success: true };
        }
        return { success: false, message: response.data.message };
      } catch (error) {
        return { 
          success: false, 
          message: error.response?.data?.message || 'Login failed' 
        };
      }
    },

    logout() {
      this.user = null;
      this.isAuthenticated = false;
      localStorage.removeItem('user');
    }
  }
});
