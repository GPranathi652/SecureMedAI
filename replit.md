# SecureMed - Privacy-Preserving Healthcare AI

## Overview

SecureMed is a full-stack privacy-first healthcare AI application that provides secure patient triage assessments. The system allows patients to input symptoms and vital signs, which are then processed by a machine learning model to generate risk scores (low/medium/high) while maintaining strict privacy guarantees through AES-256 encryption, differential privacy, and optional homomorphic encryption demonstrations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized production builds
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and caching, React Hook Form for form validation
- **Routing**: Wouter for lightweight client-side routing
- **Authentication**: JWT-based authentication with token storage in localStorage

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with structured route organization
- **Authentication**: JWT tokens with bcrypt password hashing (Argon2 mentioned in requirements but bcrypt implemented)
- **Middleware**: Custom authentication and validation middleware using Zod schemas
- **Error Handling**: Centralized error handling with structured API responses

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema Design**: 
  - Users table with encrypted personal information storage
  - Health assessments table for storing patient evaluations
  - Model metrics table for tracking privacy parameters (epsilon, delta)
- **Encryption**: AES-256-GCM encryption for personally identifiable information (PII)
- **Connection**: Connection pooling with WebSocket support for serverless environments

### Authentication and Authorization
- **Strategy**: JWT-based stateless authentication
- **Password Security**: bcrypt hashing with salt rounds for secure password storage
- **Token Management**: Bearer token authentication with middleware validation
- **Session Handling**: Stateless design with client-side token storage
- **Privacy Protection**: Personal information encrypted at rest using AES-256-GCM

### Machine Learning and Privacy Features
- **ML Framework**: Placeholder implementation for PyTorch-based models (mentioned in requirements)
- **Privacy Techniques**: 
  - Differential Privacy training capabilities (DP-SGD with Opacus - planned)
  - Homomorphic Encryption demonstration mode for encrypted inference
  - Privacy-preserving risk assessment with configurable privacy modes
- **Risk Assessment**: Multi-factor analysis including vital signs, symptoms, and demographic data
- **Processing**: Simulated ML inference with realistic processing times for privacy mode demonstrations

## External Dependencies

### Database and Infrastructure
- **@neondatabase/serverless**: Serverless PostgreSQL connection with WebSocket support
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **drizzle-kit**: Database migration and schema management tools

### Frontend UI and Interaction
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives (accordion, dialog, select, etc.)
- **@tanstack/react-query**: Server state management and data fetching
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Zod integration for form validation
- **wouter**: Lightweight routing solution
- **tailwindcss**: Utility-first CSS framework

### Security and Cryptography
- **bcrypt**: Password hashing and verification
- **jsonwebtoken**: JWT token generation and verification
- **crypto** (Node.js built-in): AES-256-GCM encryption for PII protection

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Type safety and enhanced development experience
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development tools and error handling

### Validation and Type Safety
- **zod**: Runtime type validation and schema definition
- **drizzle-zod**: Integration between Drizzle ORM and Zod for consistent validation

### Utility Libraries
- **class-variance-authority**: Type-safe CSS class variants
- **clsx**: Conditional CSS class composition
- **date-fns**: Date manipulation and formatting
- **lucide-react**: Icon library for UI components