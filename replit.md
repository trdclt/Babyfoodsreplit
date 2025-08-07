# Overview

This is a full-stack web application for "Baby Foods" (originally "Comidinhas do Bebê"), an international recipe platform offering 100+ nutritious recipes for babies aged 6-12 months. The application features a modern React frontend with TypeScript, shadcn/ui components, and a Node.js Express backend with PostgreSQL database integration using Drizzle ORM. The site is fully responsive for mobile and desktop devices and available in English.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **UI Framework**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom color scheme (coral, beige, warm-gray, teal)
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

## Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix
- **Development**: TSX for running TypeScript directly in development
- **Build**: ESBuild for production bundling

## Data Storage
- **Database**: PostgreSQL with Neon serverless driver (@neondatabase/serverless)
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple
- **Schema Location**: Shared schema definition in `/shared/schema.ts`

## Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL backing store
- **User Schema**: Basic user model with username/password authentication
- **Storage Interface**: Abstracted storage layer with in-memory fallback for development

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Comprehensive shadcn/ui component library including forms, dialogs, charts, and navigation
- **Icons**: Lucide React for consistent iconography
- **Development Tools**: Replit-specific plugins for development environment integration
- **Build Tools**: Vite for frontend bundling, ESBuild for backend compilation
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer

## Key Design Decisions
- **Monorepo Structure**: Client, server, and shared code in single repository
- **Type Safety**: Full TypeScript coverage across frontend, backend, and database schemas
- **Component Architecture**: shadcn/ui provides consistent, accessible components
- **Database Strategy**: Drizzle ORM chosen for type safety and PostgreSQL compatibility
- **Development Experience**: Hot reload with Vite, runtime error overlays, and Replit integration
- **Portuguese Localization**: Application configured for Brazilian Portuguese market with appropriate meta tags and content

## Deployment Configuration
- **Build Output**: Vite builds frontend to `dist/public/`, backend builds to `dist/`
- **Deployment Expectation**: Static deployment expects files in `dist/` root directory
- **Solution**: `deploy-fix.sh` script copies frontend files from `dist/public/` to `dist/` for proper deployment
- **Usage**: Run `./deploy-fix.sh` instead of `npm run build` for deployment builds