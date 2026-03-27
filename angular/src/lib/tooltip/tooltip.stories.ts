import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiTooltipImports } from './tooltip.component';
import { LuiButtonDirective } from '../button/button.component';

const meta: Meta = {
  title: 'Composites/Tooltip',
  decorators: [moduleMetadata({ imports: [...LuiTooltipImports, LuiButtonDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="padding: 80px; display: flex; gap: 16px; justify-content: center;">
        <button lui-button variant="outline" [brnTooltip]="'Add a new candidate to the pipeline'">
          Hover me
        </button>
      </div>
    `,
  }),
};

export const Positions: Story = {
  render: () => ({
    template: `
      <div style="padding: 100px; display: flex; gap: 24px; justify-content: center;">
        <button lui-button variant="outline" [brnTooltip]="'Top'" position="top">Top</button>
        <button lui-button variant="outline" [brnTooltip]="'Bottom'" position="bottom">Bottom</button>
        <button lui-button variant="outline" [brnTooltip]="'Left'" position="left">Left</button>
        <button lui-button variant="outline" [brnTooltip]="'Right'" position="right">Right</button>
      </div>
    `,
  }),
};
