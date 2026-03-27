import { forwardRef, type HTMLAttributes } from 'react';
import styles from './badge.module.scss';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', className, children, ...props }, ref) => {
    const classes = [styles.badge, className].filter(Boolean).join(' ');

    return (
      <span ref={ref} className={classes} data-variant={variant} {...props}>
        {children}
      </span>
    );
  }
);
Badge.displayName = 'Badge';
