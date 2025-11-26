# frozen_string_literal: true

# JWT Configuration
JWT_CONFIG = {
  secret_key: ENV.fetch('JWT_SECRET_KEY') { 'development_secret_key_change_in_production_at_least_32_chars' },
  algorithm: 'HS256',
  expiration: 24.hours
}.freeze
