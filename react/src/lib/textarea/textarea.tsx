import { forwardRef, type TextareaHTMLAttributes } from 'react';
import './textarea.scss';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    const classes = ['lui-textarea', className].filter(Boolean).join(' ');

    return <textarea ref={ref} className={classes} {...props} />;
  }
);
Textarea.displayName = 'Textarea';
