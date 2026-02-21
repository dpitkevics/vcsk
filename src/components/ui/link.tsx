import * as React from 'react';
import NextLink from 'next/link';
import { cn } from '@/utils/cn';

export interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  external?: boolean;
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, href, external, children, ...props }, ref) => {
    if (external) {
      return (
        <a
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn('text-primary hover:text-primary/80 underline-offset-4 hover:underline', className)}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      );
    }

    const linkProps = props as Omit<React.ComponentPropsWithoutRef<typeof NextLink>, 'href'>;
    return (
      <NextLink
        ref={ref}
        href={href}
        className={cn('text-primary hover:text-primary/80 underline-offset-4 hover:underline', className)}
        {...linkProps}
      >
        {children}
      </NextLink>
    );
  }
);
Link.displayName = 'Link';

export { Link };
