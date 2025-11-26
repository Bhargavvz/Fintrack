# frozen_string_literal: true

# Base class for all models
# Since we're using Mongoid, we don't inherit from ActiveRecord::Base
# Instead, models include Mongoid::Document directly
#
# This file is kept for consistency with Rails conventions
# and can be used for shared model concerns if needed
module ApplicationDocument
  extend ActiveSupport::Concern

  included do
    include Mongoid::Document
    include Mongoid::Timestamps
  end
end
