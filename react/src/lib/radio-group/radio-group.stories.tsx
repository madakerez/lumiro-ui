import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup, RadioGroupItem } from './radio-group';
import { Label } from '../label';

const meta: Meta<typeof RadioGroup> = {
  title: 'Form/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="screening" style={{ maxWidth: '300px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioGroupItem value="applied" id="applied" />
        <Label htmlFor="applied">Applied</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioGroupItem value="screening" id="screening" />
        <Label htmlFor="screening">Screening</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioGroupItem value="interview" id="interview" />
        <Label htmlFor="interview">Interview</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioGroupItem value="offer" id="offer" />
        <Label htmlFor="offer">Offer</Label>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <RadioGroupItem value="hired" id="hired" />
        <Label htmlFor="hired">Hired</Label>
      </div>
    </RadioGroup>
  ),
};

export const RejectReason: Story = {
  render: () => (
    <fieldset style={{ border: 'none', maxWidth: '350px' }}>
      <legend
        style={{
          fontWeight: 600,
          marginBottom: '12px',
          fontSize: '14px',
        }}
      >
        Rejection reason
      </legend>
      <RadioGroup>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RadioGroupItem value="skills" id="skills" />
          <Label htmlFor="skills">Missing required skills</Label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RadioGroupItem value="experience" id="experience" />
          <Label htmlFor="experience">Insufficient experience</Label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RadioGroupItem value="culture" id="culture" />
          <Label htmlFor="culture">Culture mismatch</Label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RadioGroupItem value="salary" id="salary" />
          <Label htmlFor="salary">Salary expectations</Label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RadioGroupItem value="other" id="other" />
          <Label htmlFor="other">Other reason</Label>
        </div>
      </RadioGroup>
    </fieldset>
  ),
};
