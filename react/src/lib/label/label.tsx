import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import styles from './label.module.scss';

export interface LabelProps extends ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    const classes = [styles.label, className].filter(Boolean).join(' ');

    return <LabelPrimitive.Root ref={ref} className={classes} {...props} />;
  }
);
Label.displayName = 'Label';
