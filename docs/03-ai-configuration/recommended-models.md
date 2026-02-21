# Recommended AI Models

## Primary Recommendation: Claude Opus 4.5

For the best results with this starter kit, we recommend:

**Model**: Claude Opus 4.5

- Best reasoning and code quality
- Follows complex instructions accurately
- Understands architectural patterns
- Excellent at following Cursor rules

**When to use Opus 4.5:**

- Building new features
- Complex refactoring
- Debugging tricky issues
- Architecture decisions
- Security-sensitive code

## Alternative: Claude Sonnet 4

**Model**: Claude Sonnet 4

- Faster for simple tasks
- Good for quick edits
- Lower cost for high-volume work
- Still follows rules well

**When to use Sonnet 4:**

- Simple code changes
- Quick fixes
- Documentation updates
- Routine tasks

## Cursor IDE Settings

1. Open Cursor Settings (Cmd/Ctrl + ,)
2. Navigate to "Models"
3. Set default model to "claude-opus-4-5-20250514"
4. Enable "Long Context" for large files

## Model Usage Tips

- **Start fresh** - New conversations for new features work better
- **Include context** - Reference relevant files in prompts
- **Let AI ask** - It's trained to ask clarifying questions
- **Be specific** - More detail = better results

## Troubleshooting

**AI not following rules?**

- Check that `.cursor/rules/` files exist
- Restart Cursor to reload rules
- Explicitly mention the rule in your prompt

**AI generating insecure code?**

- The security rules should prevent this
- If it happens, point to `core-005-security.mdc`
- Report the issue
