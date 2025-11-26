# Expense Manager Backend

Ruby on Rails API backend for the Fintrack Expense Manager application.

## Tech Stack

- **Ruby on Rails 7.1** - API-only mode
- **MongoDB Atlas** - Cloud NoSQL database via Mongoid ODM
- **JWT** - Authentication tokens
- **BCrypt** - Password hashing

## Prerequisites

1. **Ruby 3.2+** - [Install Ruby](https://www.ruby-lang.org/en/downloads/)
2. **MongoDB Atlas Account** - [Create free account](https://www.mongodb.com/cloud/atlas)
3. **Bundler** - `gem install bundler`

## MongoDB Atlas Setup

1. **Create a MongoDB Atlas account** at https://cloud.mongodb.com

2. **Create a new cluster** (free tier M0 is fine for development)

3. **Create a database user:**
   - Go to Database Access → Add New Database User
   - Choose Password authentication
   - Note down the username and password

4. **Whitelist your IP:**
   - Go to Network Access → Add IP Address
   - For development, you can use "Allow Access from Anywhere" (0.0.0.0/0)
   - For production, add specific IPs

5. **Get your connection string:**
   - Go to your cluster → Connect → Drivers
   - Copy the connection string
   - Replace `<password>` with your database user password

## Setup

1. Clone the repository and navigate to the backend directory:
   ```bash
   cd expense-manager-backend
   ```

2. Install dependencies:
   ```bash
   bundle install
   ```

3. Configure environment variables:
   ```bash
   # Copy the example env file
   cp .env.example .env
   
   # Edit .env and add your MongoDB Atlas connection string
   # MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/expense_manager?retryWrites=true&w=majority
   ```

4. Create indexes (optional but recommended):
   ```bash
   rails db:mongoid:create_indexes
   ```

5. Seed the database with demo data:
   ```bash
   rails db:seed
   ```

6. Start the server:
   ```bash
   rails server
   # or
   rails s
   ```

The API will be available at `http://localhost:3000`

## Environment Variables

Create a `.env` file with these variables:

```bash
# Required
JWT_SECRET_KEY=your-super-secret-key-at-least-32-chars
MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/expense_manager?retryWrites=true&w=majority

# Optional
RAILS_ENV=development
PORT=3000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/signup` | Create new account |
| POST | `/api/v1/auth/login` | Login and get token |
| DELETE | `/api/v1/auth/logout` | Logout (client-side) |
| GET | `/api/v1/auth/profile` | Get current user profile |
| PUT | `/api/v1/auth/profile` | Update profile |

### User Settings

| Method | Endpoint | Description |
|--------|----------|-------------|
| PUT | `/api/v1/user/update-budget` | Update monthly budget |
| PUT | `/api/v1/user/update-password` | Change password |

### Expenses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/expenses` | List expenses (paginated) |
| POST | `/api/v1/expenses` | Create expense |
| GET | `/api/v1/expenses/:id` | Get expense details |
| PUT | `/api/v1/expenses/:id` | Update expense |
| DELETE | `/api/v1/expenses/:id` | Delete expense |
| POST | `/api/v1/expenses/:id/receipt` | Upload receipt |
| DELETE | `/api/v1/expenses/:id/receipt` | Delete receipt |

#### Query Parameters for GET /expenses

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `category` - Filter by category
- `startDate` - Filter from date (YYYY-MM-DD)
- `endDate` - Filter to date (YYYY-MM-DD)
- `minAmount` - Minimum amount
- `maxAmount` - Maximum amount
- `search` - Search in description, notes, category
- `sortBy` - Field to sort by
- `sortOrder` - 'asc' or 'desc'

### Analytics

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/analytics/today` | Today's spending summary |
| GET | `/api/v1/analytics/weekly` | This week's analytics |
| GET | `/api/v1/analytics/monthly` | This month's analytics |
| GET | `/api/v1/analytics/category` | Category breakdown |
| GET | `/api/v1/analytics/trends` | Spending trends |
| GET | `/api/v1/analytics/budget-status` | Budget status |

## Demo Credentials

After running seeds:

```
Email: demo@fintrack.com
Password: password123
```

## Development

### Running tests
```bash
bundle exec rspec
```

### Console
```bash
rails console
# or
rails c
```

### Generating new indexes
```bash
rails db:mongoid:create_indexes
```

## Expense Categories

- food
- transportation
- entertainment
- utilities
- healthcare
- shopping
- education
- travel
- other

## Response Format

All API responses follow this structure:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error 1", "Detailed error 2"]
}
```

Paginated responses include:
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "totalItems": 100,
    "itemsPerPage": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

## License

MIT
