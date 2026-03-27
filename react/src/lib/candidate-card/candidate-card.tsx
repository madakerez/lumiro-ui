import { type ReactNode } from 'react';
import { Avatar } from '../avatar';
import { Badge, type BadgeVariant } from '../badge';
import styles from './candidate-card.module.scss';

export interface CandidateCardData {
  name: string;
  role?: string;
  avatar?: string;
  stage?: string;
  stageVariant?: BadgeVariant;
  tags?: string[];
  appliedDate?: string;
  source?: string;
}

export interface CandidateCardProps {
  candidate: CandidateCardData;
  onClick?: () => void;
  children?: ReactNode;
}

export function CandidateCard({
  candidate,
  onClick,
  children,
}: CandidateCardProps) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.cardHeader}>
        <Avatar fallback={candidate.name} src={candidate.avatar} size="sm" />
        <div className={styles.cardInfo}>
          <div className={styles.cardName}>{candidate.name}</div>
          {candidate.role && (
            <div className={styles.cardRole}>{candidate.role}</div>
          )}
        </div>
      </div>

      {(candidate.stage || candidate.appliedDate) && (
        <div className={styles.cardMeta}>
          {candidate.stage && (
            <Badge variant={candidate.stageVariant || 'default'}>
              {candidate.stage}
            </Badge>
          )}
          {candidate.appliedDate && (
            <span className={styles.cardDate}>{candidate.appliedDate}</span>
          )}
        </div>
      )}

      {candidate.tags && candidate.tags.length > 0 && (
        <div className={styles.cardTags}>
          {candidate.tags.map((tag) => (
            <span className={styles.tag} key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {children && <div className={styles.cardFooter}>{children}</div>}
    </div>
  );
}
