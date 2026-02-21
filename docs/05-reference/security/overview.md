# Security Architecture Overview

This project implements a comprehensive security system following 2025 best practices and OWASP Top 10 prevention.

## Security Layers

```
┌─────────────────────────────────────────┐
│         Input Validation (Zod)          │
├─────────────────────────────────────────┤
│         Authentication (Supabase)       │
├─────────────────────────────────────────┤
│         Authorization (RBAC)           │
├─────────────────────────────────────────┤
│      Data Access (Repositories)         │
├─────────────────────────────────────────┤
│      Output Sanitization (DOMPurify)   │
├─────────────────────────────────────────┤
│    Security Headers (Middleware)       │
└─────────────────────────────────────────┘
```

## Key Security Features

1. **Input Validation** - All user input validated with Zod
2. **Authentication** - Supabase Auth with secure sessions
3. **Authorization** - Role-based access control
4. **XSS Prevention** - DOMPurify for HTML sanitization
5. **CSRF Protection** - Server Actions built-in protection
6. **Rate Limiting** - Upstash Redis for API protection
7. **Security Headers** - HSTS, CSP, X-Frame-Options
8. **Secrets Management** - Environment variables only
9. **SQL Injection Prevention** - Parameterized queries
10. **IDOR Prevention** - Authorization checks on all data access

## Security Rules

All code generation follows strict security rules defined in `.cursor/rules/core-005-security.mdc` and `.cursor/rules/security-008-core-security.mdc`. The AI is trained to NEVER generate insecure code.

## Reporting Issues

If you find a security vulnerability:

1. Do NOT create a public issue
2. Email security@yourdomain.com
3. Include steps to reproduce
4. Wait for response before disclosure
