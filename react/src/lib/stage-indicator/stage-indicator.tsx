import { forwardRef, type HTMLAttributes } from 'react';
import styles from './stage-indicator.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface StageItem {
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface StageIndicatorProps extends HTMLAttributes<HTMLDivElement> {
  stages: StageItem[];
}

export const StageIndicator = forwardRef<HTMLDivElement, StageIndicatorProps>(
  ({ stages, className, ...props }, ref) => (
    <div ref={ref} className={cx(styles.stageIndicator, className)} {...props}>
      <div className={styles.stages}>
        {stages.map((stage, i) => (
          <span key={stage.label} style={{ display: 'contents' }}>
            <div className={styles.stage}>
              <div className={cx(styles.dot, styles[stage.status])} />
              <span className={cx(styles.label, styles[stage.status])}>{stage.label}</span>
            </div>
            {i < stages.length - 1 && (
              <div
                className={cx(
                  styles.connector,
                  stage.status === 'completed' && styles.completed
                )}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  )
);
StageIndicator.displayName = 'StageIndicator';
