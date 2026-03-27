import { forwardRef, useCallback } from 'react';
import { Calendar } from 'lucide-react';
import styles from './date-picker.module.scss';

export interface DatePickerProps {
  value?: string;
  onChange?: (value: string) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  placeholder?: string;
}

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  function DatePicker(
    {
      value = '',
      onChange,
      min = '',
      max = '',
      disabled = false,
      placeholder = 'Wybierz date...',
    },
    ref
  ) {
    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange?.(e.target.value);
      },
      [onChange]
    );

    return (
      <div className={styles.host}>
        <div
          className={`${styles.dateInputWrapper} ${disabled ? styles.disabled : ''}`}
        >
          <div className={styles.icon}>
            <Calendar size={16} />
          </div>
          <input
            ref={ref}
            type="date"
            className={styles.input}
            value={value}
            min={min}
            max={max}
            placeholder={placeholder}
            disabled={disabled}
            onChange={handleChange}
          />
        </div>
      </div>
    );
  }
);
