import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import styles from './switch.module.scss';

export interface SwitchProps extends ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {}

export const Switch = forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(({ className, ...props }, ref) => {
  const classes = [styles.switch, className].filter(Boolean).join(' ');

  return (
    <SwitchPrimitive.Root ref={ref} className={classes} {...props}>
      <SwitchPrimitive.Thumb className={styles.thumb} />
    </SwitchPrimitive.Root>
  );
});
Switch.displayName = 'Switch';
