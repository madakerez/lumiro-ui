import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import styles from './form-field.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  fieldId?: string;
}

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  ({ label, description, error, required = false, fieldId, className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.formField, className)} {...props}>
      {label && (
        <div className={styles.labelRow}>
          <label htmlFor={fieldId || undefined} className={styles.label}>
            {label}
            {required && <span className={styles.requiredMark}>*</span>}
          </label>
        </div>
      )}
      {children}
      {description && !error && (
        <div className={styles.description}>{description}</div>
      )}
      {error && (
        <div className={styles.error} role="alert">{error}</div>
      )}
    </div>
  )
);
FormField.displayName = 'FormField';
