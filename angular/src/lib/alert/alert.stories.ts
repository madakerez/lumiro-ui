import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiAlertComponent, LuiAlertTitleComponent, LuiAlertDescriptionComponent } from './alert.component';

const meta: Meta<LuiAlertComponent> = {
  title: 'Composites/Alert',
  component: LuiAlertComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LuiAlertTitleComponent, LuiAlertDescriptionComponent] })],
  argTypes: { variant: { control: 'select', options: ['info', 'success', 'warning', 'error'] } },
};
export default meta;
type Story = StoryObj<LuiAlertComponent>;

export const Info: Story = {
  render: () => ({
    template: `
      <lui-alert variant="info" style="max-width: 500px;">
        <lui-alert-title>New version available</lui-alert-title>
        <lui-alert-description>Update the system to access new pipeline features.</lui-alert-description>
      </lui-alert>
    `,
  }),
};

export const Success: Story = {
  render: () => ({
    template: `
      <lui-alert variant="success" style="max-width: 500px;">
        <lui-alert-title>Candidate hired</lui-alert-title>
        <lui-alert-description>Anna Kowalczyk has been moved to the "Hired" stage.</lui-alert-description>
      </lui-alert>
    `,
  }),
};

export const Warning: Story = {
  render: () => ({
    template: `
      <lui-alert variant="warning" style="max-width: 500px;">
        <lui-alert-title>Pipeline needs attention</lui-alert-title>
        <lui-alert-description>12 candidates have been waiting for a response for more than 5 days.</lui-alert-description>
      </lui-alert>
    `,
  }),
};

export const Error: Story = {
  render: () => ({
    template: `
      <lui-alert variant="error" style="max-width: 500px;">
        <lui-alert-title>Sync error</lui-alert-title>
        <lui-alert-description>Failed to sync with Google Calendar. Please try again.</lui-alert-description>
      </lui-alert>
    `,
  }),
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px; max-width: 500px;">
        <lui-alert variant="info"><lui-alert-title>Info</lui-alert-title><lui-alert-description>Informational message.</lui-alert-description></lui-alert>
        <lui-alert variant="success"><lui-alert-title>Success</lui-alert-title><lui-alert-description>Action completed.</lui-alert-description></lui-alert>
        <lui-alert variant="warning"><lui-alert-title>Warning</lui-alert-title><lui-alert-description>Needs attention.</lui-alert-description></lui-alert>
        <lui-alert variant="error"><lui-alert-title>Error</lui-alert-title><lui-alert-description>Something went wrong.</lui-alert-description></lui-alert>
      </div>
    `,
  }),
};
