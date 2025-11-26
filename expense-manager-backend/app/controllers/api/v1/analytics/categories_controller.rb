# frozen_string_literal: true

module Api
  module V1
    module Analytics
      class CategoriesController < ApplicationController
        # GET /api/v1/analytics/category
        def index
          # Get period from params (default: current month)
          period = params[:period] || 'month'
          
          case period
          when 'week'
            start_date = Date.current.beginning_of_week
            end_date = Date.current.end_of_week
          when 'month'
            start_date = Date.current.beginning_of_month
            end_date = Date.current.end_of_month
          when 'year'
            start_date = Date.current.beginning_of_year
            end_date = Date.current.end_of_year
          else
            start_date = Date.current.beginning_of_month
            end_date = Date.current.end_of_month
          end

          expenses = current_user.expenses.where(:date.gte => start_date, :date.lte => end_date)
          total = expenses.sum(:amount) || 0

          # Group by category
          category_data = Expense::CATEGORIES.map do |category|
            category_expenses = expenses.where(category: category)
            amount = category_expenses.sum(:amount) || 0
            count = category_expenses.count
            percentage = total > 0 ? ((amount / total) * 100).round(2) : 0

            {
              category: category,
              name: category.titleize,
              amount: amount,
              count: count,
              percentage: percentage
            }
          end

          # Sort by amount descending
          category_data.sort_by! { |c| -c[:amount] }

          render_success(
            {
              period: period,
              startDate: start_date.iso8601,
              endDate: end_date.iso8601,
              totalAmount: total,
              categories: category_data
            },
            message: 'Category breakdown retrieved successfully'
          )
        end
      end
    end
  end
end
