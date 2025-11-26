import { create } from 'zustand';
import {
  Expense,
  ExpenseFormData,
  ExpenseFilters,
  ApiError,
  PaginatedResponse,
} from '@/types';
import { expenseService } from '@/api';

interface ExpenseState {
  expenses: Expense[];
  selectedExpense: Expense | null;
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  error: string | null;
  filters: ExpenseFilters;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    perPage: number;
  };
}

interface ExpenseActions {
  fetchExpenses: (page?: number, perPage?: number) => Promise<void>;
  getExpense: (id: string) => Promise<Expense>;
  createExpense: (data: ExpenseFormData) => Promise<Expense>;
  updateExpense: (id: string, data: Partial<ExpenseFormData>) => Promise<Expense>;
  deleteExpense: (id: string) => Promise<void>;
  setFilters: (filters: ExpenseFilters) => void;
  clearFilters: () => void;
  setSelectedExpense: (expense: Expense | null) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

type ExpenseStore = ExpenseState & ExpenseActions;

const initialFilters: ExpenseFilters = {
  search: '',
  category: 'all',
  startDate: '',
  endDate: '',
};

export const useExpenseStore = create<ExpenseStore>()((set, get) => ({
  // Initial state
  expenses: [],
  selectedExpense: null,
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
  filters: initialFilters,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    perPage: 10,
  },

  // Actions
  fetchExpenses: async (page = 1, perPage = 10) => {
    set({ isLoading: true, error: null });
    try {
      const { filters } = get();
      const response: PaginatedResponse<Expense> = await expenseService.getExpenses(
        page,
        perPage,
        filters.category === 'all' ? { ...filters, category: undefined } : filters
      );
      
      set({
        expenses: response.data,
        pagination: response.meta,
        isLoading: false,
      });
    } catch (error) {
      const apiError = error as ApiError;
      set({
        isLoading: false,
        error: apiError.message || 'Failed to fetch expenses',
      });
    }
  },

  getExpense: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await expenseService.getExpense(id);
      set({
        selectedExpense: response.data,
        isLoading: false,
      });
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      set({
        isLoading: false,
        error: apiError.message || 'Failed to fetch expense',
      });
      throw error;
    }
  },

  createExpense: async (data: ExpenseFormData) => {
    set({ isCreating: true, error: null });
    try {
      const response = await expenseService.createExpense(data);
      const { expenses, pagination } = get();
      
      set({
        expenses: [response.data, ...expenses],
        pagination: {
          ...pagination,
          totalCount: pagination.totalCount + 1,
        },
        isCreating: false,
      });
      
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      set({
        isCreating: false,
        error: apiError.message || 'Failed to create expense',
      });
      throw error;
    }
  },

  updateExpense: async (id: string, data: Partial<ExpenseFormData>) => {
    set({ isUpdating: true, error: null });
    try {
      const response = await expenseService.updateExpense(id, data);
      const { expenses } = get();
      
      set({
        expenses: expenses.map((e) =>
          e.id === id ? response.data : e
        ),
        selectedExpense: response.data,
        isUpdating: false,
      });
      
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      set({
        isUpdating: false,
        error: apiError.message || 'Failed to update expense',
      });
      throw error;
    }
  },

  deleteExpense: async (id: string) => {
    set({ isDeleting: true, error: null });
    try {
      await expenseService.deleteExpense(id);
      const { expenses, pagination } = get();
      
      set({
        expenses: expenses.filter((e) => e.id !== id),
        selectedExpense: null,
        pagination: {
          ...pagination,
          totalCount: Math.max(0, pagination.totalCount - 1),
        },
        isDeleting: false,
      });
    } catch (error) {
      const apiError = error as ApiError;
      set({
        isDeleting: false,
        error: apiError.message || 'Failed to delete expense',
      });
      throw error;
    }
  },

  setFilters: (filters: ExpenseFilters) => {
    set({ filters: { ...get().filters, ...filters } });
  },

  clearFilters: () => {
    set({ filters: initialFilters });
  },

  setSelectedExpense: (expense: Expense | null) => {
    set({ selectedExpense: expense });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  clearError: () => {
    set({ error: null });
  },
}));
