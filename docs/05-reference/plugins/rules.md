# Cursor Rules Plugins

## What These Plugins Provide

AI coding rules that ensure consistent, secure, and maintainable code generation.

## Core Rules Plugin

**Files:** `.cursor/rules/core-000-core.mdc` through `core-006-deployment.mdc`

**Key Rules:**

- Task clarity enforcement (AI must ask clarifying questions)
- Component usage (always use UI kit)
- Design token usage (never hardcode colors)
- Input validation (always use Zod)
- Error handling requirements
- Comment rules (minimal, self-documenting code)

## Security Rules Plugin

**Files:** `.cursor/rules/core-005-security.mdc`, `security-008-core-security.mdc`

**Key Rules:**

- OWASP Top 10 prevention
- Input validation patterns
- Authorization checks
- XSS prevention
- CSRF protection
- Security headers

## Rule File Naming Convention

Rule files are prefixed to prevent overwrites when multiple rule plugins are installed:

- **Core rules**: Prefixed with `core-` (e.g., `core-000-core.mdc`, `core-001-components.mdc`)
- **Security rules**: Prefixed with `security-` (e.g., `security-008-core-security.mdc`)
- **Future plugins**: Should use their own prefix (e.g., `custom-`, `project-`)

This ensures that when multiple rule plugins are installed, their files don't overwrite each other. Cursor reads all `.mdc` files in `.cursor/rules/`, so the prefix doesn't affect functionality - it only prevents file conflicts.

## How AI Uses These Rules

When generating code, AI automatically:

1. Reads all `.mdc` files in `.cursor/rules/`
2. Applies rules based on file patterns (globs)
3. Enforces security checks before code generation
4. Uses design tokens instead of hardcoded values
5. Follows architectural layer boundaries

## Customizing Rules

To add project-specific rules:

1. Create new `.mdc` file in `.cursor/rules/`
2. Use glob patterns to target specific files
3. Add explicit instructions for AI
4. Reference existing patterns

Example:

```markdown
---
description: Custom business rules
globs: ['src/services/**/*']
---

# Business Rules

- All pricing calculations must use the PricingService
- User roles are: 'user', 'admin', 'moderator'
- Never delete users, only deactivate them
```

## Rule Priority

Rules are applied in this order:

1. `alwaysApply: true` rules (core, security)
2. Glob-matched rules
3. File-specific rules
