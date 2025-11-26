# frozen_string_literal: true

module Api
  module V1
    module Analytics
      class WeeklyController < ApplicationController
        # GET /api/v1/analytics/weekly
        def index
          today = Date.current
          start_of_week = today.beginning_of_week
          end_of_week = today.end_of_week

          expenses_this_week = current_user.expenses
                                          .where(:date.gte => start_of_week, :date.lte => end_of_week)

          # Get daily breakdown for the week
          daily_data = (start_of_week..end_of_week).map do |date|
            day_expenses = expenses_this_week.where(date: date)
            {
              day: date.strftime('%a'),
              date: date.iso8601,
              amount: day_expenses.sum(:amount) || 0,
              count: day_expenses.count
            }
          end

          render_success(
            {
              startDate: start_of_week.iso8601,
              endDate: end_of_week.iso8601,
              totalAmount: expenses_this_week.sum(:amount) || 0,
              transactionCount: expenses_this_week.count,
              averagePerDay: (expenses_this_week.sum(:amount) || 0) / 7.0,
              dailyBreakdown: daily_data
            },
            message: 'Weekly analytics retrieved successfully'
          )
        end
      end
    end
  end
end
