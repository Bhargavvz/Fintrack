# frozen_string_literal: true

module Api
  module V1
    module Analytics
      class TodayController < ApplicationController
        # GET /api/v1/analytics/today
        def index
          today = Date.current
          expenses_today = current_user.expenses.where(date: today)

          render_success(
            {
              date: today.iso8601,
              totalAmount: expenses_today.sum(:amount) || 0,
              transactionCount: expenses_today.count,
              expenses: expenses_today.recent.map(&:as_json_for_api)
            },
            message: 'Today\'s analytics retrieved successfully'
          )
        end
      end
    end
  end
end
