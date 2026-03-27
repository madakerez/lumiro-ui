import { type ReactNode } from 'react';
import styles from './app-shell.module.scss';

export interface AppShellProps {
  sidebar?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
}

export function AppShell({ sidebar, header, children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.sidebar}>{sidebar}</div>
      <div className={styles.header}>{header}</div>
      <div className={styles.main}>{children}</div>
    </div>
  );
}
