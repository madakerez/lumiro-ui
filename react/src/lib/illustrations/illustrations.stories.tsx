import type { Meta, StoryObj } from '@storybook/react';
import {
  Illustration,
  ILLUSTRATION_NAMES,
  AVATAR_COUNT,
  getAvatarUrl,
  getAvatarUrlFromSeed,
} from './illustrations';

const meta: Meta<typeof Illustration> = {
  title: 'DataDisplay/Illustrations',
  component: Illustration,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: [...ILLUSTRATION_NAMES],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Illustration>;

export const Default: Story = {
  args: { name: 'hiring', size: 320 },
};

export const EmptyState: Story = {
  render: () => (
    <div style={{ textAlign: 'center', padding: '48px' }}>
      <Illustration name="empty" size={240} />
      <p
        style={{
          marginTop: '16px',
          color: 'var(--lui-fg-muted)',
          fontSize: '14px',
        }}
      >
        No data to display
      </p>
    </div>
  ),
};

export const NotFound: Story = {
  render: () => (
    <div style={{ textAlign: 'center', padding: '48px' }}>
      <Illustration name="not-found" size={280} />
      <p
        style={{
          marginTop: '16px',
          color: 'var(--lui-fg-secondary)',
          fontWeight: 500,
        }}
      >
        Page not found
      </p>
    </div>
  ),
};

const categories: Record<string, string[]> = {
  'HR / Recruitment': [
    'candidate',
    'hiring',
    'interview',
    'job-offers',
    'resume',
    'selecting-team',
    'career-progress',
    'agreement',
    'certification',
    'checklist',
    'fill-forms',
    'feedback',
  ],
  'People / Teams': [
    'people-search',
    'profile',
    'team-collaboration',
    'onboarding',
    'welcome',
    'celebration',
  ],
  'Application States': [
    'empty',
    'no-data',
    'not-found',
    'server-down',
    'confirmed',
    'completed-tasks',
    'pending-approval',
    'searching',
  ],
  Authorization: ['login', 'forgot-password', 'access-denied'],
  Features: ['analytics', 'preferences', 'filter', 'notify'],
};

export const Catalog: Story = {
  render: () => (
    <div>
      {Object.entries(categories).map(([category, names]) => (
        <div key={category}>
          <h3
            style={{
              margin: '32px 0 16px',
              color: 'var(--lui-fg-secondary)',
              fontSize: '14px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {category}
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '24px',
              marginBottom: '16px',
            }}
          >
            {names.map((name) => (
              <div
                key={name}
                style={{
                  textAlign: 'center',
                  padding: '16px',
                  border: '1px solid var(--lui-border)',
                  borderRadius: '8px',
                }}
              >
                <Illustration name={name as any} size={120} />
                <p
                  style={{
                    marginTop: '8px',
                    fontSize: '12px',
                    color: 'var(--lui-fg-muted)',
                    fontFamily: 'monospace',
                  }}
                >
                  {name}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '32px' }}>
      <div style={{ textAlign: 'center' }}>
        <Illustration name="hiring" size={100} />
        <p style={{ fontSize: '12px', color: 'var(--lui-fg-muted)' }}>
          100px
        </p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Illustration name="hiring" size={200} />
        <p style={{ fontSize: '12px', color: 'var(--lui-fg-muted)' }}>
          200px
        </p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Illustration name="hiring" size={320} />
        <p style={{ fontSize: '12px', color: 'var(--lui-fg-muted)' }}>
          320px
        </p>
      </div>
    </div>
  ),
};

const avatarIndices = Array.from({ length: AVATAR_COUNT }, (_, i) => i + 1);
const sampleNames = [
  'Jan Kowalski',
  'Anna Nowak',
  'Kenji Tanaka',
  'Maria Garcia',
  'James Smith',
  'Fatima Al-Hassan',
  'Chen Wei',
  'Olga Petrova',
  'Samuel Okafor',
  'Priya Sharma',
];

export const AvatarGallery: Story = {
  render: () => (
    <div>
      <h3
        style={{
          margin: '0 0 16px',
          color: 'var(--lui-fg-secondary)',
          fontSize: '14px',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Demo avatars ({AVATAR_COUNT} photos)
      </h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(10, 1fr)',
          gap: '12px',
        }}
      >
        {avatarIndices.map((i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <img
              src={getAvatarUrl(i)}
              alt={`Avatar ${i}`}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--lui-border)',
              }}
            />
            <p
              style={{
                marginTop: '4px',
                fontSize: '10px',
                color: 'var(--lui-fg-muted)',
              }}
            >
              {i}
            </p>
          </div>
        ))}
      </div>

      <h3
        style={{
          margin: '32px 0 16px',
          color: 'var(--lui-fg-secondary)',
          fontSize: '14px',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Seed-based (deterministic)
      </h3>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {sampleNames.map((name) => (
          <div key={name} style={{ textAlign: 'center' }}>
            <img
              src={getAvatarUrlFromSeed(name)}
              alt={name}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--lui-border)',
              }}
            />
            <p
              style={{
                marginTop: '4px',
                fontSize: '11px',
                color: 'var(--lui-fg-muted)',
              }}
            >
              {name}
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};
