# Cursor IDE Setup

Configure Cursor for optimal AI-assisted development.

## Initial Setup

1. **Open your project in Cursor**

   ```bash
   cursor /path/to/your-project
   ```

2. **Verify rules are loaded**
   - Cursor automatically reads `.cursor/rules/*.mdc` files
   - Check bottom-right corner for "Rules loaded" indicator

3. **Configure model**
   - Settings → Models
   - Set default to Claude Opus 4.5
   - Enable long context

## Cursor Rules

Your project includes rule files with prefixes to prevent conflicts:

- `core-000-core.mdc` - Core instructions, task clarity
- `core-001-components.mdc` - UI Kit usage
- `core-002-architecture.mdc` - Layer rules
- `core-003-brand.mdc` - Design system compliance
- `core-004-typescript.mdc` - Type safety rules
- `core-005-security.mdc` - Security requirements
- `core-006-deployment.mdc` - Deployment patterns
- `core-007-plugins.mdc` - Plugin system rules
- `security-008-core-security.mdc` - Security-enhanced core rules (if security plugin enabled)

**Note:** Files are prefixed (e.g., `core-`, `security-`) to prevent overwrites when multiple rule plugins are installed. Cursor reads all `.mdc` files regardless of prefix.

These are automatically applied to all code generation.

## Keyboard Shortcuts

- `Cmd/Ctrl + K` - AI chat
- `Cmd/Ctrl + L` - AI edit
- `Cmd/Ctrl + I` - AI inline edit

## Best Practices

1. **Use chat for questions** - Ask about patterns, architecture
2. **Use edit for changes** - Select code and ask AI to modify
3. **Be specific** - Include file paths and context
4. **Review changes** - Always review AI-generated code

## Troubleshooting

**Rules not working?**

- Check `.cursor/rules/` directory exists
- Verify file extensions are `.mdc`
- Restart Cursor

**AI not understanding project?**

- Reference specific files in prompts
- Use "In this project..." to provide context
- Check that rules are loaded
