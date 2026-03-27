import { forwardRef, useState, useMemo, type HTMLAttributes } from 'react';
import styles from './avatar.module.scss';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: AvatarSize;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt = '', fallback = '', size = 'md', className, ...props }, ref) => {
    const [imgError, setImgError] = useState(false);
    const classes = [styles.avatar, className].filter(Boolean).join(' ');

    const initials = useMemo(() => {
      const name = fallback || alt || '';
      return name
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
    }, [fallback, alt]);

    return (
      <div ref={ref} className={classes} data-size={size} {...props}>
        {src && !imgError ? (
          <img
            className={styles.image}
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
          />
        ) : (
          initials
        )}
      </div>
    );
  }
);
Avatar.displayName = 'Avatar';
