# frozen_string_literal: true

module Api
  module V1
    module User
      class PasswordsController < ApplicationController
        # PUT /api/v1/user/update-password
        def update
          current_password = params[:currentPassword] || params[:current_password]
          new_password = params[:newPassword] || params[:new_password]
          new_password_confirmation = params[:newPasswordConfirmation] || params[:new_password_confirmation] || new_password

          unless current_user.authenticate(current_password)
            render_error('Current password is incorrect', status: :unauthorized)
            return
          end

          if current_user.update(password: new_password, password_confirmation: new_password_confirmation)
            render_success(message: 'Password updated successfully')
          else
            render_error(
              'Failed to update password',
              errors: current_user.errors.full_messages
            )
          end
        end
      end
    end
  end
end
