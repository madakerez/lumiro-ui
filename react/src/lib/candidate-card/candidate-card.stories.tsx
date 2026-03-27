import type { Meta, StoryObj } from '@storybook/react';
import { CandidateCard, type CandidateCardData } from './candidate-card';

const meta: Meta<typeof CandidateCard> = {
  title: 'ATS/CandidateCard',
  component: CandidateCard,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof CandidateCard>;

const anna: CandidateCardData = {
  name: 'Anna Kowalczyk',
  role: 'Senior Frontend Developer',
  stage: 'Interview',
  stageVariant: 'default',
  tags: ['Angular', 'TypeScript', '5+ years'],
  appliedDate: '3 days ago',
  source: 'LinkedIn',
};

const jan: CandidateCardData = {
  name: 'Jan Nowak',
  role: 'Backend Engineer',
  stage: 'Screening',
  stageVariant: 'secondary',
  tags: ['NestJS', 'PostgreSQL'],
  appliedDate: '1 day ago',
};

const marta: CandidateCardData = {
  name: 'Marta Wisniewska',
  role: 'Product Designer',
  stage: 'Offer',
  stageVariant: 'success',
  tags: ['Figma', 'UX Research'],
  appliedDate: '2 weeks ago',
};

export const Default: Story = {
  args: { candidate: anna },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export const InKanban: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px' }}>
      <div
        style={{
          width: '280px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div
          style={{
            fontSize: '14px',
            fontWeight: 600,
            padding: '8px 0',
            color: 'var(--lui-fg-muted)',
          }}
        >
          Interview{' '}
          <span style={{ color: 'var(--lui-color-neutral-400)' }}>2</span>
        </div>
        <CandidateCard candidate={anna} />
        <CandidateCard candidate={jan} />
      </div>
      <div
        style={{
          width: '280px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div
          style={{
            fontSize: '14px',
            fontWeight: 600,
            padding: '8px 0',
            color: 'var(--lui-fg-muted)',
          }}
        >
          Offer{' '}
          <span style={{ color: 'var(--lui-color-neutral-400)' }}>1</span>
        </div>
        <CandidateCard candidate={marta} />
      </div>
    </div>
  ),
};

export const Minimal: Story = {
  args: {
    candidate: { name: 'Piotr Zielinski', role: 'QA Engineer' },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '280px' }}>
        <Story />
      </div>
    ),
  ],
};
