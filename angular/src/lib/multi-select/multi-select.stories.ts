import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, X } from 'lucide-angular';
import { LuiMultiSelectComponent } from './multi-select.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta<LuiMultiSelectComponent> = {
  title: 'Forms/MultiSelect',
  component: LuiMultiSelectComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LuiLabelDirective, LucideAngularModule.pick({ X })] })],
};
export default meta;
type Story = StoryObj<LuiMultiSelectComponent>;

export const Skills: Story = {
  render: () => ({
    template: `
      <div style="max-width: 400px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Skills</label>
        <lui-multi-select
          [options]="['Angular', 'React', 'Vue', 'TypeScript', 'JavaScript', 'NestJS', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Figma']"
          placeholder="Add skills..."
        />
      </div>
    `,
  }),
};

export const Tags: Story = {
  render: () => ({
    template: `
      <div style="max-width: 400px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Candidate tags</label>
        <lui-multi-select
          [options]="['Senior', 'Junior', 'Mid', 'Remote', 'On-site', 'Hybrid', 'Urgent', 'VIP', 'Internal referral']"
          placeholder="Add tags..."
        />
      </div>
    `,
  }),
};
