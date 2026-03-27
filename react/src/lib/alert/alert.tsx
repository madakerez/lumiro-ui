import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import styles from './alert.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = 'info', className, children, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      data-variant={variant}
      className={cx(styles.alert, className)}
      {...props}
    >
      <div className={styles.alertContent}>{children}</div>
    </div>
  )
);
Alert.displayName = 'Alert';

export const AlertTitle = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.alertTitle, className)} {...props}>
      {children}
    </div>
  )
);
AlertTitle.displayName = 'AlertTitle';

export const AlertDescription = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.alertDescription, className)} {...props}>
      {children}
    </div>
  )
);
AlertDescription.displayName = 'AlertDescription';
