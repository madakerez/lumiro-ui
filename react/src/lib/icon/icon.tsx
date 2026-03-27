import { forwardRef, type HTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';
import styles from './icon.module.scss';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg';

const sizeMap: Record<IconSize, number> = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
};

export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  icon: LucideIcon;
  size?: IconSize;
  strokeWidth?: number;
}

export const Icon = forwardRef<HTMLSpanElement, IconProps>(
  ({ icon: LucideIconComponent, size = 'md', strokeWidth = 2, className, ...props }, ref) => {
    const classes = [styles.icon, className].filter(Boolean).join(' ');
    const px = sizeMap[size];

    return (
      <span ref={ref} className={classes} {...props}>
        <LucideIconComponent size={px} strokeWidth={strokeWidth} />
      </span>
    );
  }
);
Icon.displayName = 'Icon';
