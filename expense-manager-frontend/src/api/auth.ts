import apiClient from './client';
import {
  User,
  LoginCredentials,
  SignupCredentials,
  ApiResponse,
} from '@/types';

export const authService = {
  /**
   * Login user with email and password
   */
  async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await apiClient.post<ApiResponse<{ user: User; token: string }>>(
      '/auth/login',
      credentials
    );
    return response.data;
  },

  /**
   * Register a new user
   */
  async signup(credentials: SignupCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await apiClient.post<ApiResponse<{ user: User; token: string }>>(
      '/auth/signup',
      {
        email: credentials.email,
        name: credentials.name,
        password: credentials.password,
        password_confirmation: credentials.passwordConfirmation,
      }
    );
    return response.data;
  },

  /**
   * Get current user profile
   */
  async getProfile(): Promise<ApiResponse<{ user: User }>> {
    const response = await apiClient.get<ApiResponse<{ user: User }>>('/auth/profile');
    return response.data;
  },

  /**
   * Logout user (invalidate token on server)
   */
  async logout(): Promise<void> {
    await apiClient.delete('/auth/logout');
  },

  /**
   * Update user's monthly budget
   */
  async updateBudget(budget: number): Promise<ApiResponse<{ user: User }>> {
    const response = await apiClient.put<ApiResponse<{ user: User }>>('/user/update-budget', { 
      monthlyBudget: budget 
    });
    return response.data;
  },

  /**
   * Update user's password
   */
  async updatePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<null>> {
    const response = await apiClient.put<ApiResponse<null>>('/user/update-password', {
      currentPassword,
      newPassword,
    });
    return response.data;
  },
};
