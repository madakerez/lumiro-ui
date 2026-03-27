import { type ReactNode } from 'react';
import styles from './page-layout.module.scss';

export interface PageHeaderProps {
  breadcrumb?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({
  breadcrumb,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <div className={styles.pageHeader}>
      <div className={styles.titleArea}>
        {breadcrumb}
        {title}
        {description}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

export interface PageTitleProps {
  children: ReactNode;
}

export function PageTitle({ children }: PageTitleProps) {
  return <h1 className={styles.pageTitle}>{children}</h1>;
}

export interface PageDescriptionProps {
  children: ReactNode;
}

export function PageDescription({ children }: PageDescriptionProps) {
  return <p className={styles.pageDescription}>{children}</p>;
}
