import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, Calendar } from 'lucide-angular';
import { LuiDatePickerComponent } from './date-picker.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta<LuiDatePickerComponent> = {
  title: 'Forms/DatePicker',
  component: LuiDatePickerComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LuiLabelDirective, LucideAngularModule.pick({ Calendar })] })],
};
export default meta;
type Story = StoryObj<LuiDatePickerComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="max-width: 280px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Interview date</label>
        <lui-date-picker />
      </div>
    `,
  }),
};

export const WithMinMax: Story = {
  render: () => ({
    template: `
      <div style="max-width: 280px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Start date</label>
        <lui-date-picker min="2026-01-01" max="2026-12-31" />
      </div>
    `,
  }),
};
