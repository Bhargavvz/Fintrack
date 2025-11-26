# frozen_string_literal: true

# Database seeds for development

puts 'Seeding database...'

# Clear existing data
User.destroy_all
Expense.destroy_all

puts 'Creating demo user...'

# Create a demo user
demo_user = User.create!(
  email: 'demo@fintrack.com',
  name: 'Demo User',
  password: 'password123',
  password_confirmation: 'password123',
  monthly_budget: 50000.0
)

puts "Created user: #{demo_user.email}"

# Create sample expenses
categories = Expense::CATEGORIES
descriptions = {
  'food' => ['Lunch at restaurant', 'Grocery shopping', 'Coffee at cafe', 'Dinner takeout', 'Breakfast at hotel', 'Snacks from store'],
  'transportation' => ['Uber ride', 'Metro card recharge', 'Fuel for car', 'Auto rickshaw', 'Train ticket', 'Bus fare'],
  'entertainment' => ['Movie tickets', 'Netflix subscription', 'Concert tickets', 'Gaming purchase', 'Book purchase', 'Museum entry'],
  'utilities' => ['Electricity bill', 'Internet bill', 'Water bill', 'Gas bill', 'Mobile recharge', 'DTH recharge'],
  'healthcare' => ['Doctor consultation', 'Medicine purchase', 'Lab tests', 'Dental checkup', 'Health insurance', 'Gym membership'],
  'shopping' => ['Clothing purchase', 'Electronics', 'Home decor', 'Kitchen items', 'Personal care', 'Footwear'],
  'education' => ['Online course', 'Books for study', 'Tuition fee', 'Workshop fee', 'Certification exam', 'Study materials'],
  'travel' => ['Flight tickets', 'Hotel booking', 'Travel insurance', 'Sightseeing', 'Vacation rental', 'Travel accessories'],
  'other' => ['Miscellaneous', 'Gift for friend', 'Donation', 'Home repair', 'Pet expenses', 'Subscription service']
}

amount_ranges = {
  'food' => [50, 2000],
  'transportation' => [20, 3000],
  'entertainment' => [100, 3000],
  'utilities' => [200, 5000],
  'healthcare' => [100, 10000],
  'shopping' => [200, 15000],
  'education' => [500, 20000],
  'travel' => [1000, 50000],
  'other' => [50, 5000]
}

puts 'Creating sample expenses...'

# Create expenses for the last 3 months
90.downto(0) do |days_ago|
  date = Date.current - days_ago.days
  
  # Create 0-5 expenses per day
  rand(0..5).times do
    category = categories.sample
    
    expense = Expense.create!(
      user: demo_user,
      amount: rand(amount_ranges[category][0]..amount_ranges[category][1]).to_f,
      description: descriptions[category].sample,
      category: category,
      date: date,
      notes: rand < 0.3 ? "Note for expense on #{date.strftime('%B %d')}" : nil
    )
  end
end

expense_count = demo_user.expenses.count
total_spent = demo_user.expenses.sum(:amount)

puts "Created #{expense_count} expenses"
puts "Total spent: ₹#{total_spent.round(2)}"
puts ''
puts 'Seed completed!'
puts ''
puts 'Demo credentials:'
puts "  Email: #{demo_user.email}"
puts '  Password: password123'
