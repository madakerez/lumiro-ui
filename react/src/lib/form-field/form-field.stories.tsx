import type { Meta, StoryObj } from '@storybook/react';
import { FormField } from './form-field';
import { Input } from '../input/input';
import { Textarea } from '../textarea/textarea';

const meta: Meta<typeof FormField> = {
  title: 'Form/FormField',
  component: FormField,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  render: () => (
    <FormField label="Full name" fieldId="name" style={{ maxWidth: 320 }}>
      <Input id="name" placeholder="Jan Kowalski" />
    </FormField>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <FormField
      label="Email"
      description="Use the candidate's work email address."
      fieldId="email"
      style={{ maxWidth: 320 }}
    >
      <Input id="email" type="email" placeholder="jan@example.com" />
    </FormField>
  ),
};

export const Required: Story = {
  render: () => (
    <FormField label="Email" required fieldId="email-req" style={{ maxWidth: 320 }}>
      <Input id="email-req" type="email" placeholder="jan@example.com" />
    </FormField>
  ),
};

export const WithError: Story = {
  render: () => (
    <FormField
      label="Email"
      required
      error="Please enter a valid email address"
      fieldId="email-err"
      style={{ maxWidth: 320 }}
    >
      <Input id="email-err" aria-invalid="true" defaultValue="not-an-email" />
    </FormField>
  ),
};

export const WithTextarea: Story = {
  render: () => (
    <FormField
      label="Interview notes"
      description="Describe the interview and your impressions."
      fieldId="notes"
      style={{ maxWidth: 400 }}
    >
      <Textarea id="notes" placeholder="The candidate demonstrated..." />
    </FormField>
  ),
};

export const FormLayout: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 400 }}>
      <FormField label="Full name" required fieldId="f-name">
        <Input id="f-name" placeholder="Jan Kowalski" />
      </FormField>
      <FormField label="Email" required fieldId="f-email">
        <Input id="f-email" type="email" placeholder="jan@example.com" />
      </FormField>
      <FormField label="Phone" fieldId="f-phone">
        <Input id="f-phone" type="tel" placeholder="+48 123 456 789" />
      </FormField>
      <FormField label="Position" description="Which position is the candidate applying for." fieldId="f-pos">
        <Input id="f-pos" placeholder="Senior Frontend Developer" />
      </FormField>
      <FormField label="Notes" fieldId="f-notes">
        <Textarea id="f-notes" placeholder="Additional information..." />
      </FormField>
    </div>
  ),
};
