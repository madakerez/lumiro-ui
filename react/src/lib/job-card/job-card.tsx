import { useMemo } from 'react';
import { Badge, type BadgeVariant } from '../badge';
import styles from './job-card.module.scss';

export interface JobCardData {
  title: string;
  department?: string;
  location?: string;
  type?: string;
  candidateCount?: number;
  status?: 'draft' | 'active' | 'paused' | 'closed';
  postedDate?: string;
}

export interface JobCardProps {
  job: JobCardData;
  onClick?: () => void;
}

const STATUS_VARIANT_MAP: Record<string, BadgeVariant> = {
  active: 'success',
  draft: 'secondary',
  paused: 'warning',
  closed: 'destructive',
};

export function JobCard({ job, onClick }: JobCardProps) {
  const statusVariant = useMemo<BadgeVariant>(
    () => STATUS_VARIANT_MAP[job.status || ''] || 'secondary',
    [job.status]
  );

  const statusLabel = useMemo(() => {
    if (!job.status) return '';
    return job.status.charAt(0).toUpperCase() + job.status.slice(1);
  }, [job.status]);

  return (
    <div
      className={styles.card}
      data-status={job.status || 'active'}
      onClick={onClick}
    >
      <div className={styles.jobHeader}>
        <div className={styles.jobTitle}>{job.title}</div>
        {job.status && (
          <Badge variant={statusVariant}>{statusLabel}</Badge>
        )}
      </div>

      <div className={styles.jobMeta}>
        {job.department && <span>{job.department}</span>}
        {job.location && <span>{job.location}</span>}
        {job.type && <span>{job.type}</span>}
      </div>

      <div className={styles.jobFooter}>
        <span>
          <span className={styles.candidateCount}>
            {job.candidateCount ?? 0}
          </span>{' '}
          candidates
        </span>
        {job.postedDate && <span>Posted {job.postedDate}</span>}
      </div>
    </div>
  );
}
