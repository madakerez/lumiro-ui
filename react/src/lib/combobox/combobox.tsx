import {
  forwardRef,
  useState,
  useMemo,
  useCallback,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  createContext,
  useContext,
} from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import styles from './combobox.module.scss';

function cx(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

/* ------------------------------------------------------------------ */
/*  Context                                                           */
/* ------------------------------------------------------------------ */

interface ComboboxContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  search: string;
  setSearch: (v: string) => void;
  value: string;
  onValueChange: (v: string) => void;
}

const ComboboxContext = createContext<ComboboxContextValue>({
  open: false,
  setOpen: () => {},
  search: '',
  setSearch: () => {},
  value: '',
  onValueChange: () => {},
});

/* ------------------------------------------------------------------ */
/*  Root                                                              */
/* ------------------------------------------------------------------ */

interface ComboboxProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  value?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}

export function Combobox({
  open: controlledOpen,
  onOpenChange,
  value: controlledValue,
  onValueChange: controlledOnValueChange,
  children,
}: ComboboxProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [internalValue, setInternalValue] = useState('');

  const open = controlledOpen ?? internalOpen;
  const setOpen = useCallback(
    (v: boolean) => {
      (onOpenChange ?? setInternalOpen)(v);
      if (!v) setSearch('');
    },
    [onOpenChange],
  );

  const value = controlledValue ?? internalValue;
  const onValueChange = useCallback(
    (v: string) => {
      (controlledOnValueChange ?? setInternalValue)(v);
      setOpen(false);
    },
    [controlledOnValueChange, setOpen],
  );

  const ctx = useMemo(
    () => ({ open, setOpen, search, setSearch, value, onValueChange }),
    [open, setOpen, search, value, onValueChange],
  );

  return (
    <ComboboxContext.Provider value={ctx}>
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
        {children}
      </PopoverPrimitive.Root>
    </ComboboxContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
/*  Anchor (trigger wrapper)                                          */
/* ------------------------------------------------------------------ */

export const ComboboxAnchor = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <PopoverPrimitive.Anchor asChild>
      <div ref={ref} className={cx(styles.anchor, className)} {...props} />
    </PopoverPrimitive.Anchor>
  ),
);
ComboboxAnchor.displayName = 'ComboboxAnchor';

/* ------------------------------------------------------------------ */
/*  Input                                                             */
/* ------------------------------------------------------------------ */

export const ComboboxInput = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, onChange, ...props }, ref) => {
  const { search, setSearch, setOpen } = useContext(ComboboxContext);

  return (
    <div className={styles.inputWrapper}>
      <input
        ref={ref}
        className={cx(styles.input, className)}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setOpen(true);
          onChange?.(e);
        }}
        onFocus={() => setOpen(true)}
        {...props}
      />
    </div>
  );
});
ComboboxInput.displayName = 'ComboboxInput';

/* ------------------------------------------------------------------ */
/*  Trigger button (chevron)                                          */
/* ------------------------------------------------------------------ */

export const ComboboxTrigger = forwardRef<
  HTMLButtonElement,
  HTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Trigger asChild>
    <button
      ref={ref}
      type="button"
      className={cx(styles.triggerBtn, className)}
      {...props}
    >
      <span className={styles.triggerChevron} aria-hidden="true" />
    </button>
  </PopoverPrimitive.Trigger>
));
ComboboxTrigger.displayName = 'ComboboxTrigger';

/* ------------------------------------------------------------------ */
/*  Content (dropdown)                                                */
/* ------------------------------------------------------------------ */

export const ComboboxContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      className={cx(styles.content, className)}
      sideOffset={4}
      align="start"
      onOpenAutoFocus={(e) => e.preventDefault()}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
ComboboxContent.displayName = 'ComboboxContent';

/* ------------------------------------------------------------------ */
/*  List                                                              */
/* ------------------------------------------------------------------ */

export const ComboboxList = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx(styles.list, className)} role="listbox" {...props} />
  ),
);
ComboboxList.displayName = 'ComboboxList';

/* ------------------------------------------------------------------ */
/*  Item                                                              */
/* ------------------------------------------------------------------ */

interface ComboboxItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

export const ComboboxItem = forwardRef<HTMLDivElement, ComboboxItemProps>(
  ({ className, value: itemValue, disabled, children, ...props }, ref) => {
    const { value, onValueChange } = useContext(ComboboxContext);
    const isActive = value === itemValue;

    return (
      <div
        ref={ref}
        role="option"
        aria-selected={isActive}
        data-active={isActive || undefined}
        data-disabled={disabled || undefined}
        className={cx(styles.item, isActive && styles.itemActive, className)}
        onClick={() => {
          if (!disabled) onValueChange(itemValue);
        }}
        {...props}
      >
        {children}
      </div>
    );
  },
);
ComboboxItem.displayName = 'ComboboxItem';

/* ------------------------------------------------------------------ */
/*  Empty state                                                       */
/* ------------------------------------------------------------------ */

export const ComboboxEmpty = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx(styles.empty, className)} {...props} />
  ),
);
ComboboxEmpty.displayName = 'ComboboxEmpty';

/* ------------------------------------------------------------------ */
/*  Group + Label                                                     */
/* ------------------------------------------------------------------ */

export const ComboboxGroup = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx(styles.group, className)} role="group" {...props} />
  ),
);
ComboboxGroup.displayName = 'ComboboxGroup';

export const ComboboxLabel = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cx(styles.label, className)} {...props} />
  ),
);
ComboboxLabel.displayName = 'ComboboxLabel';

/* ------------------------------------------------------------------ */
/*  Hook for filtering                                                */
/* ------------------------------------------------------------------ */

export function useComboboxFilter<T extends { label: string }>(
  items: T[],
  search: string,
): T[] {
  return useMemo(() => {
    if (!search) return items;
    const lower = search.toLowerCase();
    return items.filter((item) => item.label.toLowerCase().includes(lower));
  }, [items, search]);
}

export { ComboboxContext };
