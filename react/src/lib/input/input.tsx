import { forwardRef, type InputHTMLAttributes } from 'react';
import './input.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    const classes = ['lui-input', className].filter(Boolean).join(' ');

    return <input ref={ref} className={classes} {...props} />;
  }
);
Input.displayName = 'Input';
