# Overview

This is a dental practice website for Villanova Dental Offices, built as a full-stack web application. The application serves as a professional website for a dental practice located in Villanova, PA, providing information about services, staff, and allowing patients to contact the practice through a contact form. The website features a modern, responsive design with a complete user interface showcasing dental services, team information, and patient testimonials.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Radix UI components with shadcn/ui design system for consistent, accessible components
- **Styling**: Tailwind CSS with custom dental-themed color variables and responsive design
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API endpoints for contact form submissions
- **Data Storage**: In-memory storage using a custom MemStorage class for contact submissions
- **Development Server**: Vite middleware integration for seamless development experience

## Database Configuration
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Database**: PostgreSQL setup ready (Neon Database serverless connection)
- **Schema**: Defined contact submissions table with proper TypeScript types
- **Migrations**: Drizzle Kit for database schema management

## Component Architecture
- **Design System**: Comprehensive UI component library based on Radix UI primitives
- **Layout**: Modular component structure with Header, Footer, and page-specific components
- **Responsive Design**: Mobile-first approach with custom mobile detection hooks
- **Accessibility**: Built-in accessibility features through Radix UI components

## Development Setup
- **Monorepo Structure**: Organized with client/, server/, and shared/ directories
- **Shared Types**: Common TypeScript types and schemas shared between client and server
- **Hot Reloading**: Vite HMR for fast development feedback
- **Error Handling**: Runtime error overlay for development debugging

# External Dependencies

## UI and Styling
- **Radix UI**: Complete set of accessible, unstyled UI primitives for React
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating variant-based component APIs

## Data Management
- **TanStack Query**: Server state management with caching, synchronization, and background updates
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library

## Database and Backend
- **Drizzle ORM**: Type-safe PostgreSQL ORM with excellent TypeScript integration
- **Neon Database**: Serverless PostgreSQL database platform
- **Express.js**: Web application framework for Node.js

## Development Tools
- **Vite**: Build tool and development server with optimized bundling
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Wouter**: Minimalist routing library for React applications

## Fonts and Assets
- **Google Fonts**: Inter, DM Sans, Architects Daughter, Fira Code, and Geist Mono font families
- **Unsplash**: Stock photography for dental office imagery and professional headshots