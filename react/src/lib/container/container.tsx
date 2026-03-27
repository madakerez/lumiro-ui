import { type ReactNode } from 'react';
import styles from './container.module.scss';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ContainerProps {
  size?: ContainerSize;
  children: ReactNode;
  className?: string;
}

export function Container({
  size = 'xl',
  children,
  className,
}: ContainerProps) {
  const classes = [styles.container, styles[size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} data-size={size}>
      {children}
    </div>
  );
}
