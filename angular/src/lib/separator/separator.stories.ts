import type { Meta, StoryObj } from '@storybook/angular';
import { LuiSeparatorComponent } from './separator.component';

const meta: Meta<LuiSeparatorComponent> = {
  title: 'Primitives/Separator',
  component: LuiSeparatorComponent,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
};
export default meta;

type Story = StoryObj<LuiSeparatorComponent>;

export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
  render: args => ({
    props: args,
    template: `
      <div style="width: 400px;">
        <p style="margin-bottom: 12px;">Content above</p>
        <lui-separator [orientation]="orientation" />
        <p style="margin-top: 12px;">Content below</p>
      </div>
    `,
  }),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: args => ({
    props: args,
    template: `
      <div style="display: flex; align-items: center; gap: 0; height: 24px;">
        <span>Left</span>
        <lui-separator orientation="vertical" style="margin: 0 12px; height: 100%;" />
        <span>Right</span>
      </div>
    `,
  }),
};

export const InContent: Story = {
  render: () => ({
    template: `
      <div style="max-width: 400px;">
        <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 8px;">Pipeline Stages</h3>
        <p style="font-size: 14px; color: var(--lui-fg-muted); margin-bottom: 16px;">
          Configure the stages candidates go through.
        </p>
        <lui-separator />
        <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 8px;">
          <span>1. Applied</span>
          <span>2. Screening</span>
          <span>3. Interview</span>
          <span>4. Offer</span>
        </div>
      </div>
    `,
  }),
};
