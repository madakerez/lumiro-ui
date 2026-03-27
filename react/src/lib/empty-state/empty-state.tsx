import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import styles from './empty-state.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ title, description, icon, action, className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.emptyState, className)} {...props}>
      <div className={styles.iconWrapper}>{icon}</div>
      {title && <div className={styles.title}>{title}</div>}
      {description && <div className={styles.description}>{description}</div>}
      {(action || children) && (
        <div className={styles.action}>{action ?? children}</div>
      )}
    </div>
  )
);
EmptyState.displayName = 'EmptyState';
