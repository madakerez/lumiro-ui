import { forwardRef, useState, useMemo, useCallback, type HTMLAttributes } from 'react';
import { Star } from 'lucide-react';
import styles from './rating.module.scss';

export type RatingSize = 'sm' | 'md' | 'lg';

const sizeMap: Record<RatingSize, number> = { sm: 16, md: 20, lg: 28 };

export interface RatingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: number;
  max?: number;
  size?: RatingSize;
  readonly?: boolean;
  onChange?: (value: number) => void;
}

export const Rating = forwardRef<HTMLDivElement, RatingProps>(
  (
    { value = 0, max = 5, size = 'md', readonly: isReadonly = false, onChange, className, ...props },
    ref
  ) => {
    const [hoveredStar, setHoveredStar] = useState(0);
    const classes = [styles.rating, className].filter(Boolean).join(' ');
    const stars = useMemo(() => Array.from({ length: max }, (_, i) => i + 1), [max]);

    const select = useCallback(
      (val: number) => {
        if (isReadonly) return;
        onChange?.(val);
      },
      [isReadonly, onChange]
    );

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent, currentValue: number) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          select(Math.min(currentValue + 1, max));
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          select(Math.max(currentValue - 1, 1));
        }
      },
      [select, max]
    );

    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-label="Rating"
        data-readonly={isReadonly || undefined}
        className={classes}
        {...props}
      >
        {stars.map((i) => {
          const filled = i <= value;
          const hovered = !isReadonly && hoveredStar > 0 && i <= hoveredStar;
          const starClasses = [
            styles.star,
            filled && styles.filled,
            hovered && styles.hovered,
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={i}
              type="button"
              className={starClasses}
              aria-label={`${i} star${i > 1 ? 's' : ''}`}
              aria-checked={i === value}
              tabIndex={i === value || (value === 0 && i === 1) ? 0 : -1}
              onClick={() => select(i)}
              onMouseEnter={() => !isReadonly && setHoveredStar(i)}
              onMouseLeave={() => !isReadonly && setHoveredStar(0)}
              onKeyDown={(e) => handleKeyDown(e, value)}
            >
              <Star size={sizeMap[size]} />
            </button>
          );
        })}
      </div>
    );
  }
);
Rating.displayName = 'Rating';
