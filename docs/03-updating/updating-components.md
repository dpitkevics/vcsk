# Updating Components

How to modify and extend the UI Kit.

## Modifying Existing Components

**Don't modify UI Kit components directly.** Instead:

1. **Extend with variants**
   ```tsx
   <Button variant="custom" className="your-custom-class">
   ```

2. **Compose new components**
   ```tsx
   // src/components/custom-button.tsx
   import { Button } from '@/components/ui/button';
   
   export function CustomButton(props) {
     return <Button {...props} className="custom-styles" />;
   }
   ```

3. **Use className prop**
   All UI Kit components accept `className` for customization.

## Adding New Components

1. **Create component file**
   ```tsx
   // src/components/ui/my-component.tsx
   import { cn } from '@/utils/cn';
   
   export function MyComponent({ className, ...props }) {
     return (
       <div className={cn('base-styles', className)} {...props} />
     );
   }
   ```

2. **Use design tokens**
   ```tsx
   className="bg-primary-500 text-white p-4 rounded-lg"
   ```

3. **Export from index**
   ```tsx
   // src/components/ui/index.ts
   export * from './my-component';
   ```

## Component Patterns

- Use `cva` for variants
- Accept `className` prop
- Use `cn()` utility for class merging
- Follow accessibility guidelines
- Use TypeScript for props

## Best Practices

- Keep components focused (single responsibility)
- Use composition over configuration
- Document props with JSDoc
- Test with different brand configurations

