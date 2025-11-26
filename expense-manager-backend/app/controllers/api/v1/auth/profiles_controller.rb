# frozen_string_literal: true

module Api
  module V1
    module Auth
      class ProfilesController < ApplicationController
        # GET /api/v1/auth/profile
        def show
          render_success(
            { user: current_user.as_json_for_api },
            message: 'Profile retrieved successfully'
          )
        end

        # PUT /api/v1/auth/profile
        def update
          if current_user.update(profile_params)
            render_success(
              { user: current_user.as_json_for_api },
              message: 'Profile updated successfully'
            )
          else
            render_error(
              'Failed to update profile',
              errors: current_user.errors.full_messages
            )
          end
        end

        private

        def profile_params
          params.permit(:name, :email)
        end
      end
    end
  end
end
