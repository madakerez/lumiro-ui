import { forwardRef, type HTMLAttributes, useMemo } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import styles from './stat-card.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  unit?: string;
  trendValue?: number;
  trendLabel?: string;
}

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  ({ label, value, unit, trendValue, trendLabel, className, ...props }, ref) => {
    const trendDirection = useMemo(() => {
      if (trendValue === undefined || trendValue === 0) return 'flat';
      return trendValue > 0 ? 'up' : 'down';
    }, [trendValue]);

    const TrendIcon = useMemo(() => {
      if (trendDirection === 'up') return TrendingUp;
      if (trendDirection === 'down') return TrendingDown;
      return Minus;
    }, [trendDirection]);

    const trendText = useMemo(() => {
      if (trendValue === undefined) return '';
      const prefix = trendValue > 0 ? '+' : '';
      return `${prefix}${trendValue}${trendLabel ? ' ' + trendLabel : ''}`;
    }, [trendValue, trendLabel]);

    return (
      <div ref={ref} className={cx(styles.statCard, className)} {...props}>
        <div className={styles.label}>{label}</div>
        <div className={styles.value}>
          {value}
          {unit && <span className={styles.unit}>{unit}</span>}
        </div>
        {trendValue !== undefined && (
          <div className={cx(styles.trend, styles[trendDirection])}>
            <TrendIcon size={14} />
            {trendText}
          </div>
        )}
      </div>
    );
  }
);
StatCard.displayName = 'StatCard';
