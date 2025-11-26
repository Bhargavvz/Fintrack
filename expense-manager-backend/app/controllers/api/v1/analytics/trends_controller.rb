# frozen_string_literal: true

module Api
  module V1
    module Analytics
      class TrendsController < ApplicationController
        # GET /api/v1/analytics/trends
        def index
          months = (params[:months] || 6).to_i
          end_date = Date.current.end_of_month
          start_date = (Date.current - months.months).beginning_of_month

          expenses = current_user.expenses.where(:date.gte => start_date, :date.lte => end_date)

          # Monthly trend data
          monthly_data = []
          current_month = start_date

          while current_month <= end_date
            month_start = current_month.beginning_of_month
            month_end = current_month.end_of_month
            
            month_expenses = expenses.where(:date.gte => month_start, :date.lte => month_end)
            
            monthly_data << {
              month: current_month.strftime('%b %Y'),
              shortMonth: current_month.strftime('%b'),
              year: current_month.year,
              amount: month_expenses.sum(:amount) || 0,
              count: month_expenses.count
            }

            current_month += 1.month
          end

          # Calculate trend metrics
          amounts = monthly_data.map { |m| m[:amount] }
          avg_monthly = amounts.sum / amounts.length.to_f
          
          # Calculate month-over-month change
          current_month_amount = monthly_data.last[:amount]
          previous_month_amount = monthly_data[-2]&.[](:amount) || 0
          mom_change = previous_month_amount > 0 ? 
                      ((current_month_amount - previous_month_amount) / previous_month_amount * 100).round(2) : 0

          render_success(
            {
              period: "#{months} months",
              startDate: start_date.iso8601,
              endDate: end_date.iso8601,
              monthlyData: monthly_data,
              averageMonthly: avg_monthly.round(2),
              highestMonth: monthly_data.max_by { |m| m[:amount] },
              lowestMonth: monthly_data.min_by { |m| m[:amount] },
              monthOverMonthChange: mom_change,
              totalSpent: amounts.sum
            },
            message: 'Spending trends retrieved successfully'
          )
        end
      end
    end
  end
end
