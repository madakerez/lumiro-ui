import { type ReactNode } from 'react';
import styles from './sidebar.module.scss';

export interface SidebarProps {
  collapsed?: boolean;
  children: ReactNode;
}

export function Sidebar({ collapsed = false, children }: SidebarProps) {
  return (
    <div
      className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}
      data-collapsed={collapsed || undefined}
    >
      {children}
    </div>
  );
}

export interface SidebarSectionProps {
  label?: string;
  children: ReactNode;
}

export function SidebarSection({ label, children }: SidebarSectionProps) {
  return (
    <div className={styles.section}>
      {label && <div className={styles.sectionLabel}>{label}</div>}
      {children}
    </div>
  );
}

export interface SidebarItemProps {
  active?: boolean;
  badge?: string;
  icon?: ReactNode;
  children: ReactNode;
  onClick?: () => void;
}

export function SidebarItem({
  active = false,
  badge,
  icon,
  children,
  onClick,
}: SidebarItemProps) {
  return (
    <div
      className={`${styles.item} ${active ? styles.itemActive : ''}`}
      data-active={active || undefined}
      onClick={onClick}
    >
      {icon}
      <span>{children}</span>
      {badge && <span className={styles.badge}>{badge}</span>}
    </div>
  );
}
