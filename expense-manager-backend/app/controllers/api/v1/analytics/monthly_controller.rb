# frozen_string_literal: true

module Api
  module V1
    module Analytics
      class MonthlyController < ApplicationController
        # GET /api/v1/analytics/monthly
        def index
          today = Date.current
          start_of_month = today.beginning_of_month
          end_of_month = today.end_of_month

          expenses_this_month = current_user.expenses
                                           .where(:date.gte => start_of_month, :date.lte => end_of_month)

          # Get weekly breakdown for the month
          weeks = []
          current_week_start = start_of_month.beginning_of_week
          week_num = 1

          while current_week_start <= end_of_month
            week_end = [current_week_start.end_of_week, end_of_month].min
            week_start = [current_week_start, start_of_month].max

            week_expenses = expenses_this_month.where(:date.gte => week_start, :date.lte => week_end)
            
            weeks << {
              week: "Week #{week_num}",
              startDate: week_start.iso8601,
              endDate: week_end.iso8601,
              amount: week_expenses.sum(:amount) || 0,
              count: week_expenses.count
            }

            current_week_start += 7.days
            week_num += 1
          end

          total_amount = expenses_this_month.sum(:amount) || 0
          budget = current_user.monthly_budget || 0
          remaining = budget - total_amount

          render_success(
            {
              month: today.strftime('%B %Y'),
              startDate: start_of_month.iso8601,
              endDate: end_of_month.iso8601,
              totalAmount: total_amount,
              transactionCount: expenses_this_month.count,
              budget: budget,
              remaining: remaining,
              percentageUsed: budget > 0 ? ((total_amount / budget) * 100).round(2) : 0,
              weeklyBreakdown: weeks
            },
            message: 'Monthly analytics retrieved successfully'
          )
        end
      end
    end
  end
end
