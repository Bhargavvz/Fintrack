# frozen_string_literal: true

module Api
  module V1
    module Auth
      class SessionsController < ApplicationController
        skip_before_action :authenticate_user!, only: [:create]

        # POST /api/v1/auth/login
        def create
          user = ::User.where(email: params[:email]&.downcase).first

          if user&.authenticate(params[:password])
            token = JwtService.encode(user_id: user.id.to_s)
            render_success(
              {
                user: user.as_json_for_api,
                token: token
              },
              message: 'Login successful'
            )
          else
            render_error('Invalid email or password', status: :unauthorized)
          end
        end

        # DELETE /api/v1/auth/logout
        def destroy
          # Since we're using JWT, we don't need to do anything server-side
          # The client will simply discard the token
          render_success(message: 'Logged out successfully')
        end
      end
    end
  end
end
