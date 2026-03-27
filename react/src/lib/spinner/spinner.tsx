import { forwardRef, type HTMLAttributes } from 'react';
import styles from './spinner.module.scss';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize;
}

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(
  ({ size = 'md', className, ...props }, ref) => {
    const classes = [styles.wrapper, className].filter(Boolean).join(' ');

    return (
      <div ref={ref} role="status" aria-label="Loading" className={classes} data-size={size} {...props}>
        <div className={styles.spinner}>
          <span className={styles.srOnly}>Loading...</span>
        </div>
      </div>
    );
  }
);
Spinner.displayName = 'Spinner';
