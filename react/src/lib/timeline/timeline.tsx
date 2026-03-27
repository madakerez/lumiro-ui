import { forwardRef, type HTMLAttributes } from 'react';
import styles from './timeline.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export type TimelineVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

export const Timeline = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.timeline, className)} {...props}>
      {children}
    </div>
  )
);
Timeline.displayName = 'Timeline';

export interface TimelineItemProps extends HTMLAttributes<HTMLDivElement> {
  variant?: TimelineVariant;
}

export const TimelineItem = forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ variant = 'default', className, children, ...props }, ref) => (
    <div
      ref={ref}
      data-variant={variant}
      className={cx(styles.timelineItem, className)}
      {...props}
    >
      <div className={styles.indicator}>
        <div className={styles.dot} />
        <div className={styles.line} />
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  )
);
TimelineItem.displayName = 'TimelineItem';

export const TimelineTitle = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.timelineTitle, className)} {...props}>
      {children}
    </div>
  )
);
TimelineTitle.displayName = 'TimelineTitle';

export const TimelineTime = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.timelineTime, className)} {...props}>
      {children}
    </div>
  )
);
TimelineTime.displayName = 'TimelineTime';

export const TimelineDescription = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx(styles.timelineDescription, className)} {...props}>
      {children}
    </div>
  )
);
TimelineDescription.displayName = 'TimelineDescription';
