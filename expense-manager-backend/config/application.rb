# frozen_string_literal: true

require_relative 'boot'

require 'rails'
require 'active_model/railtie'
require 'active_job/railtie'
require 'action_controller/railtie'
require 'action_mailer/railtie'
require 'action_view/railtie'

# Require the gems listed in Gemfile
Bundler.require(*Rails.groups)

module ExpenseManagerBackend
  class Application < Rails::Application
    config.load_defaults 7.1

    # API-only mode
    config.api_only = true

    # Time zone
    config.time_zone = 'UTC'

    # Autoload paths
    config.autoload_paths << Rails.root.join('lib')
    config.autoload_paths << Rails.root.join('app/services')
    config.autoload_paths << Rails.root.join('app/serializers')

    # Enable eager load paths in production
    config.eager_load_paths << Rails.root.join('lib')
    config.eager_load_paths << Rails.root.join('app/services')
    config.eager_load_paths << Rails.root.join('app/serializers')

    # CORS configuration moved to initializer
    
    # Generators configuration
    config.generators do |g|
      g.orm :mongoid
      g.test_framework :rspec,
                       fixtures: false,
                       view_specs: false,
                       helper_specs: false,
                       routing_specs: false
    end
  end
end
