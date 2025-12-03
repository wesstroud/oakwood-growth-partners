# Oakwood Growth Partners Website

## Overview

This is a single-page marketing website for Oakwood Growth Partners, an independent SMB investment and growth firm. The application is built as a React SPA with an Express backend, using PostgreSQL (via Neon) for data persistence. The site serves as a digital presence to communicate the firm's value proposition to business owners exploring succession options, growth partnerships, and capital solutions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Bundling**
- React 18 with TypeScript in SPA mode
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- React Query (@tanstack/react-query) for server state management

**UI Component System**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS v4 for styling (using the new CSS-based configuration)
- Custom design system with brand colors (deep green primary, warm neutral accents)
- Framer Motion for animations and transitions
- Two custom fonts: Inter for body text, Plus Jakarta Sans for headings

**Page Structure**
- Single-page layout with smooth scrolling navigation
- Component-based sections: Hero, OurStory, WhyOakwood, HowWeHelp, Succession, Capital, Founder, Contact
- Fixed navbar with transparency on scroll
- Responsive design with mobile-first approach

**Forms & Interactions**
- Contact section integrates Calendly widget for scheduling
- Form validation using React Hook Form with Zod schemas
- Toast notifications for user feedback

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- HTTP server using Node's native `http` module
- Middleware: JSON body parsing with raw body preservation, URL encoding

**API Design**
- RESTful endpoint: POST `/api/contact` for contact form submissions
- Error handling with Zod validation and structured error responses
- Request logging with timestamps and duration tracking

**Development vs Production**
- Development: Vite middleware integration for HMR and module transformation
- Production: Static file serving from pre-built `dist/public` directory
- SPA fallback routing to `index.html` for client-side routes

**Build Process**
- Custom build script using esbuild for server bundling
- Selective dependency bundling (allowlist approach) to reduce cold start times
- Client builds handled by Vite with output to `dist/public`

### Data Storage

**Database**
- PostgreSQL hosted on Neon (serverless Postgres)
- Drizzle ORM for type-safe database operations
- Connection pooling via `@neondatabase/serverless`

**Schema Design**
- `users` table: Basic user authentication structure (id, username, password)
- `contact_submissions` table: Stores form submissions (name, email, phone, company, role, message, timestamp)
- Schema defined in TypeScript with Drizzle's table definitions
- Zod schemas generated from Drizzle schemas for validation consistency

**Data Access Layer**
- Storage interface (`IStorage`) for abstraction
- `DatabaseStorage` implementation with methods: getUser, getUserByUsername, createUser, createContactSubmission
- Separation of database logic from HTTP handlers

### External Dependencies

**Third-Party Services**
- **Neon Database**: Serverless PostgreSQL hosting (required via DATABASE_URL environment variable)
- **Calendly**: Embedded scheduling widget for contact/meeting booking
- **AWS S3**: Image hosting (oakwoodgrowthpartners.s3.us-east-2.amazonaws.com, wesstroud.s3.us-east-2.amazonaws.com)

**Development Tools (Replit-specific)**
- `@replit/vite-plugin-runtime-error-modal`: Development error overlay
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development banner (only in dev on Replit)
- Custom `metaImagesPlugin`: Updates OpenGraph image URLs based on Replit deployment domain

**Key NPM Packages**
- UI: @radix-ui/* components, lucide-react icons
- Forms: react-hook-form, @hookform/resolvers
- Database: drizzle-orm, drizzle-zod, @neondatabase/serverless
- Utilities: zod, date-fns, nanoid, clsx, class-variance-authority

**Authentication & Sessions** (scaffolded but not actively used)
- Passport.js with local strategy
- Express sessions with PostgreSQL storage (connect-pg-simple)
- Session storage configured but no active authentication flows in current routes