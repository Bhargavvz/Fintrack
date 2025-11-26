import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Card, Button, Input, Loading } from '@/components/ui';
import { useAuthStore, useExpenseStore } from '@/store';
import { formatCurrency, formatPercent } from '@/utils';
import { CATEGORIES } from '@/constants';

interface BudgetFormData {
  monthlyBudget: number;
}

interface CategoryBudget {
  category: string;
  budget: number;
  spent: number;
}

// SVG Icons
const WalletIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
  </svg>
);

const TrendUpIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const LightbulbIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
  </svg>
);

const PencilIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
  </svg>
);

const AlertIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
  </svg>
);

// Category Icons Map
const getCategoryIconSVG = (category: string) => {
  const icons: Record<string, JSX.Element> = {
    food: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5" />
      </svg>
    ),
    transport: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25" />
      </svg>
    ),
    shopping: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
      </svg>
    ),
    entertainment: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625" />
      </svg>
    ),
    utilities: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    healthcare: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    education: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84" />
      </svg>
    ),
    other: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
  };
  return icons[category.toLowerCase()] || icons.other;
};

export const BudgetPage: React.FC = () => {
  const { user, updateBudget } = useAuthStore();
  const { expenses, fetchExpenses } = useExpenseStore();
  const [loading, setLoading] = useState(true);
  const [categoryBudgets, setCategoryBudgets] = useState<CategoryBudget[]>([]);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [categoryBudgetValue, setCategoryBudgetValue] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<BudgetFormData>({
    defaultValues: {
      monthlyBudget: user?.monthlyBudget || 0,
    },
  });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // Fetch all expenses for current month
        await fetchExpenses(1, 1000);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [fetchExpenses]);

  useEffect(() => {
    if (user?.monthlyBudget) {
      setValue('monthlyBudget', user.monthlyBudget);
    }
  }, [user, setValue]);

  useEffect(() => {
    // Calculate spending by category
    const categorySpending: Record<string, number> = {};
    expenses.forEach((expense) => {
      categorySpending[expense.category] =
        (categorySpending[expense.category] || 0) + expense.amount;
    });

    // Get saved category budgets from localStorage or create defaults
    const savedBudgets = localStorage.getItem('categoryBudgets');
    const parsedBudgets: Record<string, number> = savedBudgets
      ? JSON.parse(savedBudgets)
      : {};

    const budgets: CategoryBudget[] = CATEGORIES.map((cat) => ({
      category: cat.value,
      budget: parsedBudgets[cat.value] || 0,
      spent: categorySpending[cat.value] || 0,
    }));

    setCategoryBudgets(budgets);
  }, [expenses]);

  const onSubmit = async (data: BudgetFormData) => {
    try {
      await updateBudget(Number(data.monthlyBudget));
      toast.success('Monthly budget updated successfully!');
    } catch {
      toast.error('Failed to update budget');
    }
  };

  const handleCategoryBudgetSave = (category: string) => {
    const budgetValue = parseFloat(categoryBudgetValue);
    if (isNaN(budgetValue) || budgetValue < 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }

    // Update local state
    setCategoryBudgets((prev) =>
      prev.map((cb) =>
        cb.category === category ? { ...cb, budget: budgetValue } : cb
      )
    );

    // Save to localStorage
    const savedBudgets = localStorage.getItem('categoryBudgets');
    const parsedBudgets: Record<string, number> = savedBudgets
      ? JSON.parse(savedBudgets)
      : {};
    parsedBudgets[category] = budgetValue;
    localStorage.setItem('categoryBudgets', JSON.stringify(parsedBudgets));

    setEditingCategory(null);
    setCategoryBudgetValue('');
    toast.success('Category budget updated!');
  };

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const monthlyBudget = user?.monthlyBudget || 0;
  const remaining = monthlyBudget - totalSpent;
  const percentUsed = monthlyBudget > 0 ? (totalSpent / monthlyBudget) * 100 : 0;

  const getCategoryLabel = (value: string) =>
    CATEGORIES.find((c) => c.value === value)?.label || value;

  const getProgressColor = (percent: number) => {
    if (percent >= 100) return 'from-red-500 to-red-600';
    if (percent >= 80) return 'from-amber-500 to-orange-500';
    return 'from-emerald-500 to-teal-500';
  };

  const getProgressBgColor = (percent: number) => {
    if (percent >= 100) return 'bg-gradient-to-r from-red-500 to-red-600';
    if (percent >= 80) return 'bg-gradient-to-r from-amber-500 to-orange-500';
    return 'bg-gradient-to-r from-emerald-500 to-teal-500';
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
          Budget Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Set and track your monthly spending limits
        </p>
      </div>

      {/* Budget Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5" />
          <div className="relative flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 text-emerald-600 dark:text-emerald-400">
              <WalletIcon />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Monthly Budget
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(monthlyBudget)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5" />
          <div className="relative flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30 text-red-600 dark:text-red-400">
              <TrendUpIcon />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Spent
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totalSpent)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="relative overflow-hidden">
          <div className={`absolute inset-0 ${remaining >= 0 ? 'bg-gradient-to-br from-green-500/5 to-emerald-500/5' : 'bg-gradient-to-br from-red-500/5 to-orange-500/5'}`} />
          <div className="relative flex items-center gap-4">
            <div className={`p-3 rounded-xl ${
              remaining >= 0
                ? 'bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 text-green-600 dark:text-green-400'
                : 'bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30 text-red-600 dark:text-red-400'
            }`}>
              <CheckIcon />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Remaining
              </p>
              <p className={`text-2xl font-bold ${
                remaining >= 0
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {formatCurrency(Math.abs(remaining))}
                {remaining < 0 && <span className="text-base font-medium ml-1">over</span>}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-5">
          Monthly Progress
        </h2>
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totalSpent)}
              </span>
              <span className="text-gray-500 dark:text-gray-400 ml-2">
                of {formatCurrency(monthlyBudget)}
              </span>
            </div>
            <span className={`text-lg font-semibold ${
              percentUsed >= 100
                ? 'text-red-600'
                : percentUsed >= 80
                ? 'text-amber-600'
                : 'text-emerald-600'
            }`}>
              {formatPercent(percentUsed / 100)}
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out bg-gradient-to-r ${getProgressColor(percentUsed)}`}
              style={{ width: `${Math.min(percentUsed, 100)}%` }}
            />
          </div>
          {percentUsed >= 80 && percentUsed < 100 && (
            <div className="flex items-center gap-2 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800">
              <AlertIcon />
              <p className="text-sm text-amber-700 dark:text-amber-300">
                You've used {formatPercent(percentUsed / 100)} of your budget. Consider reducing spending.
              </p>
            </div>
          )}
          {percentUsed >= 100 && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
              <AlertIcon />
              <p className="text-sm text-red-700 dark:text-red-300">
                You've exceeded your monthly budget by {formatCurrency(totalSpent - monthlyBudget)}!
              </p>
            </div>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Set Monthly Budget */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-5">
            Set Monthly Budget
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              type="number"
              label="Monthly Budget Amount"
              placeholder="Enter amount"
              step="0.01"
              min="0"
              error={errors.monthlyBudget?.message}
              {...register('monthlyBudget', {
                required: 'Budget amount is required',
                min: { value: 0, message: 'Budget must be positive' },
              })}
            />
            <Button type="submit" isLoading={isSubmitting} className="w-full">
              Update Budget
            </Button>
          </form>
        </Card>

        {/* Budget Tips */}
        <Card className="bg-gradient-to-br from-emerald-50/50 to-teal-50/50 dark:from-emerald-900/10 dark:to-teal-900/10 border-emerald-100 dark:border-emerald-900/30">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl text-emerald-600 dark:text-emerald-400">
              <LightbulbIcon />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Budgeting Tips
            </h2>
          </div>
          <ul className="space-y-4">
            {[
              'Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings',
              'Set category budgets to control spending in specific areas',
              'Review your expenses weekly to stay on track',
              'Build an emergency fund of 3-6 months of expenses',
              'Use the analytics page to identify spending patterns',
            ].map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-semibold">
                  {index + 1}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Category Budgets */}
      <Card>
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Category Budgets
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Set individual budgets for each spending category to better manage your expenses.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categoryBudgets.map((cb) => {
            const categoryPercent = cb.budget > 0 ? (cb.spent / cb.budget) * 100 : 0;
            return (
              <div
                key={cb.category}
                className="p-4 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-800/30 rounded-xl border border-gray-100 dark:border-gray-700/50 hover:border-emerald-200 dark:hover:border-emerald-800/50 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      {getCategoryIconSVG(cb.category)}
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {getCategoryLabel(cb.category)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {editingCategory === cb.category ? (
                      <>
                        <input
                          type="number"
                          value={categoryBudgetValue}
                          onChange={(e) => setCategoryBudgetValue(e.target.value)}
                          className="w-24 px-3 py-1.5 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                          placeholder="Budget"
                          min="0"
                          step="0.01"
                          autoFocus
                        />
                        <Button
                          size="sm"
                          onClick={() => handleCategoryBudgetSave(cb.category)}
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingCategory(null);
                            setCategoryBudgetValue('');
                          }}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {formatCurrency(cb.spent)} / {formatCurrency(cb.budget)}
                        </span>
                        <button
                          onClick={() => {
                            setEditingCategory(cb.category);
                            setCategoryBudgetValue(cb.budget.toString());
                          }}
                          className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition-all"
                        >
                          <PencilIcon />
                        </button>
                      </>
                    )}
                  </div>
                </div>
                {cb.budget > 0 && (
                  <>
                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${getProgressBgColor(categoryPercent)}`}
                        style={{ width: `${Math.min(categoryPercent, 100)}%` }}
                      />
                    </div>
                    {categoryPercent >= 100 && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1">
                        <AlertIcon />
                        Budget exceeded by {formatCurrency(cb.spent - cb.budget)}
                      </p>
                    )}
                  </>
                )}
                {cb.budget === 0 && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                    No budget set for this category
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default BudgetPage;
