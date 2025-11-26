# frozen_string_literal: true

module Api
  module V1
    module User
      class BudgetsController < ApplicationController
        # PUT /api/v1/user/update-budget
        def update
          monthly_budget = params[:monthlyBudget] || params[:monthly_budget]

          if monthly_budget.present? && current_user.update(monthly_budget: monthly_budget.to_f)
            render_success(
              { user: current_user.as_json_for_api },
              message: 'Budget updated successfully'
            )
          else
            render_error(
              'Failed to update budget',
              errors: current_user.errors.full_messages.presence || ['Invalid budget amount']
            )
          end
        end
      end
    end
  end
end
