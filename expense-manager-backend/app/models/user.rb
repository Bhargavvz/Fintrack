# frozen_string_literal: true

class User
  include Mongoid::Document
  include Mongoid::Timestamps
  include ActiveModel::SecurePassword

  # Fields
  field :email, type: String
  field :name, type: String
  field :password_digest, type: String
  field :monthly_budget, type: Float, default: 0.0

  # Associations
  has_many :expenses, dependent: :destroy

  # Validations
  validates :email, presence: true, uniqueness: { case_sensitive: false }
  validates :email, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :name, presence: true, length: { minimum: 2, maximum: 100 }
  validates :password, length: { minimum: 6 }, if: -> { password.present? }
  validates :monthly_budget, numericality: { greater_than_or_equal_to: 0 }

  # Password handling
  has_secure_password

  # Indexes
  index({ email: 1 }, { unique: true })

  # Callbacks
  before_save :downcase_email

  # Instance methods
  def as_json_for_api
    {
      id: id.to_s,
      email: email,
      name: name,
      monthlyBudget: monthly_budget,
      createdAt: created_at.iso8601,
      updatedAt: updated_at.iso8601
    }
  end

  private

  def downcase_email
    self.email = email.downcase if email.present?
  end
end
