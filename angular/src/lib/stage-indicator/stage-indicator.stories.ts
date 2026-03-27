import type { Meta, StoryObj } from '@storybook/angular';
import { LuiStageIndicatorComponent } from './stage-indicator.component';

const meta: Meta<LuiStageIndicatorComponent> = {
  title: 'Data/StageIndicator',
  component: LuiStageIndicatorComponent,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<LuiStageIndicatorComponent>;

export const InProgress: Story = {
  args: {
    stages: [
      { label: 'Applied', status: 'completed' },
      { label: 'Screening', status: 'completed' },
      { label: 'Interview', status: 'current' },
      { label: 'Offer', status: 'upcoming' },
      { label: 'Hired', status: 'upcoming' },
    ],
  },
};

export const Completed: Story = {
  args: {
    stages: [
      { label: 'Applied', status: 'completed' },
      { label: 'Screening', status: 'completed' },
      { label: 'Interview', status: 'completed' },
      { label: 'Offer', status: 'completed' },
      { label: 'Hired', status: 'completed' },
    ],
  },
};

export const EarlyStage: Story = {
  args: {
    stages: [
      { label: 'Applied', status: 'current' },
      { label: 'Screening', status: 'upcoming' },
      { label: 'Interview', status: 'upcoming' },
      { label: 'Offer', status: 'upcoming' },
      { label: 'Hired', status: 'upcoming' },
    ],
  },
};
