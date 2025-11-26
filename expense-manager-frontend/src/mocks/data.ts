import {
  Expense,
  ExpenseCategory,
  User,
  DailyAnalytics,
  WeeklyAnalytics,
  MonthlyAnalytics,
  CategoryBreakdown,
  SpendingTrend,
} from '@/types';

// Mock user data
export const mockUser: User = {
  id: '1',
  email: 'john@example.com',
  name: 'John Doe',
  monthlyBudget: 5000,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-11-27T00:00:00Z',
};

// Mock expenses data
export const mockExpenses: Expense[] = [
  {
    id: '1',
    amount: 45.99,
    description: 'Grocery shopping at Whole Foods',
    category: 'food',
    date: '2024-11-27',
    notes: 'Weekly groceries',
    createdAt: '2024-11-27T10:00:00Z',
    updatedAt: '2024-11-27T10:00:00Z',
  },
  {
    id: '2',
    amount: 35.00,
    description: 'Gas station fill up',
    category: 'transportation',
    date: '2024-11-26',
    createdAt: '2024-11-26T15:30:00Z',
    updatedAt: '2024-11-26T15:30:00Z',
  },
  {
    id: '3',
    amount: 120.00,
    description: 'Monthly electricity bill',
    category: 'utilities',
    date: '2024-11-25',
    notes: 'Higher than usual due to heating',
    createdAt: '2024-11-25T09:00:00Z',
    updatedAt: '2024-11-25T09:00:00Z',
  },
  {
    id: '4',
    amount: 15.99,
    description: 'Netflix subscription',
    category: 'entertainment',
    date: '2024-11-24',
    createdAt: '2024-11-24T00:00:00Z',
    updatedAt: '2024-11-24T00:00:00Z',
  },
  {
    id: '5',
    amount: 250.00,
    description: 'Doctor visit - annual checkup',
    category: 'healthcare',
    date: '2024-11-23',
    notes: 'Insurance covered 80%',
    createdAt: '2024-11-23T11:00:00Z',
    updatedAt: '2024-11-23T11:00:00Z',
  },
  {
    id: '6',
    amount: 89.99,
    description: 'New running shoes',
    category: 'shopping',
    date: '2024-11-22',
    createdAt: '2024-11-22T14:00:00Z',
    updatedAt: '2024-11-22T14:00:00Z',
  },
  {
    id: '7',
    amount: 49.99,
    description: 'Online course - React Advanced',
    category: 'education',
    date: '2024-11-21',
    createdAt: '2024-11-21T20:00:00Z',
    updatedAt: '2024-11-21T20:00:00Z',
  },
  {
    id: '8',
    amount: 450.00,
    description: 'Weekend trip hotel booking',
    category: 'travel',
    date: '2024-11-20',
    notes: 'Two nights at Hilton',
    createdAt: '2024-11-20T16:00:00Z',
    updatedAt: '2024-11-20T16:00:00Z',
  },
  {
    id: '9',
    amount: 25.50,
    description: 'Office supplies',
    category: 'other',
    date: '2024-11-19',
    createdAt: '2024-11-19T12:00:00Z',
    updatedAt: '2024-11-19T12:00:00Z',
  },
  {
    id: '10',
    amount: 65.00,
    description: 'Dinner at Italian restaurant',
    category: 'food',
    date: '2024-11-18',
    notes: 'Anniversary dinner',
    createdAt: '2024-11-18T19:00:00Z',
    updatedAt: '2024-11-18T19:00:00Z',
  },
  {
    id: '11',
    amount: 40.00,
    description: 'Uber rides',
    category: 'transportation',
    date: '2024-11-17',
    createdAt: '2024-11-17T22:00:00Z',
    updatedAt: '2024-11-17T22:00:00Z',
  },
  {
    id: '12',
    amount: 75.00,
    description: 'Internet bill',
    category: 'utilities',
    date: '2024-11-16',
    createdAt: '2024-11-16T10:00:00Z',
    updatedAt: '2024-11-16T10:00:00Z',
  },
];

// Mock daily analytics
export const mockDailyAnalytics: DailyAnalytics = {
  date: '2024-11-27',
  total: 45.99,
  count: 1,
  expenses: mockExpenses.filter((e) => e.date === '2024-11-27'),
};

// Mock weekly analytics
export const mockWeeklyAnalytics: WeeklyAnalytics = {
  startDate: '2024-11-21',
  endDate: '2024-11-27',
  total: 606.96,
  count: 8,
  dailyBreakdown: [
    { day: 'Thu', amount: 49.99 },
    { day: 'Fri', amount: 89.99 },
    { day: 'Sat', amount: 250.00 },
    { day: 'Sun', amount: 15.99 },
    { day: 'Mon', amount: 120.00 },
    { day: 'Tue', amount: 35.00 },
    { day: 'Wed', amount: 45.99 },
  ],
};

// Mock category breakdown
export const mockCategoryBreakdown: CategoryBreakdown[] = [
  { category: 'food', amount: 110.99, percentage: 8.9, count: 2 },
  { category: 'transportation', amount: 75.00, percentage: 6.0, count: 2 },
  { category: 'entertainment', amount: 15.99, percentage: 1.3, count: 1 },
  { category: 'utilities', amount: 195.00, percentage: 15.6, count: 2 },
  { category: 'healthcare', amount: 250.00, percentage: 20.0, count: 1 },
  { category: 'shopping', amount: 89.99, percentage: 7.2, count: 1 },
  { category: 'education', amount: 49.99, percentage: 4.0, count: 1 },
  { category: 'travel', amount: 450.00, percentage: 36.0, count: 1 },
  { category: 'other', amount: 25.50, percentage: 2.0, count: 1 },
];

// Mock monthly analytics
export const mockMonthlyAnalytics: MonthlyAnalytics = {
  month: 'November',
  year: 2024,
  total: 1262.46,
  count: 12,
  weeklyBreakdown: [
    { week: 1, amount: 320.50 },
    { week: 2, amount: 445.00 },
    { week: 3, amount: 290.00 },
    { week: 4, amount: 206.96 },
  ],
  categoryBreakdown: mockCategoryBreakdown,
};

// Mock spending trends (last 6 months)
export const mockSpendingTrends: SpendingTrend[] = [
  { month: 'Jun', amount: 3200 },
  { month: 'Jul', amount: 2800 },
  { month: 'Aug', amount: 3500 },
  { month: 'Sep', amount: 3100 },
  { month: 'Oct', amount: 2900 },
  { month: 'Nov', amount: 1262.46 },
];

// Helper function to generate random expense
export const generateMockExpense = (overrides?: Partial<Expense>): Expense => {
  const categories: ExpenseCategory[] = [
    'food',
    'transportation',
    'entertainment',
    'utilities',
    'healthcare',
    'shopping',
    'education',
    'travel',
    'other',
  ];

  const id = Math.random().toString(36).substring(7);
  const category = categories[Math.floor(Math.random() * categories.length)];
  const amount = Math.floor(Math.random() * 500) + 10;
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * 30));

  return {
    id,
    amount,
    description: `${category.charAt(0).toUpperCase() + category.slice(1)} expense`,
    category,
    date: date.toISOString().split('T')[0],
    createdAt: date.toISOString(),
    updatedAt: date.toISOString(),
    ...overrides,
  };
};

// Simulate API delay
export const delay = (ms: number = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));
