import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import {
  LuiCardComponent,
  LuiCardHeaderComponent,
  LuiCardTitleComponent,
  LuiCardDescriptionComponent,
  LuiCardContentComponent,
  LuiCardFooterComponent,
} from './card.component';

const meta: Meta<LuiCardComponent> = {
  title: 'Composites/Card',
  component: LuiCardComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        LuiCardHeaderComponent,
        LuiCardTitleComponent,
        LuiCardDescriptionComponent,
        LuiCardContentComponent,
        LuiCardFooterComponent,
      ],
    }),
  ],
};
export default meta;

type Story = StoryObj<LuiCardComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <lui-card style="max-width: 400px;">
        <lui-card-header>
          <lui-card-title>Card Title</lui-card-title>
          <lui-card-description>A brief description of the card content.</lui-card-description>
        </lui-card-header>
        <lui-card-content>
          <p>Card content goes here. This is a basic card component.</p>
        </lui-card-content>
      </lui-card>
    `,
  }),
};

export const WithFooter: Story = {
  render: () => ({
    template: `
      <lui-card style="max-width: 400px;">
        <lui-card-header>
          <lui-card-title>Pipeline Stage</lui-card-title>
          <lui-card-description>Configure the stages of your recruitment pipeline.</lui-card-description>
        </lui-card-header>
        <lui-card-content>
          <p>You can add, remove, and reorder stages to match your hiring process.</p>
        </lui-card-content>
        <lui-card-footer>
          <button style="padding: 8px 16px; cursor: pointer;">Save Changes</button>
        </lui-card-footer>
      </lui-card>
    `,
  }),
};
