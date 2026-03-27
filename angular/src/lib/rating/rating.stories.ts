import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, Star } from 'lucide-angular';
import { LuiRatingComponent } from './rating.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta<LuiRatingComponent> = {
  title: 'Forms/Rating',
  component: LuiRatingComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [LuiLabelDirective, LucideAngularModule.pick({ Star })],
    }),
  ],
};
export default meta;
type Story = StoryObj<LuiRatingComponent>;

export const Default: Story = {
  render: () => ({
    template: `<lui-rating />`,
  }),
};

export const WithValue: Story = {
  render: () => ({
    template: `<lui-rating [value]="3" />`,
  }),
};

export const ReadOnly: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 8px;">
        <lui-rating [value]="4" [readonly]="true" />
        <span style="font-size: var(--lui-text-sm); color: var(--lui-fg-muted);">4/5</span>
      </div>
    `,
  }),
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <lui-rating [value]="3" size="sm" /><span style="font-size: var(--lui-text-xs); color: var(--lui-fg-muted);">sm</span>
        </div>
        <div style="display: flex; align-items: center; gap: 12px;">
          <lui-rating [value]="3" size="md" /><span style="font-size: var(--lui-text-xs); color: var(--lui-fg-muted);">md</span>
        </div>
        <div style="display: flex; align-items: center; gap: 12px;">
          <lui-rating [value]="3" size="lg" /><span style="font-size: var(--lui-text-xs); color: var(--lui-fg-muted);">lg</span>
        </div>
      </div>
    `,
  }),
};

export const Scorecard: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 400px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <label lui-label>Technical skills</label>
          <lui-rating [value]="4" size="sm" />
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <label lui-label>Communication</label>
          <lui-rating [value]="3" size="sm" />
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <label lui-label>Culture fit</label>
          <lui-rating [value]="5" size="sm" />
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <label lui-label>Problem solving</label>
          <lui-rating size="sm" />
        </div>
      </div>
    `,
  }),
};
