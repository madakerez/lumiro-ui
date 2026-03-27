import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import styles from './separator.module.scss';

export interface SeparatorProps extends ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> {}

export const Separator = forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  SeparatorProps
>(({ className, orientation = 'horizontal', decorative = true, ...props }, ref) => {
  const classes = [styles.separator, className].filter(Boolean).join(' ');

  return (
    <SeparatorPrimitive.Root
      ref={ref}
      className={classes}
      orientation={orientation}
      decorative={decorative}
      {...props}
    />
  );
});
Separator.displayName = 'Separator';
