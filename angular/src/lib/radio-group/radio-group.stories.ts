import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiRadioGroupImports } from './radio-group.component';

const meta: Meta = {
  title: 'Primitives/RadioGroup',
  decorators: [moduleMetadata({ imports: [...LuiRadioGroupImports] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div brnRadioGroup value="screening" style="max-width: 300px;">
        <div brnRadio value="applied">Applied</div>
        <div brnRadio value="screening">Screening</div>
        <div brnRadio value="interview">Interview</div>
        <div brnRadio value="offer">Offer</div>
        <div brnRadio value="hired">Hired</div>
      </div>
    `,
  }),
};

export const RejectReason: Story = {
  render: () => ({
    template: `
      <fieldset style="border: none; max-width: 350px;">
        <legend style="font-weight: var(--lui-weight-semibold); margin-bottom: 12px; font-size: var(--lui-text-sm);">Rejection reason</legend>
        <div brnRadioGroup>
          <div brnRadio value="skills">Missing required skills</div>
          <div brnRadio value="experience">Insufficient experience</div>
          <div brnRadio value="culture">Culture fit mismatch</div>
          <div brnRadio value="salary">Salary expectations</div>
          <div brnRadio value="other">Other reason</div>
        </div>
      </fieldset>
    `,
  }),
};
