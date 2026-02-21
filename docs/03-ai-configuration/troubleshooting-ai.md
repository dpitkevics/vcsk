# Troubleshooting AI Issues

Common issues and solutions when working with AI in Cursor.

## AI Not Following Rules

**Symptoms:**

- Generating raw HTML instead of UI Kit components
- Using hardcoded colors
- Not validating inputs

**Solutions:**

1. Check `.cursor/rules/` files exist and are readable
2. Restart Cursor to reload rules
3. Explicitly mention the rule: "Follow core-001-components.mdc"
4. Point to specific rule file in your prompt

## AI Asking Too Many Questions

**Symptoms:**

- AI asks for details you think are obvious
- Multiple clarification rounds

**Solutions:**

1. Be more specific in your initial prompt
2. Include example code or references
3. Break complex requests into smaller steps
4. Use prompt templates (see `prompt-templates.md`)

## AI Generating Insecure Code

**Symptoms:**

- Missing input validation
- Exposing secrets
- SQL injection risks

**Solutions:**

1. Point to `core-005-security.mdc` explicitly
2. Say "Follow all security rules"
3. Review generated code before committing
4. Run security audit: `npm audit`

## AI Not Understanding Architecture

**Symptoms:**

- Components importing services directly
- Wrong layer usage
- Breaking architecture rules

**Solutions:**

1. Reference `002-architecture.mdc`
2. Show example of correct pattern
3. Say "Follow the service/repository pattern"
4. Point to existing similar code

## AI Adding Unnecessary Comments

**Symptoms:**

- Comments describing obvious code
- Too many comments

**Solutions:**

1. Point to comment rules in `core-000-core.mdc`
2. Say "No unnecessary comments"
3. Remove comments after generation
4. Set preference in Cursor settings

## Performance Issues

**Symptoms:**

- Slow code generation
- Timeouts

**Solutions:**

1. Use Sonnet 4 for simple tasks
2. Break large requests into smaller ones
3. Clear Cursor cache
4. Check internet connection

## Getting Help

If issues persist:

1. Check rule files are correct
2. Review Cursor documentation
3. Try different model
4. Provide more context in prompts
