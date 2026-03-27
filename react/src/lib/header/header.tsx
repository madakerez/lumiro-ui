import { type ReactNode } from 'react';
import styles from './header.module.scss';

export interface HeaderProps {
  search?: ReactNode;
  actions?: ReactNode;
}

export function Header({ search, actions }: HeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.headerLeft}>{search}</div>
      <div className={styles.headerRight}>{actions}</div>
    </div>
  );
}
