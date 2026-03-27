import { useState, useCallback, useRef, useMemo } from 'react';
import { X } from 'lucide-react';
import styles from './multi-select.module.scss';

export interface MultiSelectOption {
  value: string;
  label: string;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
}

export function MultiSelect({
  options,
  value = [],
  onChange,
  placeholder = 'Wybierz...',
}: MultiSelectProps) {
  const [search, setSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedSet = useMemo(() => new Set(value), [value]);

  const filteredOptions = useMemo(() => {
    const q = search.toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, search]);

  const toggle = useCallback(
    (optValue: string) => {
      const next = new Set(selectedSet);
      if (next.has(optValue)) {
        next.delete(optValue);
      } else {
        next.add(optValue);
      }
      setSearch('');
      onChange?.([...next]);
    },
    [selectedSet, onChange]
  );

  const remove = useCallback(
    (optValue: string) => {
      const next = value.filter((v) => v !== optValue);
      onChange?.(next);
    },
    [value, onChange]
  );

  const removeLast = useCallback(() => {
    if (value.length > 0) {
      remove(value[value.length - 1]!);
    }
  }, [value, remove]);

  const onBlur = useCallback(() => {
    setTimeout(() => setShowDropdown(false), 150);
  }, []);

  const getLabel = useCallback(
    (val: string) => {
      const opt = options.find((o) => o.value === val);
      return opt ? opt.label : val;
    },
    [options]
  );

  return (
    <div className={styles.host}>
      <div className={styles.wrapper}>
        <div
          className={styles.container}
          onClick={() => inputRef.current?.focus()}
        >
          {value.map((v) => (
            <span className={styles.tag} key={v}>
              {getLabel(v)}
              <button
                className={styles.tagRemove}
                onClick={(e) => {
                  e.stopPropagation();
                  remove(v);
                }}
              >
                <X size={12} />
              </button>
            </span>
          ))}
          <input
            ref={inputRef}
            className={styles.input}
            placeholder={value.length === 0 ? placeholder : ''}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            onBlur={onBlur}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !search) {
                removeLast();
              }
            }}
          />
        </div>

        {showDropdown && filteredOptions.length > 0 && (
          <div className={styles.dropdown}>
            {filteredOptions.map((opt) => (
              <div
                key={opt.value}
                className={`${styles.option} ${selectedSet.has(opt.value) ? styles.optionSelected : ''}`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  toggle(opt.value);
                }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        )}
        {showDropdown && filteredOptions.length === 0 && search && (
          <div className={styles.dropdown}>
            <div className={styles.noResults}>
              Brak wynikow dla &quot;{search}&quot;
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
