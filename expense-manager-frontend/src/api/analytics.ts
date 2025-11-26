import apiClient from './client';
import {
  DailyAnalytics,
  WeeklyAnalytics,
  MonthlyAnalytics,
  CategoryBreakdown,
  SpendingTrend,
  ApiResponse,
  BudgetStatus,
  ExpenseCategory,
  Expense,
} from '@/types';

export const analyticsService = {
  /**
   * Get today's spending analytics
   */
  async getTodayAnalytics(): Promise<ApiResponse<DailyAnalytics>> {
    const response = await apiClient.get<ApiResponse<{
      date: string;
      totalAmount: number;
      transactionCount: number;
      expenses: Expense[];
    }>>('/analytics/today');
    
    return {
      success: response.data.success,
      data: {
        date: response.data.data.date,
        total: response.data.data.totalAmount,
        count: response.data.data.transactionCount,
        expenses: response.data.data.expenses,
      },
    };
  },

  /**
   * Get this week's spending analytics
   */
  async getWeeklyAnalytics(): Promise<ApiResponse<WeeklyAnalytics>> {
    const response = await apiClient.get<ApiResponse<{
      startDate: string;
      endDate: string;
      totalAmount: number;
      transactionCount: number;
      averagePerDay: number;
      dailyBreakdown: Array<{ day: string; date: string; amount: number; count: number }>;
    }>>('/analytics/weekly');
    
    return {
      success: response.data.success,
      data: {
        startDate: response.data.data.startDate,
        endDate: response.data.data.endDate,
        total: response.data.data.totalAmount,
        count: response.data.data.transactionCount,
        dailyBreakdown: response.data.data.dailyBreakdown.map(d => ({
          day: d.day,
          amount: d.amount,
        })),
      },
    };
  },

  /**
   * Get this month's spending analytics
   */
  async getMonthlyAnalytics(): Promise<ApiResponse<MonthlyAnalytics>> {
    const response = await apiClient.get<ApiResponse<{
      month: string;
      startDate: string;
      endDate: string;
      totalAmount: number;
      transactionCount: number;
      budget: number;
      remaining: number;
      percentageUsed: number;
      weeklyBreakdown: Array<{ week: string; amount: number; startDate: string; endDate: string; count: number }>;
    }>>('/analytics/monthly');
    
    // Extract year from the month string (e.g., "January 2025")
    const yearMatch = response.data.data.month.match(/\d{4}/);
    const year = yearMatch ? parseInt(yearMatch[0]) : new Date().getFullYear();
    
    return {
      success: response.data.success,
      data: {
        month: response.data.data.month,
        year: year,
        total: response.data.data.totalAmount,
        count: response.data.data.transactionCount,
        weeklyBreakdown: response.data.data.weeklyBreakdown.map((w, index) => ({
          week: index + 1,
          amount: w.amount,
        })),
        categoryBreakdown: [], // Will be fetched separately via getCategoryBreakdown
      },
    };
  },

  /**
   * Get category-wise spending breakdown
   */
  async getCategoryBreakdown(): Promise<ApiResponse<CategoryBreakdown[]>> {
    const response = await apiClient.get<ApiResponse<{
      period: string;
      totalAmount: number;
      categories: Array<{
        category: string;
        name: string;
        amount: number;
        count: number;
        percentage: number;
      }>;
    }>>('/analytics/category');
    
    return {
      success: response.data.success,
      data: response.data.data.categories.map(c => ({
        category: c.category as ExpenseCategory,
        amount: c.amount,
        count: c.count,
        percentage: c.percentage,
      })),
    };
  },

  /**
   * Get spending trends (last 6 months)
   */
  async getSpendingTrends(): Promise<ApiResponse<SpendingTrend[]>> {
    const response = await apiClient.get<ApiResponse<{
      monthlyData: Array<{
        month: string;
        shortMonth: string;
        amount: number;
        count: number;
      }>;
    }>>('/analytics/trends');
    
    return {
      success: response.data.success,
      data: response.data.data.monthlyData.map(m => ({
        month: m.month,
        amount: m.amount,
      })),
    };
  },

  /**
   * Get current budget status
   */
  async getBudgetStatus(): Promise<ApiResponse<BudgetStatus>> {
    const response = await apiClient.get<ApiResponse<{
      budget: number;
      totalSpent: number;
      remaining: number;
      percentageUsed: number;
      status: string;
      daysRemaining: number;
    }>>('/analytics/budget-status');
    
    return {
      success: response.data.success,
      data: {
        monthlyBudget: response.data.data.budget,
        spent: response.data.data.totalSpent,
        remaining: Math.max(0, response.data.data.remaining),
        percentageUsed: Math.min(100, response.data.data.percentageUsed),
        isOverBudget: response.data.data.status === 'over_budget',
        daysRemaining: response.data.data.daysRemaining,
      },
    };
  },
};
