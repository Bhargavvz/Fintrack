# frozen_string_literal: true

module Api
  module V1
    module Auth
      class RegistrationsController < ApplicationController
        skip_before_action :authenticate_user!, only: [:create]

        # POST /api/v1/auth/signup
        def create
          user = ::User.new(user_params)

          if user.save
            token = JwtService.encode(user_id: user.id.to_s)
            render_success(
              {
                user: user.as_json_for_api,
                token: token
              },
              status: :created,
              message: 'Account created successfully'
            )
          else
            render_error(
              'Failed to create account',
              errors: user.errors.full_messages
            )
          end
        end

        private

        def user_params
          params.permit(:email, :name, :password, :password_confirmation)
        end
      end
    end
  end
end
