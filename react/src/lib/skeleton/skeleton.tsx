import { forwardRef, type HTMLAttributes } from 'react';
import styles from './skeleton.module.scss';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: string;
  height?: string;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ variant = 'rectangular', width = '100%', height, className, style, ...props }, ref) => {
    const classes = [styles.skeleton, className].filter(Boolean).join(' ');

    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-variant={variant}
        className={classes}
        style={{ width, height, ...style }}
        {...props}
      />
    );
  }
);
Skeleton.displayName = 'Skeleton';
