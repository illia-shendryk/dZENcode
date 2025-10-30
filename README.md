# dZENcode - Product & Arrivals Management System

A modern full-stack inventory management application with real-time synchronization, built with React 19, TypeScript, and Express.js. Features multi-user support, WebSocket communication, and server-side rendering.

## Features

### Core Functionality
- **Product Management** - Create, read, update, and delete products with category filtering
- **Arrivals Tracking** - Manage incoming shipments with automatic calculations
- **Real-time Synchronization** - WebSocket-powered live updates across all connected users
- **User Authentication** - Secure JWT-based authentication system
- **Multi-language Support** - Internationalization with English and Ukrainian translations
- **Server-Side Rendering** - Fast initial page loads with Vite SSR
- **Responsive Design** - Modern UI with sidebar navigation and adaptive layouts

### Advanced Features
- Automatic calculation of product counts and totals per arrival
- Real-time online user counter
- Category-based product filtering
- Toast notifications for user actions
- Database triggers for data consistency
- Protected routes with authentication guards
- Docker containerization support

## Technology Stack

### Frontend
- **React 19.1** - Modern React with latest features
- **TypeScript 5.9** - Type-safe development
- **Redux Toolkit 2.9** - State management
- **React Router 7.9** - Client-side routing
- **Vite 7.1** - Fast build tool with HMR
- **SCSS** - Modular styling with mixins
- **i18next** - Internationalization
- **Axios** - HTTP client
- **Lucide React** - Modern icon set
- **React Toastify** - Toast notifications

### Backend
- **Express 5.1** - Web server framework
- **WebSocket (ws)** - Real-time communication
- **Better-SQLite3** - Fast synchronous SQLite database
- **JWT** - Token-based authentication
- **tsx** - TypeScript runtime

### Development & Testing
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing
- **ESLint + Prettier** - Code quality tools
- **Docker & Docker Compose** - Containerization

## Prerequisites

- **Node.js** 18+ and npm
- **SQLite3** (included via better-sqlite3)
- **Docker** (optional, for containerized deployment)

## Quick Start

### Installation & Setup

```bash
# Clone the repository
git clone <repository-url>
cd <project-directory>

# Install dependencies, initialize database, build and start
npm run setup
```

The `setup` script will:
1. Install all npm dependencies
2. Initialize the SQLite database with schema and triggers
3. Build the client and server bundles
4. Start the development server

### Manual Setup

```bash
# Install dependencies
npm install

# Initialize database
npm run db:init

# Build the application
npm run build

# Start development server
npm run dev
```

The application will be available at `http://0.0.0.0:5173`

## Available Scripts

### Development
```bash
npm run dev          # Start development server with HMR
npm run start        # Alias for dev
npm run build        # Build client and server for production
npm run preview      # Preview production build
```

### Database
```bash
npm run db:init      # Initialize SQLite database with schema
```

### Testing
```bash
npm test             # Run tests in watch mode
npm run test:ui      # Run tests with UI
npm run test:coverage # Generate coverage report
```

### Code Quality
```bash
npm run lint         # Run ESLint
```

### Docker
```bash
npm run docker:build    # Build Docker image (no cache)
npm run docker:up       # Start containers in detached mode
npm run docker:down     # Stop and remove containers
npm run docker:dev      # Start containers with logs
npm run docker:logs     # View container logs
npm run docker:restart  # Restart containers
npm run docker:rebuild  # Full rebuild (down, build, up)
npm run docker:clean    # Remove containers, volumes, and prune
npm run docker:shell    # Access container shell
```

## Project Structure

```
.
├── src/                        # React application source
│   ├── components/            # React components
│   │   ├── auth/             # Authentication components
│   │   ├── common/           # Reusable UI components
│   │   ├── layout/           # Layout components (Header, Sidebar)
│   │   ├── misc/             # Utility components
│   │   ├── panels/           # Main content panels
│   │   ├── providers/        # Redux provider
│   │   └── screens/          # Full-page screens
│   ├── lib/                  # Core business logic
│   │   ├── api/             # API client functions
│   │   ├── data/            # Data storage operations
│   │   └── redux/           # Redux store, slices, middleware
│   ├── pages/               # Page components
│   ├── styles/              # SCSS stylesheets
│   ├── i18n/                # Internationalization
│   ├── types/               # TypeScript type definitions
│   ├── test/                # Test utilities
│   ├── App.tsx              # Main app component
│   ├── entry-client.tsx     # Client-side entry
│   └── entry-server.tsx     # Server-side entry (SSR)
├── server/                   # Backend server
│   ├── api/                 # Express routes and WebSocket
│   │   ├── routes.js        # REST API endpoints
│   │   ├── auth.js          # Authentication routes
│   │   └── broadcast.js     # WebSocket broadcast
│   ├── db/                  # Database
│   │   ├── schema.sql       # SQLite schema with triggers
│   │   ├── database.ts      # Database connection
│   │   ├── init.ts          # Database initialization
│   │   └── myProject.db     # SQLite database file
│   ├── websocket.js         # WebSocket server
│   └── start.js             # Server startup
├── dist/                     # Build output
│   ├── client/              # Client build
│   └── server/              # Server build
├── public/                   # Static assets
├── coverage/                 # Test coverage reports
├── docker-compose.yml        # Docker composition
├── Dockerfile                # Docker image config
├── vite.config.ts           # Vite configuration
├── vitest.config.ts         # Vitest configuration
├── tsconfig.json            # TypeScript config
├── eslint.config.js         # ESLint config
├── .env.example             # Environment variables template
├── server.js                # Express server setup
└── package.json             # Project metadata
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (supports `?category=` filter)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/by-arrival/:arrivalId` - Get products by arrival
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Arrivals
- `GET /api/arrivals` - Get all arrivals
- `GET /api/arrivals/:id` - Get arrival by ID
- `POST /api/arrivals` - Create new arrival
- `PUT /api/arrivals/:id` - Update arrival
- `DELETE /api/arrivals/:id` - Delete arrival (cascades to products)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout user

### Health
- `GET /api/health` - Health check endpoint

## Database Schema

### Tables

**arrivals**
- `id` - Primary key
- `name` - Arrival name
- `product_count` - Auto-calculated product count
- `date` - Arrival date
- `total` - Auto-calculated total price
- `created_at`, `updated_at` - Timestamps

**products**
- `id` - Primary key
- `name` - Product name
- `category` - Product category
- `date` - Product date
- `price` - Product price
- `arrival_id` - Foreign key to arrivals
- `created_at`, `updated_at` - Timestamps

**users**
- `id` - Primary key
- `username` - Unique username
- `password_hash` - Hashed password
- `token` - JWT token
- `token_expires` - Token expiration timestamp
- `is_online` - Online status
- `created_at`, `updated_at` - Timestamps

### Database Triggers

The database includes 8 automatic triggers:
- Auto-update timestamps on record changes
- Auto-calculate product count per arrival
- Auto-sum product prices for arrival totals
- Handle product reassignment between arrivals

## WebSocket Events

### Client → Server
- `register` - Register client connection
- `product:create` - Create product
- `product:update` - Update product
- `product:delete` - Delete product
- `arrival:create` - Create arrival
- `arrival:update` - Update arrival
- `arrival:delete` - Delete arrival

### Server → Client
- `product:created` - Product created
- `product:updated` - Product updated
- `product:deleted` - Product deleted
- `arrival:created` - Arrival created
- `arrival:updated` - Arrival updated
- `arrival:deleted` - Arrival deleted
- `users:count` - Online user count update

## Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5173
DB_NAME=myProject.db
VITE_WS_URL=ws://0.0.0.0:5173
```

See `.env.example` for a complete template.

## Docker Deployment

### Using Docker Compose

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down

# Rebuild
npm run docker:rebuild
```

The application will be available at `http://0.0.0.0:5173`

### Docker Configuration

The Docker setup includes:
- Multi-stage build for optimized image size
- Automatic database initialization
- Volume mounting for database persistence
- Environment variable configuration
- Health checks

## Testing

The project uses Vitest with React Testing Library for testing.

```bash
# Run tests in watch mode
npm test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

Test files should follow the pattern `*.test.tsx` or `*.spec.tsx`

## Redux State Structure

```typescript
{
  products: {
    items: Product[],
    loading: boolean,
    error: string | null
  },
  arrivals: {
    items: Arrival[],
    loading: boolean,
    error: string | null
  },
  ui: {
    wsConnected: boolean,
    wsError: string | null,
    onlineUsersCount: number
  }
}
```

## Authentication Flow

1. User registers/logs in via `/api/auth/register` or `/api/auth/login`
2. Server generates JWT token and stores it in database
3. Token is stored in localStorage on client
4. Protected routes check for valid token via AuthGuard
5. Token is verified on each API request
6. User status is tracked via WebSocket connection

## Development Tips

- Use Redux DevTools extension to debug state
- WebSocket connection is automatically managed by Redux middleware
- Database is reset with `npm run db:init` (destructive)
- SSR requires building both client and server bundles
- Hot Module Replacement (HMR) works in development mode
- Use `npm run lint` before committing

## Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Production build creates optimized bundles in `dist/`:
- `dist/client/` - Client-side bundle with SSR manifest
- `dist/server/` - Server-side bundle for SSR

## Troubleshooting

### Database Issues
```bash
# Reinitialize database (destroys existing data)
npm run db:init
```

### WebSocket Connection Issues
- Check `VITE_WS_URL` in `.env`
- Ensure server is running on correct port
- Check browser console for connection errors

### Build Issues
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

### Docker Issues
```bash
# Clean Docker environment
npm run docker:clean

# Rebuild from scratch
npm run docker:rebuild
```

## License

This project is private and not licensed for public use.

## Contributing

This is a private project. Contact the project owner for contribution guidelines.

## Support

For issues and questions, please contact the project maintainer.
