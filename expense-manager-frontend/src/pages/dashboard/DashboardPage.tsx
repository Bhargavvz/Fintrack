import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, StatCard, Button, Skeleton } from '@/components/ui';
import { CategoryPieChart, SpendingLineChart, WeeklyBarChart } from '@/components/charts';
import { analyticsService } from '@/api';
import { useAuthStore } from '@/store';
import { formatCurrency } from '@/utils';
import {
  DailyAnalytics,
  WeeklyAnalytics,
  MonthlyAnalytics,
  CategoryBreakdown,
  SpendingTrend,
  BudgetStatus,
} from '@/types';

// SVG Icons
const WalletIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
  </svg>
);

const ChartIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

const ReceiptIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0c1.1.128 1.907 1.077 1.907 2.185zM9.75 9h.008v.008H9.75V9zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 4.5h.008v.008h-.008V13.5zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

const getCategoryIcon = (category: string) => {
  const icons: Record<string, JSX.Element> = {
    food: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.125-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265zm-3 0a.375.375 0 11-.53 0L9 2.845l.265.265zm6 0a.375.375 0 11-.53 0L15 2.845l.265.265z" />
      </svg>
    ),
    transport: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    shopping: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
    entertainment: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0118 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 7.746 6 7.125v-1.5M4.875 8.25C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0118 7.125v-1.5m1.125 2.625c-.621 0-1.125.504-1.125 1.125v1.5m2.625-2.625c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M18 5.625v5.25M7.125 12h9.75m-9.75 0A1.125 1.125 0 016 10.875M7.125 12C6.504 12 6 12.504 6 13.125m0-2.25C6 11.496 5.496 12 4.875 12M18 10.875c0 .621-.504 1.125-1.125 1.125M18 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m-12 5.25v-5.25m0 5.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125m-12 0v-1.5c0-.621-.504-1.125-1.125-1.125M18 18.375v-5.25m0 5.25v-1.5c0-.621.504-1.125 1.125-1.125M18 13.125v1.5c0 .621.504 1.125 1.125 1.125M18 13.125c0-.621.504-1.125 1.125-1.125M6 13.125v1.5c0 .621-.504 1.125-1.125 1.125M6 13.125C6 12.504 5.496 12 4.875 12m-1.5 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M19.125 12h1.5m0 0c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h1.5m14.25 0h1.5" />
      </svg>
    ),
  };
  return icons[category.toLowerCase()] || (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
    </svg>
  );
};

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const [dailyData, setDailyData] = useState<DailyAnalytics | null>(null);
  const [weeklyData, setWeeklyData] = useState<WeeklyAnalytics | null>(null);
  const [monthlyData, setMonthlyData] = useState<MonthlyAnalytics | null>(null);
  const [categoryData, setCategoryData] = useState<CategoryBreakdown[]>([]);
  const [trendsData, setTrendsData] = useState<SpendingTrend[]>([]);
  const [budgetStatus, setBudgetStatus] = useState<BudgetStatus | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        const [daily, weekly, monthly, category, trends, budget] = await Promise.all([
          analyticsService.getTodayAnalytics(),
          analyticsService.getWeeklyAnalytics(),
          analyticsService.getMonthlyAnalytics(),
          analyticsService.getCategoryBreakdown(),
          analyticsService.getSpendingTrends(),
          analyticsService.getBudgetStatus(),
        ]);

        setDailyData(daily.data);
        setWeeklyData(weekly.data);
        setMonthlyData(monthly.data);
        setCategoryData(category.data);
        setTrendsData(trends.data);
        setBudgetStatus(budget.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 rounded-3xl p-8 text-white">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl" />
        
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-emerald-100 text-sm font-medium mb-1">{greeting()}</p>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">
              {user?.name?.split(' ')[0] || 'there'}!
            </h1>
            <p className="text-emerald-100 max-w-md">
              Here's your financial overview. Stay on track with your spending goals.
            </p>
          </div>
          <Button 
            onClick={() => navigate('/expenses/new')}
            className="bg-white text-emerald-600 hover:bg-emerald-50 shadow-lg shadow-emerald-900/20 border-0 self-start lg:self-auto"
          >
            <PlusIcon />
            <span className="ml-2">Add Expense</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Today's Spending"
          value={formatCurrency(dailyData?.total || 0)}
          change={{ value: 12, type: 'increase' }}
          icon={<WalletIcon />}
          variant="gradient"
        />
        <StatCard
          title="This Week"
          value={formatCurrency(weeklyData?.total || 0)}
          change={{ value: 8, type: 'decrease' }}
          icon={<CalendarIcon />}
        />
        <StatCard
          title="This Month"
          value={formatCurrency(monthlyData?.total || 0)}
          change={{ value: 5, type: 'increase' }}
          icon={<ChartIcon />}
        />
        <StatCard
          title="Transactions"
          value={monthlyData?.count || 0}
          icon={<ReceiptIcon />}
        />
      </div>

      {/* Budget Progress */}
      {budgetStatus && (
        <Card className="overflow-hidden">
          <CardHeader
            title="Monthly Budget"
            subtitle={`${budgetStatus.daysRemaining} days remaining in this month`}
            action={
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/budget')}
                className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
              >
                Manage Budget
                <ArrowRightIcon />
              </Button>
            }
          />
          <div className="space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Spent so far</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(budgetStatus.spent)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Total Budget</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(budgetStatus.monthlyBudget)}
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${
                    budgetStatus.isOverBudget
                      ? 'bg-gradient-to-r from-red-500 to-red-600'
                      : budgetStatus.percentageUsed > 80
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-500'
                  }`}
                  style={{ width: `${Math.min(budgetStatus.percentageUsed, 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-300">
                  <span className={`w-2 h-2 rounded-full ${
                    budgetStatus.isOverBudget
                      ? 'bg-red-500'
                      : budgetStatus.percentageUsed > 80
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`} />
                  {budgetStatus.percentageUsed.toFixed(1)}% used
                </span>
                <span className={`text-sm font-semibold ${
                  budgetStatus.isOverBudget ? 'text-red-600' : 'text-emerald-600'
                }`}>
                  {budgetStatus.isOverBudget
                    ? `Over budget by ${formatCurrency(budgetStatus.spent - budgetStatus.monthlyBudget)}`
                    : `${formatCurrency(budgetStatus.remaining)} remaining`}
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <Card>
          <CardHeader
            title="Spending by Category"
            subtitle="Distribution of your expenses"
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
              </svg>
            }
          />
          <CategoryPieChart data={categoryData} height={280} />
        </Card>

        {/* Weekly Breakdown */}
        <Card>
          <CardHeader
            title="Weekly Overview"
            subtitle={weeklyData ? `${weeklyData.startDate} - ${weeklyData.endDate}` : 'This week'}
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            }
          />
          <WeeklyBarChart data={weeklyData?.dailyBreakdown || []} height={280} />
        </Card>
      </div>

      {/* Spending Trends */}
      <Card>
        <CardHeader
          title="Spending Trends"
          subtitle="Track your spending patterns over time"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
          }
          action={
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/analytics')}
              className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
            >
              View Analytics
              <ArrowRightIcon />
            </Button>
          }
        />
        <SpendingLineChart data={trendsData} height={300} />
      </Card>

      {/* Recent Expenses Quick View */}
      <Card>
        <CardHeader
          title="Recent Transactions"
          subtitle="Your latest expenses"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          action={
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/expenses')}
              className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
            >
              View All
              <ArrowRightIcon />
            </Button>
          }
        />
        <div className="space-y-3">
          {dailyData?.expenses.slice(0, 5).map((expense, index) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-800/30 rounded-xl border border-gray-100 dark:border-gray-700/50 hover:border-emerald-200 dark:hover:border-emerald-800/50 transition-all cursor-pointer group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                  {getCategoryIcon(expense.category)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {expense.description}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                    {expense.category}
                  </p>
                </div>
              </div>
              <p className="font-bold text-gray-900 dark:text-white">
                -{formatCurrency(expense.amount)}
              </p>
            </div>
          ))}
          {(!dailyData?.expenses || dailyData.expenses.length === 0) && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0c1.1.128 1.907 1.077 1.907 2.185z" />
                </svg>
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">No expenses recorded today</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Start tracking by adding your first expense</p>
              <Button 
                variant="outline" 
                size="sm" 
                className="mt-4"
                onClick={() => navigate('/expenses/new')}
              >
                <PlusIcon />
                <span className="ml-2">Add Expense</span>
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

// Dashboard Skeleton Loader
const DashboardSkeleton: React.FC = () => (
  <div className="space-y-8 animate-pulse">
    {/* Header Skeleton */}
    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8">
      <Skeleton width={100} height={16} className="mb-2 bg-white/20" />
      <Skeleton width={200} height={36} className="mb-2 bg-white/20" />
      <Skeleton width={300} height={20} className="bg-white/20" />
    </div>

    {/* KPI Cards Skeleton */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {[...Array(4)].map((_, i) => (
        <Card key={i} className="h-32">
          <Skeleton width={100} height={14} className="mb-3" />
          <Skeleton width={120} height={28} className="mb-3" />
          <Skeleton width={80} height={14} />
        </Card>
      ))}
    </div>

    {/* Budget Skeleton */}
    <Card className="p-6">
      <Skeleton width={150} height={20} className="mb-6" />
      <div className="flex justify-between mb-4">
        <Skeleton width={100} height={32} />
        <Skeleton width={100} height={32} />
      </div>
      <Skeleton width="100%" height={16} variant="rectangular" className="rounded-full" />
    </Card>

    {/* Charts Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <Skeleton width={180} height={20} className="mb-6" />
        <Skeleton width="100%" height={280} variant="rectangular" className="rounded-xl" />
      </Card>
      <Card className="p-6">
        <Skeleton width={180} height={20} className="mb-6" />
        <Skeleton width="100%" height={280} variant="rectangular" className="rounded-xl" />
      </Card>
    </div>
  </div>
);
