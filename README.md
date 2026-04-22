# Smart Review Dashboard (Signal Board)

A **production-ready** React application for managing and triaging incoming signals (customer feedback, monitoring alerts, support tickets). Features full CRUD operations, advanced filtering, real-time search, and a polished user experience with accessibility, dark mode, and persistent preferences.

## Project Overview

This dashboard presents a **responsive card grid** of review items with comprehensive management capabilities. Users can create, read, update, and delete items through an intuitive interface. The app supports **real-time search**, **multi-criteria filtering** (including owner and tags), **sortable views**, and opens a **detailed side panel** with actions and AI-assisted insights. All user preferences and data are persisted in `localStorage`.

Built as an enhanced **Signal Board**-style dashboard: fast to scan, keyboard-friendly, resilient to errors, and featuring modern UX patterns like skeleton loading, toast notifications, and reduced motion support.

## Features Implemented

### Core Functionality
- **Full CRUD Operations**: Create, read, update, and delete review items with modal forms
- **localStorage Persistence**: Data persists across browser sessions with seeded fixture data
- **Mock API Service**: Simulated backend with configurable delays (500ms) and failure rates (10%)
- **Global Error Handling**: Comprehensive error states with retry mechanisms
- **Loading States**: Skeleton screens during data operations

### Data & Display
- **Fixture Data**: `public/data/review-items.json` (35+ items) with realistic sources, owners, scores, and metadata
- **Card Grid**: Responsive layout with priority badges, status indicators, and truncated content
- **Detail Panel**: Slide-in sidebar with full item details, metadata, and action buttons
- **Empty States**: Context-aware messages for no results, errors, or empty data

### Filtering & Search
- **Real-time Search**: Instant filtering by title and summary with keyboard shortcut (⌘K/Ctrl+K)
- **Advanced Filters**:
  - Status (All/Pending/Reviewed)
  - Priority (All/High/Medium/Low)
  - Source (Slack, Email, Support, Monitoring, User Report)
  - **Owner** (dynamic from data, including "Unassigned")
  - **Tags** (multi-select with dynamic options)
- **Sorting**: Date (newest first), Priority (high first), Score (descending)
- **Clickable Metadata**: Click owner/tags in cards or detail panel to filter

### User Experience
- **Density Toggle**: Switch between comfortable and compact view modes
- **Dark Mode**: Theme toggle with persistence and system preference detection
- **Toast Notifications**: Success/error feedback for all actions
- **Modal Forms**: Create and edit items with validation and keyboard navigation
- **Keyboard Accessibility**: Full keyboard navigation, focus management, and shortcuts
- **Focus Trap**: Proper focus containment in modals and panels
- **Reduced Motion**: Respects `prefers-reduced-motion` for animations

### AI Features
- **AI-Generated Summaries**: Extractive summaries from item content
- **AI Priority Suggestions**: Keyword-based priority recommendations
- **Smart Defaults**: Intelligent form pre-filling and suggestions

### Technical Features
- **Accessibility**: WCAG-compliant with proper ARIA labels, semantic HTML, and screen reader support
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Error Boundaries**: Graceful error handling and recovery
- **Performance**: Optimized rendering with React 19 features
- **Testing**: Comprehensive unit and integration tests with Vitest

## Tech Stack

- **Frontend**: React 19 with Vite 8 (fast HMR, ES modules)
- **Styling**: Tailwind CSS 4 with custom design system
- **State Management**: React Context API with custom hooks
- **Animations**: Framer Motion (user preference aware)
- **Persistence**: Browser localStorage with JSON serialization
- **Testing**: Vitest + React Testing Library
- **Build**: Vite with TypeScript-like JSDoc and ESLint
- **Icons**: Heroicons (accessible SVG icons)

## Architecture

### Data Layer
- **`src/services/reviewService.ts`**: CRUD operations with localStorage persistence
- **`src/api/reviewsApi.ts`**: Legacy mock API (still available for comparison)
- **Persistence**: `review_items_v1` key with automatic seeding from JSON fixture

### State Management
- **`src/context/ReviewQueueContext.jsx`**: Central state with all business logic
- **Custom Hooks**: `useReviewQueue` for component access
- **Preferences**: Theme, filters, density, and search state persistence

### Component Structure
- **`src/pages/DashboardPage.jsx`**: Main application layout
- **`src/components/`**: Modular, reusable components
  - `FiltersBar.jsx`: Advanced filtering controls
  - `ReviewGrid.jsx`: Card layout with empty states
  - `ReviewCard.jsx`: Individual item display
  - `DetailPanel.jsx`: Side panel with actions
  - `CreateReviewModal.jsx`: Form modal for CRUD
  - `DensityToggle.jsx`: View mode switcher
  - Various utility components (Skeleton, ErrorState, etc.)

### Utilities
- **`src/utils/filters.js`**: Search and filter logic
- **`src/utils/storage.js`**: localStorage helpers with error handling
- **`src/utils/ai.js`**: AI feature implementations
- **`src/hooks/`**: Custom React hooks for focus, media queries, etc.

## How to Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open the URL shown (typically `http://localhost:5173` or next available port).

```bash
# Production build
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Run tests once (CI mode)
npm run test:run

# Lint code
npm run lint

# Regenerate fixture data (optional)
npm run generate:fixture
```

## User Workflow

1. **Browse**: View paginated cards with current filters applied
2. **Search**: Type in search bar or press ⌘K/Ctrl+K to focus
3. **Filter**: Use dropdowns for status, priority, source, owner, tags
4. **Sort**: Choose sorting criteria from the sort dropdown
5. **Create**: Click "Create Review" button to open modal form
6. **Edit**: Select item → click "Edit" in detail panel
7. **Delete**: Select item → click "Delete" → confirm action
8. **Customize**: Toggle density, theme, and other preferences
9. **Navigate**: Use keyboard for full accessibility

## Tradeoffs & Design Decisions

- **localStorage Backend**: Chosen over mock API for full CRUD demo; simulates real persistence while remaining frontend-only
- **No Authentication**: Focus on dashboard UX patterns rather than auth flows
- **AI Features**: Heuristic-based (keyword extraction) rather than real ML; clearly labeled as demos
- **Error Simulation**: 10% random failures demonstrate error UI; retries typically succeed
- **Session-Only Actions**: Some features (notes, snooze) not persisted to keep focus on core CRUD
- **Fixture Data**: Static JSON with realistic variety; `generate:fixture` script available for customization
- **No Pagination**: All items loaded for simplicity; real app would implement virtual scrolling
- **Browser-Only**: No SSR or PWA features; focused on modern browser capabilities

## Development Notes

- **React 19**: Uses latest features like improved concurrent rendering
- **Vite 8**: Fast development with native ES modules
- **Tailwind 4**: Utility-first CSS with custom design tokens
- **TypeScript-Style**: JSDoc comments provide type safety without compilation overhead
- **Testing**: Vitest for fast unit tests; integration tests for critical flows
- **Accessibility**: Built-in from start with proper semantic HTML and ARIA
- **Performance**: Optimized with React.memo, useMemo, and efficient re-renders

## Future Enhancements

- Real backend API integration
- User authentication and permissions
- Advanced AI features with actual ML models
- Bulk operations and advanced filtering
- Export/import functionality
- Real-time notifications
- Advanced search with filters
- Audit logging and history
- Mobile native app companion


