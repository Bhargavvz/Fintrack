# frozen_string_literal: true

class JwtService
  class << self
    def encode(payload)
      payload[:exp] = JWT_CONFIG[:expiration].from_now.to_i
      payload[:iat] = Time.current.to_i
      JWT.encode(payload, JWT_CONFIG[:secret_key], JWT_CONFIG[:algorithm])
    end

    def decode(token)
      decoded = JWT.decode(
        token,
        JWT_CONFIG[:secret_key],
        true,
        { algorithm: JWT_CONFIG[:algorithm] }
      )
      HashWithIndifferentAccess.new(decoded.first)
    rescue JWT::ExpiredSignature
      raise JwtService::ExpiredTokenError, 'Token has expired'
    rescue JWT::DecodeError => e
      raise JwtService::InvalidTokenError, "Invalid token: #{e.message}"
    end

    def token_from_header(header)
      return nil if header.blank?
      
      header.split(' ').last
    end
  end

  # Custom errors
  class ExpiredTokenError < StandardError; end
  class InvalidTokenError < StandardError; end
end
