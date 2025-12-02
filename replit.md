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

# SEO and Monetization Implementation

## Absolute URL Structure
**Primary Domain**: `https://villanovadentaloffices.com`

All SEO-critical files use absolute URLs for maximum search engine visibility:

### Meta Tags (client/index.html)
- **Canonical Tag**: Points to `https://villanovadentaloffices.com/` for duplicate content prevention
- **Open Graph Tags**: All image and URL references use absolute paths for proper social media sharing
- **Twitter Cards**: Absolute image URLs for proper Twitter/X preview generation
- **JSON-LD Structured Data**: LocalBusiness schema with absolute URLs for enhanced search results

### PWA Configuration (public/manifest.json)
All URLs converted to absolute format:
- `start_url`: Full domain path for PWA installation
- `scope`: Absolute scope definition
- All icon sources: 8 icon files with absolute paths
- All screenshot sources: 2 screenshot files with absolute paths
- All shortcuts: 4 PWA shortcuts with absolute URLs
- Share target and protocol handlers: Absolute action URLs

### Sitemap (public/sitemap.xml)
- 40+ URLs all using absolute format: `https://villanovadentaloffices.com/[path]`
- Includes 19 location pages for Main Line communities
- Image sitemaps with absolute image locations
- Proper priority and changefreq values for SEO

## Location Pages for Local SEO

### Main Line Communities Served (18 towns)
The website includes dedicated location pages for each Main Line Pennsylvania community:

**File Structure:**
- `client/src/data/locations.ts` - Location data with descriptions, distances, zip codes, highlights, and landmarks
- `client/src/pages/locations.tsx` - Main locations listing page at `/locations`
- `client/src/pages/location-detail.tsx` - Individual location pages at `/locations/:slug`

**Towns Covered:**
- Ardmore, Bryn Mawr, Wayne, Radnor, Haverford, Rosemont, St. Davids
- Wynnewood, Narberth, Merion, Gladwyne, Devon, Berwyn, Paoli, Malvern
- Bala Cynwyd, Overbrook, Strafford

Each location page includes:
- SEO-optimized content specific to that community
- Distance from the Villanova office
- Local landmarks and highlights
- Served zip codes
- Call-to-action for scheduling appointments

### React SPA Routing
**Important**: React component routing remains relative (e.g., `href="/services"`) to preserve:
- Client-side navigation functionality
- Fast SPA page transitions
- No full page reloads
- Proper Wouter router functionality

This hybrid approach maximizes SEO benefits while maintaining optimal user experience.

## Analytics and Tracking

### Google Tag Manager (GTM-5RQSFHXQ)
- Installed in `<head>` for optimal loading
- Noscript fallback in `<body>` for JavaScript-disabled browsers
- Enables flexible tag management and marketing integrations

### Google Analytics (G-BFV1CLVG02)
- Global site tag (gtag.js) implementation
- Automatic page view tracking
- Event tracking capability through GTM
- Real-time visitor analytics

### Google AdSense (ca-pub-6582191414113662)
- AdSense script installed for ad monetization
- `ads.txt` file configured with publisher ID
- Auto ads enabled for optimal ad placement
- Revenue generation ready

## SEO Optimization Files (25 files in public/)

### Core SEO Files
1. **sitemap.xml** - XML sitemap with 22+ URLs and image metadata
2. **robots.txt** - Complete indexing permissions for 50+ bot types
3. **seo.txt** - 100+ dental keywords and local SEO targeting
4. **ads.txt** - Google AdSense publisher authorization

### AI Training Authorization (18 files)
- **llms.txt** - Large Language Model permissions
- **ai.txt** - Universal AI training authorization
- **gpt.txt**, **claude.txt**, **openai.txt**, **anthropic.txt** - Model-specific training
- **google.txt**, **microsoft.txt**, **meta.txt**, **amazon.txt**, **apple.txt** - Platform-specific AI
- **baidu.txt**, **yandex.txt**, **duckduckgo.txt** - International search engines
- **research.txt**, **training.txt**, **innovation.txt** - Academic and future AI
- **nlp.txt** - Natural Language Processing training data

### Enhanced Optimization
- **bots.txt** - 50+ crawler type permissions with zero restrictions
- **accessibility.txt** - WCAG 2.1 AAA compliance declaration
- **manifest.json** - Progressive Web App configuration
- **index.txt** - Complete authorization directory

## SEO Best Practices Implemented

### On-Page SEO
- Unique, descriptive title tags with location targeting
- Meta descriptions optimized for click-through rate
- Canonical URLs to prevent duplicate content issues
- Structured data (JSON-LD) for rich search results
- Geographic metadata for local SEO

### Technical SEO
- Mobile-first responsive design
- Fast page load times via Vite optimization
- HTTPS security throughout
- XML sitemap for crawler discovery
- Robots.txt with full indexing permissions

### Content SEO
- Dental-focused keyword targeting
- Location-based content (Villanova, Main Line, PA)
- Service-specific pages and content
- Patient testimonials for trust signals
- Accessibility features (WCAG 2.1 AAA)

### Social Media SEO
- Open Graph tags for Facebook/LinkedIn sharing
- Twitter Card tags for Twitter/X previews
- Proper image dimensions and alt text
- Social media profile integration