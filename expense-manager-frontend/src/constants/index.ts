// Category configuration with colors and icons
export const EXPENSE_CATEGORIES = {
  food: {
    label: 'Food & Dining',
    color: '#ef4444',
    bgColor: 'bg-red-500',
    lightBg: 'bg-red-100',
    textColor: 'text-red-600',
    icon: 'food',
  },
  transportation: {
    label: 'Transportation',
    color: '#3b82f6',
    bgColor: 'bg-blue-500',
    lightBg: 'bg-blue-100',
    textColor: 'text-blue-600',
    icon: 'transport',
  },
  entertainment: {
    label: 'Entertainment',
    color: '#8b5cf6',
    bgColor: 'bg-purple-500',
    lightBg: 'bg-purple-100',
    textColor: 'text-purple-600',
    icon: 'entertainment',
  },
  utilities: {
    label: 'Utilities',
    color: '#f59e0b',
    bgColor: 'bg-amber-500',
    lightBg: 'bg-amber-100',
    textColor: 'text-amber-600',
    icon: 'utilities',
  },
  healthcare: {
    label: 'Healthcare',
    color: '#10b981',
    bgColor: 'bg-emerald-500',
    lightBg: 'bg-emerald-100',
    textColor: 'text-emerald-600',
    icon: 'healthcare',
  },
  shopping: {
    label: 'Shopping',
    color: '#ec4899',
    bgColor: 'bg-pink-500',
    lightBg: 'bg-pink-100',
    textColor: 'text-pink-600',
    icon: 'shopping',
  },
  education: {
    label: 'Education',
    color: '#06b6d4',
    bgColor: 'bg-cyan-500',
    lightBg: 'bg-cyan-100',
    textColor: 'text-cyan-600',
    icon: 'education',
  },
  travel: {
    label: 'Travel',
    color: '#84cc16',
    bgColor: 'bg-lime-500',
    lightBg: 'bg-lime-100',
    textColor: 'text-lime-600',
    icon: 'travel',
  },
  other: {
    label: 'Other',
    color: '#6b7280',
    bgColor: 'bg-gray-500',
    lightBg: 'bg-gray-100',
    textColor: 'text-gray-600',
    icon: 'other',
  },
} as const;

// Categories as array for dropdowns and iteration
export const CATEGORIES = Object.entries(EXPENSE_CATEGORIES).map(([value, config]) => ({
  value,
  label: config.label,
  icon: config.icon,
  color: config.color,
}));

// API configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

// Pagination defaults
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

// Currency configuration - Default to INR
export const DEFAULT_CURRENCY = 'INR';
export const CURRENCY_SYMBOLS: Record<string, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
};

// Date format configuration
export const DATE_FORMAT = 'yyyy-MM-dd';
export const DISPLAY_DATE_FORMAT = 'MMM dd, yyyy';
export const MONTH_YEAR_FORMAT = 'MMMM yyyy';

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'fintrack_token',
  USER: 'fintrack_user',
  THEME: 'fintrack_theme',
  SETTINGS: 'fintrack_settings',
} as const;

// Form validation messages
export const VALIDATION_MESSAGES = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  minLength: (min: number) => `Must be at least ${min} characters`,
  maxLength: (max: number) => `Must be no more than ${max} characters`,
  passwordMatch: 'Passwords do not match',
  positiveNumber: 'Must be a positive number',
  invalidDate: 'Please enter a valid date',
} as const;
