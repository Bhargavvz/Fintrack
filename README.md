# 💰 Fintrack - Expense Manager

A full-stack expense tracking application with a React frontend and Ruby on Rails API backend, using MongoDB Atlas as the database.

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)
![Rails](https://img.shields.io/badge/Rails-7.1-CC0000?logo=rubyonrails)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)

## 🏗️ Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │     │                 │
│  React Frontend │────▶│  Rails API      │────▶│  MongoDB Atlas  │
│  (Port 3001)    │     │  (Port 3000)    │     │  (Cloud)        │
│                 │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

## ✨ Features

- **📊 Dashboard** - Real-time spending overview with charts
- **💰 Expense Management** - Full CRUD operations for expenses
- **📈 Analytics** - Daily, weekly, monthly spending analysis
- **💵 Budget Tracking** - Set and monitor monthly budgets
- **🔐 JWT Authentication** - Secure user authentication
- **🌙 Dark Mode** - Beautiful dark/light theme support
- **📱 Responsive** - Works on all devices

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- Zustand (state management)
- Recharts (data visualization)
- React Hook Form

### Backend
- Ruby on Rails 7.1 (API mode)
- Mongoid ODM
- JWT Authentication
- BCrypt password hashing

### Database
- MongoDB Atlas (cloud)

## 🚀 Quick Start

### Prerequisites

- [Docker](https://www.docker.com/get-started) & Docker Compose
- [MongoDB Atlas Account](https://www.mongodb.com/cloud/atlas) (free tier works)

### Option 1: Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/Bhargavvz/Fintrack.git
   cd Fintrack
   ```

2. **Set up environment variables**
   ```bash
   # Copy example env files
   cp expense-manager-backend/.env.example expense-manager-backend/.env
   cp expense-manager-frontend/.env.example expense-manager-frontend/.env
   
   # Edit backend .env with your MongoDB Atlas URI
   # MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/expense_manager
   # JWT_SECRET_KEY=your-super-secret-key-minimum-32-characters
   ```

3. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

4. **Access the application**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000

5. **Seed demo data (optional)**
   ```bash
   docker-compose exec backend rails db:seed
   ```

### Option 2: Manual Setup

#### Backend Setup

```bash
cd expense-manager-backend

# Install Ruby dependencies
bundle install

# Set up environment variables
cp .env.example .env
# Edit .env with your MongoDB Atlas URI and JWT secret

# Seed database (optional)
rails db:seed

# Start the server
rails server -p 3000
```

#### Frontend Setup

```bash
cd expense-manager-frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start development server
npm run dev
```

## 🐳 Docker Configuration

### Build Individual Images

```bash
# Build backend
docker build -t fintrack-backend ./expense-manager-backend

# Build frontend
docker build -t fintrack-frontend ./expense-manager-frontend
```

### Run Individual Containers

```bash
# Run backend
docker run -d -p 3000:3000 \
  -e MONGODB_URI="your-mongodb-uri" \
  -e JWT_SECRET_KEY="your-secret-key" \
  --name fintrack-backend \
  fintrack-backend

# Run frontend
docker run -d -p 3001:80 \
  --name fintrack-frontend \
  fintrack-frontend
```

## 📁 Project Structure

```
fintrack/
├── docker-compose.yml          # Docker Compose configuration
├── README.md                   # This file
├── expense-manager-backend/    # Rails API
│   ├── Dockerfile
│   ├── app/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── services/
│   ├── config/
│   └── ...
└── expense-manager-frontend/   # React App
    ├── Dockerfile
    ├── nginx.conf
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── pages/
    │   ├── store/
    │   └── ...
    └── ...
```

## 🔧 Environment Variables

### Backend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB Atlas connection string | ✅ |
| `JWT_SECRET_KEY` | Secret key for JWT tokens (min 32 chars) | ✅ |
| `RAILS_ENV` | Environment (development/production) | ❌ |
| `PORT` | Server port (default: 3000) | ❌ |

### Frontend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API URL | ❌ |

## 📝 API Documentation

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/signup` | Register new user |
| POST | `/api/v1/auth/login` | Login |
| DELETE | `/api/v1/auth/logout` | Logout |
| GET | `/api/v1/auth/profile` | Get profile |

### Expenses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/expenses` | List expenses |
| POST | `/api/v1/expenses` | Create expense |
| GET | `/api/v1/expenses/:id` | Get expense |
| PUT | `/api/v1/expenses/:id` | Update expense |
| DELETE | `/api/v1/expenses/:id` | Delete expense |

### Analytics

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/analytics/today` | Today's summary |
| GET | `/api/v1/analytics/weekly` | Weekly analytics |
| GET | `/api/v1/analytics/monthly` | Monthly analytics |
| GET | `/api/v1/analytics/category` | Category breakdown |

## 🔐 Demo Credentials

After seeding the database:

```
Email: bhargavadepu@outlook.com
Password: Nani1234
```

## 🚀 Deployment

### Deploy to Railway/Render

1. Create separate services for frontend and backend
2. Set environment variables in each service
3. Configure build commands:
   - Backend: `bundle install && rails db:seed`
   - Frontend: `npm install && npm run build`

### Deploy to AWS/GCP/Azure

1. Build Docker images
2. Push to container registry
3. Deploy using ECS/Cloud Run/Container Instances

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Bhargav** - [@Bhargavvz](https://github.com/Bhargavvz)

---

⭐ Star this repo if you find it helpful!
