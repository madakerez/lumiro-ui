import { forwardRef, useMemo, type HTMLAttributes } from 'react';
import styles from './progress.module.scss';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  indeterminate?: boolean;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = 0, max = 100, indeterminate = false, className, ...props }, ref) => {
    const classes = [styles.root, className].filter(Boolean).join(' ');

    const percentage = useMemo(() => {
      if (indeterminate) return 0;
      return Math.min(100, Math.max(0, (value / max) * 100));
    }, [value, max, indeterminate]);

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        data-indeterminate={indeterminate || undefined}
        className={classes}
        {...props}
      >
        <div className={styles.bar} style={{ width: `${percentage}%` }} />
      </div>
    );
  }
);
Progress.displayName = 'Progress';
