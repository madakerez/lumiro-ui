import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiFormFieldComponent } from './form-field.component';
import { LuiInputDirective } from '../input/input.component';
import { LuiTextareaDirective } from '../textarea/textarea.component';

const meta: Meta<LuiFormFieldComponent> = {
  title: 'Forms/FormField',
  component: LuiFormFieldComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LuiInputDirective, LuiTextareaDirective] })],
};
export default meta;
type Story = StoryObj<LuiFormFieldComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <lui-form-field label="Full name" fieldId="name" style="max-width: 320px;">
        <input lui-input id="name" placeholder="Jan Kowalski" />
      </lui-form-field>
    `,
  }),
};

export const WithDescription: Story = {
  render: () => ({
    template: `
      <lui-form-field label="Email" description="Use the candidate's business email address." fieldId="email" style="max-width: 320px;">
        <input lui-input id="email" type="email" placeholder="jan@example.com" />
      </lui-form-field>
    `,
  }),
};

export const Required: Story = {
  render: () => ({
    template: `
      <lui-form-field label="Email" [required]="true" fieldId="email-req" style="max-width: 320px;">
        <input lui-input id="email-req" type="email" placeholder="jan@example.com" />
      </lui-form-field>
    `,
  }),
};

export const WithError: Story = {
  render: () => ({
    template: `
      <lui-form-field label="Email" [required]="true" error="Enter a valid email address" fieldId="email-err" style="max-width: 320px;">
        <input lui-input id="email-err" aria-invalid="true" value="not-an-email" />
      </lui-form-field>
    `,
  }),
};

export const WithTextarea: Story = {
  render: () => ({
    template: `
      <lui-form-field label="Interview notes" description="Describe how the interview went and your impressions." fieldId="notes" style="max-width: 400px;">
        <textarea lui-textarea id="notes" placeholder="The candidate demonstrated..."></textarea>
      </lui-form-field>
    `,
  }),
};

export const FormLayout: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 20px; max-width: 400px;">
        <lui-form-field label="Full name" [required]="true" fieldId="f-name">
          <input lui-input id="f-name" placeholder="Jan Kowalski" />
        </lui-form-field>
        <lui-form-field label="Email" [required]="true" fieldId="f-email">
          <input lui-input id="f-email" type="email" placeholder="jan@example.com" />
        </lui-form-field>
        <lui-form-field label="Phone" fieldId="f-phone">
          <input lui-input id="f-phone" type="tel" placeholder="+48 123 456 789" />
        </lui-form-field>
        <lui-form-field label="Position" description="Which position is the candidate applying for." fieldId="f-pos">
          <input lui-input id="f-pos" placeholder="Senior Frontend Developer" />
        </lui-form-field>
        <lui-form-field label="Notes" fieldId="f-notes">
          <textarea lui-textarea id="f-notes" placeholder="Additional information..."></textarea>
        </lui-form-field>
      </div>
    `,
  }),
};
