import type { Meta, StoryObj } from '@storybook/react';
import { Container } from './container';

const meta: Meta<typeof Container> = {
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Container>;

export const Default: Story = {
  args: {
    size: 'xl',
  },
  render: (args) => (
    <Container {...args}>
      <div
        style={{
          padding: '24px',
          background: 'var(--lui-bg-card, #f9f9f9)',
          border: '1px dashed var(--lui-border, #ccc)',
          borderRadius: '8px',
          textAlign: 'center',
        }}
      >
        Container size: {args.size}
      </div>
    </Container>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
        <Container key={size} size={size}>
          <div
            style={{
              padding: '16px',
              background: 'var(--lui-bg-card, #f9f9f9)',
              border: '1px dashed var(--lui-border, #ccc)',
              borderRadius: '8px',
              textAlign: 'center',
              fontSize: '14px',
            }}
          >
            {size}
          </div>
        </Container>
      ))}
    </div>
  ),
};
