# Adding New Integrations

The plugin system makes adding integrations easy.

## Using Existing Plugins

If an integration plugin exists in `plugins/integrations/`:

1. Select it in the setup wizard (if re-running)
2. Or manually add to `kit.config.json`:
   ```json
   {
     "integrations": {
       "new-integration": true
     }
   }
   ```

## Creating Custom Integration

1. **Create plugin directory**
   ```bash
   mkdir -p plugins/integrations/my-integration
   ```

2. **Create plugin.json**
   ```json
   {
     "id": "my-integration",
     "name": "My Integration",
     "category": "integration",
     "dependencies": {
       "npm": ["my-package"]
     },
     "templates": [
       {
         "src": "templates/lib/my-integration",
         "dest": "src/lib/my-integration"
       }
     ]
   }
   ```

3. **Add templates**
   Create files in `plugins/integrations/my-integration/templates/`

4. **Register in registry**
   Add to `plugins/registry.json`

## Manual Integration

If you prefer to add manually:

1. Install package: `npm install my-package`
2. Create client in `src/lib/my-integration/`
3. Add to DI container in `src/lib/di/container.ts`
4. Update environment variables in `.env.local`

## Best Practices

- Use the plugin system when possible
- Follow existing integration patterns
- Document your integration
- Add to `.cursor/rules/` if it affects code generation

