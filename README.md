# SPA POC Frontend
backend repo -> https://github.com/EvaRusinova/spa-poc-backend

React-based single-page application for the SPA POC project.

## Prerequisites

### For Local Development
- Node.js 18+ or 20+
- npm 9+ or yarn

### For Docker
- Docker
- Docker Compose

## Running the Application

### Option 1: Local Development (Recommended for development)

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm start
```

The application will start on `http://localhost:3000`

**Features:**
- Hot reload enabled
- API calls automatically proxied to `http://localhost:8080`
- Material-UI components
- Redux state management
- AG Grid for data tables

### Option 2: Docker (Standalone)

```bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d

# Stop
docker-compose down

# View logs
docker-compose logs -f
```

The application will start on `http://localhost:3000`

**Note:** When running standalone with Docker, make sure the backend is also running at `http://localhost:8080`

## Building for Production

```bash
# Create optimized production build
npm run build

# The build folder will contain the production-ready files
```

## API Configuration

The frontend connects to the backend API at `http://localhost:8080`.

**Local Development:** API proxy is configured in `package.json`:
```json
"proxy": "http://localhost:8080"
```

**Production/Docker:** API URL is configured via environment variables in `.env.production`

## Project Structure

```
spa-poc-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── store/          # Redux store
│   ├── api/            # API client
│   ├── types/          # TypeScript types
│   ├── utils/          # Utility functions
│   ├── App.tsx         # Main app component
│   └── index.tsx       # Entry point
├── Dockerfile
├── docker-compose.yml
├── nginx.conf          # Nginx config for Docker
└── package.json
```

## Technology Stack

- **Framework:** React 18 with TypeScript
- **UI Library:** Material-UI (MUI)
- **State Management:** Redux Toolkit
- **Data Grid:** AG Grid
- **Build Tool:** Create React App
- **Web Server (Docker):** Nginx

## Available Scripts

### `npm start`
Runs the app in development mode with hot reload.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder.
