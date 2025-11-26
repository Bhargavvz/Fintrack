# frozen_string_literal: true

class Expense
  include Mongoid::Document
  include Mongoid::Timestamps

  # Constants
  CATEGORIES = %w[food transportation entertainment utilities healthcare shopping education travel other].freeze

  # Fields
  field :amount, type: Float
  field :description, type: String
  field :category, type: String
  field :date, type: Date
  field :notes, type: String
  field :receipt_url, type: String

  # Associations
  belongs_to :user

  # Validations
  validates :amount, presence: true, numericality: { greater_than: 0 }
  validates :description, presence: true, length: { minimum: 1, maximum: 500 }
  validates :category, presence: true, inclusion: { in: CATEGORIES }
  validates :date, presence: true
  validates :notes, length: { maximum: 1000 }, allow_blank: true

  # Indexes
  index({ user_id: 1, date: -1 })
  index({ user_id: 1, category: 1 })
  index({ user_id: 1, created_at: -1 })

  # Scopes
  scope :by_user, ->(user_id) { where(user_id: user_id) }
  scope :by_category, ->(category) { where(category: category) if category.present? && category != 'all' }
  scope :by_date_range, ->(start_date, end_date) {
    query = all
    query = query.where(:date.gte => start_date) if start_date.present?
    query = query.where(:date.lte => end_date) if end_date.present?
    query
  }
  scope :by_amount_range, ->(min_amount, max_amount) {
    query = all
    query = query.where(:amount.gte => min_amount) if min_amount.present?
    query = query.where(:amount.lte => max_amount) if max_amount.present?
    query
  }
  scope :search, ->(query) {
    return all if query.blank?
    
    regex = /#{Regexp.escape(query)}/i
    any_of(
      { description: regex },
      { notes: regex },
      { category: regex }
    )
  }
  scope :recent, -> { order(date: :desc, created_at: :desc) }

  # Instance methods
  def as_json_for_api
    {
      id: id.to_s,
      amount: amount,
      description: description,
      category: category,
      date: date.iso8601,
      notes: notes,
      receiptUrl: receipt_url,
      createdAt: created_at.iso8601,
      updatedAt: updated_at.iso8601
    }
  end

  # Class methods for analytics
  class << self
    def total_amount
      sum(:amount) || 0
    end

    def total_count
      count
    end

    def category_breakdown
      pipeline = [
        { '$group' => {
          '_id' => '$category',
          'amount' => { '$sum' => '$amount' },
          'count' => { '$sum' => 1 }
        }},
        { '$sort' => { 'amount' => -1 } }
      ]

      results = collection.aggregate(pipeline).to_a
      total = results.sum { |r| r['amount'] }

      results.map do |result|
        percentage = total > 0 ? (result['amount'] / total * 100).round(2) : 0
        {
          category: result['_id'],
          amount: result['amount'],
          count: result['count'],
          percentage: percentage
        }
      end
    end

    def daily_breakdown(start_date, end_date)
      pipeline = [
        { '$match' => {
          'date' => { '$gte' => start_date, '$lte' => end_date }
        }},
        { '$group' => {
          '_id' => { '$dateToString' => { 'format' => '%Y-%m-%d', 'date' => '$date' } },
          'amount' => { '$sum' => '$amount' },
          'count' => { '$sum' => 1 }
        }},
        { '$sort' => { '_id' => 1 } }
      ]

      collection.aggregate(pipeline).map do |result|
        {
          date: result['_id'],
          amount: result['amount'],
          count: result['count']
        }
      end
    end

    def weekly_breakdown(start_date, end_date)
      pipeline = [
        { '$match' => {
          'date' => { '$gte' => start_date, '$lte' => end_date }
        }},
        { '$group' => {
          '_id' => { '$dayOfWeek' => '$date' },
          'amount' => { '$sum' => '$amount' }
        }},
        { '$sort' => { '_id' => 1 } }
      ]

      days = %w[Sun Mon Tue Wed Thu Fri Sat]
      results = collection.aggregate(pipeline).to_a

      days.map.with_index(1) do |day, index|
        result = results.find { |r| r['_id'] == index }
        {
          day: day,
          amount: result ? result['amount'] : 0
        }
      end
    end

    def monthly_trends(months = 6)
      end_date = Date.today
      start_date = end_date - months.months

      pipeline = [
        { '$match' => {
          'date' => { '$gte' => start_date, '$lte' => end_date }
        }},
        { '$group' => {
          '_id' => {
            'year' => { '$year' => '$date' },
            'month' => { '$month' => '$date' }
          },
          'amount' => { '$sum' => '$amount' }
        }},
        { '$sort' => { '_id.year' => 1, '_id.month' => 1 } }
      ]

      collection.aggregate(pipeline).map do |result|
        month_name = Date::MONTHNAMES[result['_id']['month']]
        {
          month: "#{month_name[0..2]} #{result['_id']['year']}",
          amount: result['amount']
        }
      end
    end
  end
end
