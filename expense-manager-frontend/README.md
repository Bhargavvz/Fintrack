# Daily Expense Manager - Frontend

A modern, production-ready React frontend for tracking and managing daily expenses. Built with React 18+, TypeScript, Tailwind CSS, and powered by Zustand for state management.

![Expense Manager](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### Core Features
- **📊 Dashboard** - Overview of spending with charts and statistics
- **💰 Expense Management** - Create, read, update, and delete expenses
- **📈 Analytics** - Detailed spending analysis with multiple chart types
- **💵 Budget Management** - Set monthly and category budgets with progress tracking
- **🔐 Authentication** - Secure login and signup system
- **⚙️ Settings** - User preferences, theme, and data management

### Technical Features
- **🌙 Dark Mode** - Full dark/light theme support
- **📱 Responsive Design** - Works on desktop, tablet, and mobile
- **🔄 State Persistence** - Auth and settings persist across sessions
- **📊 Data Visualization** - Interactive charts with Recharts
- **🎨 Modern UI** - Clean, professional interface with Tailwind CSS
- **⚡ Fast** - Optimized with Vite for quick development and builds

## 🛠️ Tech Stack

- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand with persist middleware
- **Forms**: React Hook Form
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Date Handling**: date-fns
- **Notifications**: react-hot-toast

## 📁 Project Structure

```
src/
├── api/                  # API layer with Axios
│   ├── client.ts         # Axios instance with interceptors
│   ├── auth.ts           # Authentication endpoints
│   ├── expenses.ts       # Expense CRUD endpoints
│   └── analytics.ts      # Analytics endpoints
├── components/
│   ├── charts/           # Recharts visualization components
│   ├── layout/           # Layout components (Sidebar, Navbar, etc.)
│   └── ui/               # Reusable UI components
├── constants/            # App constants and configuration
├── mocks/                # Mock data for development
├── pages/
│   ├── auth/             # Login and Signup pages
│   ├── dashboard/        # Dashboard page
│   ├── expenses/         # Expense list and form pages
│   ├── budget/           # Budget management page
│   ├── analytics/        # Analytics page
│   └── settings/         # Settings page
├── store/                # Zustand stores
│   ├── authStore.ts      # Authentication state
│   ├── expenseStore.ts   # Expense data state
│   └── appStore.ts       # App settings state
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
├── App.tsx               # Main app component with routing
├── main.tsx              # Entry point
└── index.css             # Global styles with Tailwind
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd expense-manager-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Expense Manager
```

### API Configuration

The API base URL can be configured in `src/constants/index.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 10000,
};
```

## 📝 API Integration

The frontend expects the following API endpoints:

### Authentication
- `POST /auth/signup` - Create new user
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user
- `PATCH /users/:id` - Update user (budget)

### Expenses
- `GET /expenses` - List expenses (with filters)
- `POST /expenses` - Create expense
- `GET /expenses/:id` - Get single expense
- `PATCH /expenses/:id` - Update expense
- `DELETE /expenses/:id` - Delete expense

### Analytics
- `GET /analytics/daily` - Daily spending data
- `GET /analytics/weekly` - Weekly spending data
- `GET /analytics/monthly` - Monthly spending data
- `GET /analytics/category` - Category breakdown

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Custom primary color shades
      },
      danger: {
        // Custom danger/error color shades
      }
    }
  }
}
```

### Categories

Edit `src/constants/index.ts` to modify expense categories:

```typescript
export const CATEGORIES = [
  { value: 'food', label: 'Food & Dining', icon: '🍔' },
  // Add more categories...
];
```

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript compiler check |

## 🔐 Authentication Flow

1. User enters credentials on login/signup page
2. Credentials sent to API
3. On success, JWT token stored in localStorage
4. Token attached to all subsequent API requests via Axios interceptor
5. Protected routes redirect to login if no valid token

## 📊 State Management

### Auth Store
```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email, password) => Promise<void>;
  signup: (data) => Promise<void>;
  logout: () => void;
}
```

### Expense Store
```typescript
interface ExpenseState {
  expenses: Expense[];
  loading: boolean;
  filters: ExpenseFilters;
  fetchExpenses: (filters) => Promise<void>;
  createExpense: (data) => Promise<void>;
  updateExpense: (id, data) => Promise<void>;
  deleteExpense: (id) => Promise<void>;
}
```

### App Store
```typescript
interface AppState {
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
  currency: string;
  dateFormat: string;
  toggleTheme: () => void;
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Recharts](https://recharts.org/)
- [React Hook Form](https://react-hook-form.com/)
