import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import styles from './breadcrumb.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export const Breadcrumb = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  ({ className, children, ...props }, ref) => (
    <nav ref={ref} aria-label="Breadcrumb" className={cx(styles.breadcrumb, className)} {...props}>
      <ol className={styles.nav}>{children}</ol>
    </nav>
  )
);
Breadcrumb.displayName = 'Breadcrumb';

export interface BreadcrumbItemProps extends HTMLAttributes<HTMLLIElement> {
  active?: boolean;
}

export const BreadcrumbItem = forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  ({ active = false, className, children, ...props }, ref) => (
    <li
      ref={ref}
      aria-current={active ? 'page' : undefined}
      className={cx(styles.breadcrumbItem, className)}
      {...props}
    >
      {children}
    </li>
  )
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

export interface BreadcrumbSeparatorProps extends HTMLAttributes<HTMLLIElement> {
  children?: ReactNode;
}

export const BreadcrumbSeparator = forwardRef<HTMLLIElement, BreadcrumbSeparatorProps>(
  ({ className, children, ...props }, ref) => (
    <li
      ref={ref}
      role="presentation"
      aria-hidden="true"
      className={cx(styles.breadcrumbSeparator, className)}
      {...props}
    >
      {children ?? <span>/</span>}
    </li>
  )
);
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';
