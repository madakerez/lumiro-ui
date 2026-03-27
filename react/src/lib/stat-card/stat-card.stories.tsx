import type { Meta, StoryObj } from '@storybook/react';
import { StatCard } from './stat-card';

const meta: Meta<typeof StatCard> = {
  title: 'DataDisplay/StatCard',
  component: StatCard,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof StatCard>;

export const Default: Story = {
  args: { label: 'Active candidates', value: '142' },
};

export const WithTrend: Story = {
  args: {
    label: 'Time to hire',
    value: '18.5',
    unit: 'dni',
    trendValue: -3.2,
    trendLabel: 'vs last month',
  },
};

export const Dashboard: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, maxWidth: 900 }}>
      <StatCard label="Time to hire" value="18.5" unit="days" trendValue={-3.2} trendLabel="vs last month" />
      <StatCard label="Pipeline velocity" value="+12.3" unit="%" trendValue={4.1} trendLabel="trending up" />
      <StatCard label="Active candidates" value="142" trendValue={23} trendLabel="this week" />
      <StatCard label="Offer accept rate" value="84.7" unit="%" trendValue={5.1} trendLabel="vs Q3" />
    </div>
  ),
};
