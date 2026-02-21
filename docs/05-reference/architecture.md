# Architecture Reference

Complete architecture documentation for the AI Vibe Coding Starter Kit.

## Architecture Overview

The project follows a layered architecture with clear separation of concerns:

```
Presentation Layer (Components, Pages)
    ↓
Application Layer (Services, Server Actions)
    ↓
Domain Layer (Validators, Types)
    ↓
Infrastructure Layer (Repositories, Clients)
```

## Layer Responsibilities

### Presentation Layer

**Location:** `src/components/`, `src/app/`

**Responsibilities:**
- UI rendering
- User interactions
- Form handling
- Display logic

**Can Import:**
- UI Kit components
- Custom hooks
- Utils
- Types

**Cannot Import:**
- Services
- Repositories
- Database clients

### Application Layer

**Location:** `src/services/`, `src/app/actions/`

**Responsibilities:**
- Business logic
- Orchestration
- Validation coordination
- Error handling

**Can Import:**
- Repositories
- Validators
- Types
- Utils

**Cannot Import:**
- Components
- Hooks
- Database clients directly

### Domain Layer

**Location:** `src/validators/`, `src/types/`

**Responsibilities:**
- Data validation schemas
- Type definitions
- Business rules (as types)

**Can Import:**
- Only types and Zod

### Infrastructure Layer

**Location:** `src/repositories/`, `src/lib/`

**Responsibilities:**
- Data access
- External API clients
- Database operations

**Can Import:**
- Database clients
- Types
- Utils

**Cannot Import:**
- Services
- Components

## Data Flow

```
User Action
    ↓
Page Component
    ↓
Server Action (validates input)
    ↓
Service (business logic)
    ↓
Repository (data access)
    ↓
Database/API
```

## Dependency Injection

Services receive dependencies via constructor:

```typescript
export class AuthService {
  constructor(
    private userRepo: UserRepository,
    private emailService: EmailService
  ) {}
}
```

Use DI container for instantiation:

```typescript
import { container } from '@/lib/di/container';

const authService = container.getAuthService();
```

## File Organization

- **By feature** - Group related files together
- **By type** - Separate components, services, etc.
- **Clear naming** - kebab-case for files, PascalCase for components

## Best Practices

1. **Single Responsibility** - Each module does one thing
2. **Dependency Direction** - Always point inward (components → services → repos)
3. **No Circular Dependencies** - Keep dependencies acyclic
4. **Type Safety** - Use TypeScript strictly
5. **Validation First** - Validate at boundaries

