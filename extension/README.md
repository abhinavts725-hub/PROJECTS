# Extension Frontend

A modern, responsive React + TypeScript single-page application (SPA) built with Vite, featuring a comprehensive news aggregation and AI-powered search platform.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Build & Deployment](#build--deployment)
- [Architecture](#architecture)
- [Component Guide](#component-guide)
- [Hooks & Utilities](#hooks--utilities)
- [State Management](#state-management)
- [Styling](#styling)
- [Testing](#testing)
- [Performance Optimization](#performance-optimization)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## 🎯 Overview

**Extension** is a full-featured frontend for a news aggregation platform that integrates AI-powered search, trending analysis, and real-time weather data. The application provides users with a seamless interface to discover, search, and interact with curated news content while leveraging machine learning for intelligent recommendations.

### Key Capabilities

- **User Authentication**: Secure login/signup with JWT tokens
- **News Discovery**: Browse paginated news feed with category filtering
- **Smart Search**: AI-enhanced full-text search with relevance ranking
- **Trending Topics**: Real-time trending analysis
- **Weather Integration**: Location-based weather data
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark Mode**: Theme switching with persistent preferences
- **Experimental Features**: Labs section for testing new features

---

## ✨ Features

### 1. Authentication System

- User registration with validation
- Secure login with JWT token management
- Persistent authentication (localStorage/sessionStorage)
- Protected routes and API endpoints
- Session timeout handling

### 2. News Management

- **Newsgrid.tsx**: Primary news feed with pagination
- Category-based filtering
- Article preview cards with metadata
- Save/bookmark articles
- Share functionality
- Read more with external links

### 3. Search & Discovery

- **Search.tsx**: Full-text search interface
- AI-powered result ranking
- Query suggestions
- Filter by date, category, source
- Search history

### 4. Trending & Analytics

- **Trend.tsx**: Real-time trending topics
- Visualization with chart components
- Trend history and predictions
- Topic deep-dive

### 5. Weather Integration

- **Weather.tsx**: Current weather display
- Location-based forecast
- Weather alerts
- Integration with external API

### 6. User Experience

- **Dark/Light Mode**: Theme persistence
- Responsive sidebar navigation
- Mobile-friendly drawer menus
- Scroll-to-top button
- Loading states and skeletons
- Error boundaries and fallbacks

---

## 🛠 Technology Stack

### Core Framework

- **React 18+** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **React Router** - Client-side routing

### Styling & UI

- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality component library
- **Radix UI** - Headless component primitives
- **Class Variance Authority (CVA)** - Type-safe style composition

### HTTP & State

- **Axios** - HTTP client with interceptors
- **React Context API** - Global state (theme, auth)
- **useState/useReducer** - Local component state

### Development Tools

- **ESLint** - Code quality linting
- **Prettier** - Code formatting
- **TypeScript ESLint** - TS-specific linting
- **Vite Plugins** - React, TypeScript, TSConfig paths

### Testing (Optional Setup)

- **Vitest** - Unit test framework
- **React Testing Library** - Component testing

---

## 📁 Project Structure

```
Frontend/
├── public/                          # Static assets
│   ├── favicon.ico
│   └── manifest.json               # PWA manifest
│
├── src/
│   ├── components/
│   │   ├── pages/                  # Page-level components
│   │   │   ├── Login.tsx           # User authentication page
│   │   │   ├── Signup.tsx          # User registration page
│   │   │   ├── Layout.tsx          # Main layout wrapper
│   │   │   ├── Newsgrid.tsx        # Primary news feed
│   │   │   ├── Search.tsx          # Full-text search interface
│   │   │   ├── Trend.tsx           # Trending topics display
│   │   │   ├── Weather.tsx         # Weather integration
│   │   │   ├── Labs.tsx            # Experimental features
│   │   │   ├── Onboard.tsx         # First-time user onboarding
│   │   │   ├── History.tsx         # Search/view history
│   │   │   └── LabNews.tsx         # Lab-specific news
│   │   │
│   │   ├── ui/                     # Reusable UI components (40+)
│   │   │   ├── Forms: button.tsx, input.tsx, textarea.tsx, select.tsx
│   │   │   ├── Layout: card.tsx, sidebar.tsx, drawer.tsx, sheet.tsx
│   │   │   ├── Feedback: dialog.tsx, alert.tsx, popover.tsx, tooltip.tsx
│   │   │   ├── Data: table.tsx, pagination.tsx, carousel.tsx
│   │   │   ├── Navigation: breadcrumb.tsx, tabs.tsx, navigation-menu.tsx
│   │   │   └── Primitives: accordion.tsx, collapsible.tsx, toggle.tsx
│   │   │
│   │   ├── app-sidebar.tsx         # Main sidebar navigation
│   │   ├── login-form.tsx          # Login form component
│   │   ├── signup-form.tsx         # Signup form component
│   │   ├── nav-main.tsx            # Main navigation menu
│   │   ├── nav-projects.tsx        # Projects navigation
│   │   ├── nav-user.tsx            # User profile menu
│   │   ├── team-switcher.tsx       # Team/workspace selector
│   │   ├── theme-provider.tsx      # Theme context provider
│   │   ├── mode-toggle.tsx         # Dark/light mode toggle
│   │   ├── text-shimmer.tsx        # Animation component
│   │   └── ScrollTopButton.tsx     # Scroll-to-top utility
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── use-axios.ts            # HTTP client hook
│   │   │   ├── GET requests
│   │   │   ├── POST requests
│   │   │   ├── Error handling
│   │   │   └── Token management
│   │   └── use-mobile.ts           # Responsive breakpoint detection
│   │
│   ├── lib/                        # Utility functions
│   │   └── utils.ts                # cn() - Tailwind class merger
│   │
│   ├── main.tsx                    # React entry point
│   ├── index.css                   # Global styles
│   ├── global.d.ts                 # TypeScript type definitions
│
├── public/
│   └── manifest.json               # PWA configuration
│
├── Configuration Files
│   ├── vite.config.ts              # Vite build configuration
│   ├── tsconfig.json               # TypeScript compiler options
│   ├── tsconfig.app.json           # App-specific TS config
│   ├── tsconfig.node.json          # Build tool TS config
│   ├── eslint.config.js            # ESLint rules
│   ├── components.json             # shadcn/ui configuration
│   └── index.html                  # HTML template
│
├── package.json                    # Dependencies & scripts
├── .gitignore                      # Git ignore rules
└── README.md                       # This file
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: 16.x or higher
- **npm**: 8.x or higher (or yarn/pnpm)
- **Backend Server**: Running on `http://localhost:5000` (configurable)

### Installation

1. **Clone the repository**

   ```bash
   cd d:\Codes\Extension\Frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file in the root:

   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_APP_NAME=Extension
   VITE_APP_VERSION=1.0.0
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5173` (Vite default port)

### Available Scripts

```bash
# Development
npm run dev          # Start Vite dev server with HMR

# Building
npm run build        # Build for production
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run type-check   # Check TypeScript types

# Testing
npm run test         # Run Vitest (if configured)
npm run test:watch   # Watch mode testing
```

---

## 💻 Development

### Running Locally

```bash
# Terminal 1: Start Backend
cd d:\Codes\Extension\Backend
npm run dev

# Terminal 2: Start Frontend
cd d:\Codes\Extension\Frontend
npm run dev
```

Both should be running on separate ports (Backend: 5000, Frontend: 5173).

### Hot Module Replacement (HMR)

Vite provides automatic HMR. Changes to:

- `.tsx` files: Instant component reload
- `.css` files: Instant style injection
- `.ts` files: Page reload if hooks/utils change

### Debugging

#### Browser DevTools

- Open Chrome DevTools (F12)
- React DevTools extension recommended
- Use Breakpoints in Sources tab

#### Console Logging

```tsx
// In components
console.log("Debug:", variableName);

// HTTP requests
// Logged automatically by use-axios.ts
```

#### Environment Variables

```tsx
// Access in code
const apiUrl = import.meta.env.VITE_API_BASE_URL;
console.log("API:", apiUrl);
```

---

## 🏗 Build & Deployment

### Production Build

```bash
npm run build
```

Output goes to `dist/` folder with:

- Minified & optimized JavaScript
- CSS bundling with Tailwind purging
- Asset optimization (images, fonts)
- Source maps (optional)

### Preview Build Locally

```bash
npm run preview
```

Serves the production build on `http://localhost:4173`

### Deployment Options

#### 1. Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

#### 2. Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

#### 3. Self-Hosted (nginx)

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/extension/dist;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### 4. Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 🎨 Architecture

### Component Hierarchy

```
App (main.tsx)
├── ThemeProvider (theme-provider.tsx)
│   └── Layout (Layout.tsx)
│       ├── AppSidebar (app-sidebar.tsx)
│       │   ├── TeamSwitcher
│       │   ├── NavMain
│       │   ├── NavProjects
│       │   └── NavUser
│       ├── ModeToggle
│       └── Routes
│           ├── Login
│           ├── Signup
│           ├── Newsgrid
│           ├── Search
│           ├── Trend
│           ├── Weather
│           ├── Labs
│           ├── Onboard
│           ├── History
│           └── LabNews
```

### Data Flow

```
User Interaction
       ↓
Page Component (useState/useReducer)
       ↓
use-axios Hook (HTTP Request)
       ↓
Backend API (/api/news, /api/search, etc.)
       ↓
Response Processing
       ↓
State Update & Re-render
       ↓
UI Display
```

### Authentication Flow

```
Login/Signup Form
       ↓
use-axios → POST /api/auth/login
       ↓
Receive JWT Token
       ↓
Store in localStorage/sessionStorage
       ↓
Attach to Authorization Header (use-axios)
       ↓
Protected Routes Accessible
```

---

## 📦 Component Guide

### Page Components

#### **Login.tsx**

- User authentication interface
- Calls `login-form.tsx` for form logic
- Validates credentials via `use-axios`
- Redirects to Newsgrid on success

#### **Signup.tsx**

- User registration interface
- Form validation (email, password strength)
- POST request to `/api/auth/signup`
- Auto-redirect to Login on success

#### **Layout.tsx**

- Main shell wrapping all pages
- Provides sidebar, header, footer
- Theme context provider
- Route outlet for page content

#### **Newsgrid.tsx**

- Primary news feed display
- Pagination support
- Category filtering
- Renders article cards via `card.tsx`
- Responsive grid layout

#### **Search.tsx**

- Search bar interface
- Query submission
- Results display with AI ranking
- Filters: date, category, source

#### **Trend.tsx**

- Trending topics visualization
- Chart components for analytics
- Trend history
- Topic exploration

#### **Weather.tsx**

- Current weather display
- Location-based forecast
- Weather alerts
- Card-based layout

#### **Labs.tsx**

- Experimental features showcase
- Tab-based feature navigation
- Testing new functionality

---

## 🪝 Hooks & Utilities

### **use-axios.ts**

Custom hook for HTTP client management.

```tsx
import { useAxios } from "@/hooks/use-axios";

// In component
const { data, loading, error, request } = useAxios();

// GET request
useEffect(() => {
  request({
    method: "GET",
    url: "/news",
    params: { page: 1, limit: 10 },
  });
}, []);

// POST request
const login = async (email, password) => {
  await request({
    method: "POST",
    url: "/auth/login",
    data: { email, password },
  });
};

// Handle responses
if (loading) return <Spinner />;
if (error) return <Alert variant="destructive">{error}</Alert>;
return <div>{data}</div>;
```

### **use-mobile.ts**

Responsive breakpoint detection.

```tsx
import { useIsMobile } from "@/hooks/use-mobile";

export function MyComponent() {
  const isMobile = useIsMobile();

  return <div>{isMobile ? <MobileLayout /> : <DesktopLayout />}</div>;
}
```

### **lib/utils.ts - cn()**

Tailwind class merging utility.

```tsx
import { cn } from "@/lib/utils";

// Merge classes
<button
  className={cn(
    "px-4 py-2 rounded",
    isActive && "bg-blue-500",
    disabled && "opacity-50"
  )}
>
  Click me
</button>;

// With variants
const buttonClasses = cn("base-class", {
  "primary-class": variant === "primary",
  "secondary-class": variant === "secondary",
});
```

---

## 🎭 State Management

### Global State (React Context)

#### Theme Provider

```tsx
// In components
import { useTheme } from "@/components/theme-provider";

export function MyComponent() {
  const { theme, setTheme } = useTheme();

  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      Toggle Theme
    </button>
  );
}
```

### Local Component State

```tsx
// Use useState for component-level state
const [filter, setFilter] = useState("all");
const [sortBy, setSortBy] = useState("date");

// Use useReducer for complex state logic
const [state, dispatch] = useReducer(reducer, initialState);
```

### Lifting State Up

When multiple components need shared state:

```tsx
// Layout.tsx manages auth state
const [user, setUser] = useState(null);

// Pass down to children
<Newsgrid user={user} />
<Search user={user} />
```

---

## 🎨 Styling

### Tailwind CSS

All styling uses Tailwind utility classes:

```tsx
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
  <span className="text-lg font-semibold">Title</span>
  <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
    Action
  </button>
</div>
```

### Dark Mode

Automatically supported via `theme-provider.tsx`:

```tsx
// Styles adapt to dark/light mode
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
  Content
</div>
```

### Component Variants

Using `shadcn/ui` components with variants:

```tsx
import { Button } from '@/components/ui/button';

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
```

---

## 🧪 Testing

### Unit Tests (Vitest)

If configured, run:

```bash
npm run test
npm run test:watch
```

Example test:

```tsx
// hooks/__tests__/use-axios.test.ts
import { renderHook, act } from "@testing-library/react";
import { useAxios } from "../use-axios";

describe("useAxios", () => {
  it("should fetch data successfully", async () => {
    const { result } = renderHook(() => useAxios());

    act(() => {
      result.current.request({
        method: "GET",
        url: "/news",
      });
    });

    expect(result.current.data).toBeDefined();
  });
});
```

### Component Tests

```tsx
// components/__tests__/button.test.tsx
import { render, screen } from "@testing-library/react";
import { Button } from "../ui/button";

describe("Button", () => {
  it("renders with text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });
});
```

---

## ⚡ Performance Optimization

### 1. Code Splitting

Vite automatically code-splits at route boundaries via React Router.

### 2. Lazy Loading

```tsx
import { lazy, Suspense } from "react";

const Newsgrid = lazy(() => import("./pages/Newsgrid"));

<Suspense fallback={<Spinner />}>
  <Newsgrid />
</Suspense>;
```

### 3. Memoization

```tsx
import { memo } from "react";

const ArticleCard = memo(({ article }) => <Card>{article.title}</Card>);

export default ArticleCard;
```

### 4. useCallback for Functions

```tsx
const handleSearch = useCallback(
  (query) => {
    request({ method: "GET", url: "/search", params: { q: query } });
  },
  [request]
);
```

### 5. Image Optimization

Use responsive images:

```tsx
<img src="image.jpg" alt="Article" loading="lazy" className="w-full h-auto" />
```

### 6. Bundle Analysis

```bash
npm install -g vite-plugin-visualizer
# Add to vite.config.ts, then build and view
```

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5173
kill -9 <PID>
```

### Node Modules Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm cache clean --force
```

### API Connection Failed

- Verify backend is running on correct port (5000)
- Check `VITE_API_BASE_URL` in `.env.local`
- Ensure CORS is enabled in backend
- Check browser console for actual error

### TypeScript Errors

```bash
# Check types
npm run type-check

# Rebuild TypeScript
rm -rf dist
npm run build
```

### Styling Issues

- Verify Tailwind CSS is processing files
- Check `tailwind.config.js` content paths
- Clear Tailwind cache: `npx tailwindcss --purge`

---

## 📝 Contributing

### Code Style

1. **Format code**

   ```bash
   npm run format
   ```

2. **Lint before committing**

   ```bash
   npm run lint
   ```

3. **Follow naming conventions**
   - Components: PascalCase (`UserCard.tsx`)
   - Hooks: camelCase with "use" prefix (`useAxios.ts`)
   - Utils: camelCase (`mergeClasses.ts`)

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Commit with message
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

### Commit Message Format

```
feat: add new search filter
fix: resolve authentication bug
refactor: simplify component logic
docs: update README
style: fix lint issues
test: add unit tests for utils
```

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Guide](https://vitejs.dev/guide)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [React Router](https://reactrouter.com)

---

## 📄 License

This project is part of the Extension platform. See LICENSE file for details.

---

## 🤝 Support

For issues or questions:

1. Check existing issues on GitHub
2. Review troubleshooting section above
3. Contact the development team

---

**Last Updated**: November 26, 2025  
**Version**: 1.0.0  
**Maintainer**: Extension Team
