# frozen_string_literal: true

module Api
  module V1
    module Analytics
      class BudgetStatusController < ApplicationController
        # GET /api/v1/analytics/budget-status
        def index
          today = Date.current
          start_of_month = today.beginning_of_month
          end_of_month = today.end_of_month
          days_in_month = end_of_month.day
          day_of_month = today.day

          expenses_this_month = current_user.expenses
                                           .where(:date.gte => start_of_month, :date.lte => end_of_month)

          total_spent = expenses_this_month.sum(:amount) || 0
          budget = current_user.monthly_budget || 0
          remaining = budget - total_spent
          percentage_used = budget > 0 ? ((total_spent / budget) * 100).round(2) : 0

          # Calculate daily budget and projections
          daily_budget = budget / days_in_month.to_f
          expected_spent = daily_budget * day_of_month
          daily_average_spent = day_of_month > 0 ? total_spent / day_of_month.to_f : 0
          projected_total = daily_average_spent * days_in_month

          # Determine status
          status = if budget.zero?
                     'no_budget'
                   elsif percentage_used >= 100
                     'over_budget'
                   elsif percentage_used >= 80
                     'warning'
                   elsif total_spent > expected_spent
                     'ahead'
                   else
                     'on_track'
                   end

          # Get top spending categories this month
          top_categories = Expense::CATEGORIES.map do |category|
            category_expenses = expenses_this_month.where(category: category)
            {
              category: category,
              amount: category_expenses.sum(:amount) || 0
            }
          end.sort_by { |c| -c[:amount] }.first(5)

          render_success(
            {
              month: today.strftime('%B %Y'),
              budget: budget,
              totalSpent: total_spent,
              remaining: remaining,
              percentageUsed: percentage_used,
              status: status,
              daysRemaining: days_in_month - day_of_month,
              dailyBudget: daily_budget.round(2),
              dailyAverageSpent: daily_average_spent.round(2),
              projectedTotal: projected_total.round(2),
              projectedOverUnder: (projected_total - budget).round(2),
              expectedSpentToDate: expected_spent.round(2),
              topCategories: top_categories
            },
            message: 'Budget status retrieved successfully'
          )
        end
      end
    end
  end
end
