# Video Streaming Application with JW Player 8

## Overview

This is a full-stack video streaming application built with React, Express, and JW Player 8. The application provides two main functionalities: streaming videos directly in the browser with an optimized player interface, and downloading videos with streaming support and range requests. The frontend uses a modern UI built with shadcn/ui components and Tailwind CSS, while the backend handles video proxy/download requests through Express.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React with TypeScript
- **Build Tool:** Vite for fast development and optimized production builds
- **Routing:** Wouter for lightweight client-side routing
- **State Management:** TanStack Query (React Query) for server state management
- **UI Framework:** shadcn/ui components built on Radix UI primitives
- **Styling:** Tailwind CSS with custom theming (dark mode with red accent colors)

**Key Design Decisions:**
- Component-based architecture with reusable UI components from shadcn/ui
- Client-side routing with `/Play/*` for streaming and `/Down/*` for downloads
- Dynamic JW Player 8 loading from CDN to avoid bundling large video player libraries
- Custom video player configuration with 10-second skip controls and red theme
- Path aliases (`@/`, `@shared/`, `@assets/`) for clean imports

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js for REST API
- **Development:** tsx for TypeScript execution in development
- **Build:** esbuild for production bundling

**Key Design Decisions:**
- Video streaming proxy endpoint (`/api/download`) that handles range requests for seekable playback
- Request/response logging middleware for API monitoring
- Raw body capture for potential webhook/payment integrations
- Vite integration in development mode with HMR support
- Static file serving for production builds

**Architecture Pattern:**
- The backend acts as a proxy/gateway for video content, allowing the frontend to request videos through the application rather than directly from source
- Supports HTTP range requests (206 Partial Content) for video seeking and progressive download
- Separates API routes from static asset serving

### Data Storage

**Database:**
- PostgreSQL via Neon Database serverless driver
- Drizzle ORM for type-safe database operations
- Schema management with Drizzle Kit for migrations

**Current Schema:**
- Users table with id (UUID), username (unique), and password fields
- Session storage using `connect-pg-simple` for PostgreSQL-backed sessions

**Design Decision:**
- In-memory storage implementation (`MemStorage`) is currently active for development
- Database infrastructure is configured but not actively used in current implementation
- Prepared for easy migration to PostgreSQL when persistent storage is needed

### External Dependencies

**Third-Party Services:**
- **JW Player 8:** Video player loaded from CDN (`https://cdn.jwplayer.com/libraries/jwplayer-8.min.js`)
  - Custom configuration with red theme and 10-second skip controls
  - Loaded dynamically to reduce bundle size
  
- **Neon Database:** Serverless PostgreSQL provider
  - Configured via `DATABASE_URL` environment variable
  - Uses `@neondatabase/serverless` driver for edge-compatible connections

**UI Libraries:**
- **Radix UI:** Headless UI primitives for accessible components
  - 30+ component primitives (dialog, dropdown, popover, etc.)
  - Full keyboard navigation and ARIA compliance
  
- **Tailwind CSS:** Utility-first CSS framework
  - Custom design system with CSS variables
  - Dark mode support with class-based toggling

**Development Tools:**
- **Replit-specific plugins:** Cartographer and dev banner for Replit environment
- **Runtime error overlay:** Development error handling
- **React Query DevTools:** Implicit through TanStack Query setup

**Build & Development:**
- **TypeScript:** Full type safety across frontend and backend
- **Vite:** Fast development server with HMR
- **esbuild:** Production bundling for server code
- **Drizzle Kit:** Database schema management and migrations