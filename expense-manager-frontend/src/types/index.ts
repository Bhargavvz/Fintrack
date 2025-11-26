// User types
export interface User {
  id: string;
  email: string;
  name: string;
  monthlyBudget: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

// Expense types
export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: ExpenseCategory;
  date: string;
  notes?: string;
  receiptUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type ExpenseCategory =
  | 'food'
  | 'transportation'
  | 'entertainment'
  | 'utilities'
  | 'healthcare'
  | 'shopping'
  | 'education'
  | 'travel'
  | 'other';

export interface ExpenseFormData {
  amount: number;
  description: string;
  category: ExpenseCategory;
  date: string;
  notes?: string;
  receipt?: File;
}

export interface ExpenseFilters {
  search?: string;
  category?: ExpenseCategory | 'all';
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
}

// Analytics types
export interface DailyAnalytics {
  date: string;
  total: number;
  count: number;
  expenses: Expense[];
}

export interface WeeklyAnalytics {
  startDate: string;
  endDate: string;
  total: number;
  count: number;
  dailyBreakdown: { day: string; amount: number }[];
}

export interface MonthlyAnalytics {
  month: string;
  year: number;
  total: number;
  count: number;
  weeklyBreakdown: { week: number; amount: number }[];
  categoryBreakdown: CategoryBreakdown[];
}

export interface CategoryBreakdown {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
  count: number;
}

export interface SpendingTrend {
  month: string;
  amount: number;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    perPage: number;
  };
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  status: number;
}

// App settings types
export interface AppSettings {
  theme: 'light' | 'dark';
  currency: string;
  dateFormat: string;
  sidebarCollapsed: boolean;
}

// Budget types
export interface BudgetStatus {
  monthlyBudget: number;
  spent: number;
  remaining: number;
  percentageUsed: number;
  isOverBudget: boolean;
  daysRemaining: number;
}

// Chart data types
export interface PieChartData {
  name: string;
  value: number;
  color: string;
}

export interface LineChartData {
  name: string;
  amount: number;
}
