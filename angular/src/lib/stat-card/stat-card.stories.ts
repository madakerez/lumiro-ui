import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, TrendingUp, TrendingDown, Minus } from 'lucide-angular';
import { LuiStatCardComponent } from './stat-card.component';

const meta: Meta<LuiStatCardComponent> = {
  title: 'Data/StatCard',
  component: LuiStatCardComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({ imports: [LucideAngularModule.pick({ TrendingUp, TrendingDown, Minus })] }),
  ],
};
export default meta;
type Story = StoryObj<LuiStatCardComponent>;

export const Default: Story = {
  args: { label: 'Active candidates', value: '142' },
};

export const WithTrend: Story = {
  args: { label: 'Time to hire', value: '18.5', unit: 'days', trendValue: -3.2, trendLabel: 'vs last month' },
};

export const Dashboard: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; max-width: 900px;">
        <lui-stat-card label="Time to hire" value="18.5" unit="days" [trendValue]="-3.2" trendLabel="vs last month" />
        <lui-stat-card label="Pipeline velocity" value="+12.3" unit="%" [trendValue]="4.1" trendLabel="trending up" />
        <lui-stat-card label="Active candidates" value="142" [trendValue]="23" trendLabel="this week" />
        <lui-stat-card label="Offer accept rate" value="84.7" unit="%" [trendValue]="5.1" trendLabel="vs Q3" />
      </div>
    `,
  }),
};
