import apiClient from './client';
import {
  Expense,
  ExpenseFormData,
  ExpenseFilters,
  ApiResponse,
  PaginatedResponse,
} from '@/types';

export const expenseService = {
  /**
   * Get all expenses with pagination and filters
   */
  async getExpenses(
    page: number = 1,
    perPage: number = 10,
    filters?: ExpenseFilters
  ): Promise<PaginatedResponse<Expense>> {
    const params: Record<string, unknown> = { page, limit: perPage };
    
    if (filters) {
      if (filters.search) params.search = filters.search;
      if (filters.category && filters.category !== 'all') params.category = filters.category;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;
      if (filters.minAmount !== undefined) params.minAmount = filters.minAmount;
      if (filters.maxAmount !== undefined) params.maxAmount = filters.maxAmount;
    }

    const response = await apiClient.get<{
      success: boolean;
      data: Expense[];
      pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        itemsPerPage: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
      };
    }>('/expenses', { params });

    return {
      data: response.data.data,
      meta: {
        currentPage: response.data.pagination.currentPage,
        totalPages: response.data.pagination.totalPages,
        totalCount: response.data.pagination.totalItems,
        perPage: response.data.pagination.itemsPerPage,
      },
    };
  },

  /**
   * Get a single expense by ID
   */
  async getExpense(id: string): Promise<ApiResponse<Expense>> {
    const response = await apiClient.get<ApiResponse<{ expense: Expense }>>(`/expenses/${id}`);
    return {
      success: response.data.success,
      data: response.data.data.expense,
      message: response.data.message,
    };
  },

  /**
   * Create a new expense
   */
  async createExpense(data: ExpenseFormData): Promise<ApiResponse<Expense>> {
    // Handle file upload if receipt is provided
    if (data.receipt) {
      // First create the expense
      const createResponse = await apiClient.post<ApiResponse<{ expense: Expense }>>('/expenses', {
        amount: data.amount,
        description: data.description,
        category: data.category,
        date: data.date,
        notes: data.notes,
      });
      
      // Then upload the receipt
      if (createResponse.data.success && createResponse.data.data.expense) {
        const formData = new FormData();
        formData.append('receipt', data.receipt);
        
        await apiClient.post(
          `/expenses/${createResponse.data.data.expense.id}/receipt`,
          formData,
          {
            headers: { 'Content-Type': 'multipart/form-data' },
          }
        );
      }
      
      return {
        success: createResponse.data.success,
        data: createResponse.data.data.expense,
        message: createResponse.data.message,
      };
    }

    const response = await apiClient.post<ApiResponse<{ expense: Expense }>>('/expenses', {
      amount: data.amount,
      description: data.description,
      category: data.category,
      date: data.date,
      notes: data.notes,
    });
    
    return {
      success: response.data.success,
      data: response.data.data.expense,
      message: response.data.message,
    };
  },

  /**
   * Update an existing expense
   */
  async updateExpense(
    id: string,
    data: Partial<ExpenseFormData>
  ): Promise<ApiResponse<Expense>> {
    const response = await apiClient.put<ApiResponse<{ expense: Expense }>>(
      `/expenses/${id}`,
      data
    );
    return {
      success: response.data.success,
      data: response.data.data.expense,
      message: response.data.message,
    };
  },

  /**
   * Delete an expense
   */
  async deleteExpense(id: string): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/expenses/${id}`);
    return response.data;
  },

  /**
   * Upload receipt for an expense
   */
  async uploadReceipt(expenseId: string, file: File): Promise<ApiResponse<{ url: string }>> {
    const formData = new FormData();
    formData.append('receipt', file);

    const response = await apiClient.post<ApiResponse<{ expense: Expense }>>(
      `/expenses/${expenseId}/receipt`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );
    
    return {
      success: response.data.success,
      data: { url: response.data.data.expense.receiptUrl || '' },
      message: response.data.message,
    };
  },
};
