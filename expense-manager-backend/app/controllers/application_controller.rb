# frozen_string_literal: true

class ApplicationController < ActionController::API
  include ActionController::MimeResponds

  before_action :authenticate_user!

  rescue_from StandardError, with: :handle_standard_error
  rescue_from Mongoid::Errors::DocumentNotFound, with: :handle_not_found
  rescue_from JwtService::ExpiredTokenError, with: :handle_expired_token
  rescue_from JwtService::InvalidTokenError, with: :handle_invalid_token

  private

  def authenticate_user!
    token = JwtService.token_from_header(request.headers['Authorization'])
    
    if token.blank?
      render_unauthorized('Authorization token is missing')
      return
    end

    payload = JwtService.decode(token)
    @current_user = ::User.find(payload[:user_id])
  rescue Mongoid::Errors::DocumentNotFound
    render_unauthorized('User not found')
  end

  def current_user
    @current_user
  end

  def render_success(data = {}, status: :ok, message: nil)
    response = { success: true }
    response[:message] = message if message.present?
    response[:data] = data
    render json: response, status: status
  end

  def render_error(message, status: :unprocessable_entity, errors: nil)
    response = { success: false, message: message }
    response[:errors] = errors if errors.present?
    render json: response, status: status
  end

  def render_unauthorized(message = 'Unauthorized')
    render_error(message, status: :unauthorized)
  end

  def render_not_found(message = 'Resource not found')
    render_error(message, status: :not_found)
  end

  def handle_standard_error(exception)
    Rails.logger.error("Unhandled error: #{exception.message}")
    Rails.logger.error(exception.backtrace.join("\n"))

    if Rails.env.development?
      render_error(exception.message, status: :internal_server_error, errors: exception.backtrace.first(5))
    else
      render_error('An unexpected error occurred', status: :internal_server_error)
    end
  end

  def handle_not_found(exception)
    render_not_found(exception.message)
  end

  def handle_expired_token(exception)
    render_unauthorized(exception.message)
  end

  def handle_invalid_token(exception)
    render_unauthorized(exception.message)
  end

  # Pagination helpers
  def page_number
    (params[:page] || 1).to_i
  end

  def per_page
    [(params[:limit] || 10).to_i, 100].min
  end

  def pagination_meta(collection)
    {
      currentPage: collection.current_page,
      totalPages: collection.total_pages,
      totalItems: collection.total_count,
      itemsPerPage: collection.limit_value,
      hasNextPage: collection.current_page < collection.total_pages,
      hasPrevPage: collection.current_page > 1
    }
  end
end
