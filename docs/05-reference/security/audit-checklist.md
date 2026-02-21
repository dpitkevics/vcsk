# Security Audit Checklist

Run this checklist before every deployment.

## Pre-Deployment

- [ ] All user inputs validated with Zod
- [ ] No secrets in `NEXT_PUBLIC_` variables
- [ ] No hardcoded credentials in code
- [ ] Authorization checked before data access
- [ ] Sensitive data not logged
- [ ] HTML content sanitized before rendering
- [ ] URLs validated before fetching
- [ ] Rate limiting enabled on public endpoints
- [ ] Security headers configured
- [ ] HTTPS enforced
- [ ] Cookies have Secure, HttpOnly, SameSite flags
- [ ] No use of `eval()`, `Function()`, or similar
- [ ] Dependencies audited (`npm audit`)
- [ ] Type check passes (`npm run type-check`)
- [ ] Build succeeds (`npm run build`)

## Code Review Checklist

- [ ] No SQL injection risks (parameterized queries)
- [ ] No XSS vulnerabilities (sanitized HTML)
- [ ] No CSRF vulnerabilities (Server Actions or origin check)
- [ ] No IDOR vulnerabilities (authorization checks)
- [ ] No SSRF vulnerabilities (URL allowlist)
- [ ] No path traversal (path validation)
- [ ] No insecure direct object references
- [ ] Error messages don't leak sensitive info

## Runtime Checks

- [ ] Authentication working correctly
- [ ] Authorization enforced
- [ ] Rate limiting active
- [ ] Security headers present
- [ ] HTTPS redirects working
- [ ] Error handling doesn't expose details
- [ ] Logging doesn't include secrets

## Dependency Security

```bash
# Run before deployment
npm audit

# Fix vulnerabilities
npm audit fix

# For breaking changes
npm audit fix --force
```

## Automated Checks

Add to CI/CD:

```yaml
- name: Security Audit
  run: |
    npm audit --audit-level=high
    if [ $? -ne 0 ]; then exit 1; fi
```

## Incident Response

If security issue found:
1. Assess severity
2. Fix immediately if critical
3. Deploy fix
4. Review logs for exploitation
5. Rotate compromised credentials
6. Document incident

