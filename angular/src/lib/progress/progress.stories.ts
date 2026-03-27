import type { Meta, StoryObj } from '@storybook/angular';
import { LuiProgressComponent } from './progress.component';

const meta: Meta<LuiProgressComponent> = {
  title: 'Composites/Progress',
  component: LuiProgressComponent,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
};
export default meta;
type Story = StoryObj<LuiProgressComponent>;

export const Default: Story = {
  args: { value: 60 },
  render: args => ({
    props: args,
    template: `<lui-progress [value]="value" style="max-width: 400px;" />`,
  }),
};

export const Indeterminate: Story = {
  render: () => ({
    template: `<lui-progress [indeterminate]="true" style="max-width: 400px;" />`,
  }),
};

export const PipelineProgress: Story = {
  render: () => ({
    template: `
      <div style="max-width: 400px; display: flex; flex-direction: column; gap: 16px;">
        <div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: var(--lui-text-sm);">
            <span>Applied</span><span style="color: var(--lui-fg-muted);">100%</span>
          </div>
          <lui-progress [value]="100" />
        </div>
        <div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: var(--lui-text-sm);">
            <span>Screening</span><span style="color: var(--lui-fg-muted);">72%</span>
          </div>
          <lui-progress [value]="72" />
        </div>
        <div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: var(--lui-text-sm);">
            <span>Interview</span><span style="color: var(--lui-fg-muted);">35%</span>
          </div>
          <lui-progress [value]="35" />
        </div>
        <div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: var(--lui-text-sm);">
            <span>Offer</span><span style="color: var(--lui-fg-muted);">12%</span>
          </div>
          <lui-progress [value]="12" />
        </div>
      </div>
    `,
  }),
};
