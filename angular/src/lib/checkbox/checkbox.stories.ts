import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiCheckboxComponent } from './checkbox.component';
import { LuiLabelDirective } from '../label/label.component';
import { LucideAngularModule, Check, Minus } from 'lucide-angular';

const meta: Meta<LuiCheckboxComponent> = {
  title: 'Primitives/Checkbox',
  component: LuiCheckboxComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [LuiLabelDirective, LucideAngularModule.pick({ Check, Minus })],
    }),
  ],
};
export default meta;
type Story = StoryObj<LuiCheckboxComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 8px;">
        <lui-checkbox />
        <label lui-label style="cursor: pointer;">Agree to terms</label>
      </div>
    `,
  }),
};

export const Checked: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 8px;">
        <lui-checkbox [checked]="true" />
        <label lui-label>Checked</label>
      </div>
    `,
  }),
};

export const Indeterminate: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 8px;">
        <lui-checkbox [indeterminate]="true" />
        <label lui-label>Select all candidates</label>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <lui-checkbox [disabled]="true" />
          <label lui-label>Disabled unchecked</label>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <lui-checkbox [checked]="true" [disabled]="true" />
          <label lui-label>Disabled checked</label>
        </div>
      </div>
    `,
  }),
};

export const Group: Story = {
  render: () => ({
    template: `
      <fieldset style="border: none; display: flex; flex-direction: column; gap: 10px;">
        <legend style="font-weight: var(--lui-weight-semibold); margin-bottom: 8px;">Pipeline stages to include</legend>
        <div style="display: flex; align-items: center; gap: 8px;">
          <lui-checkbox [checked]="true" />
          <label lui-label>Applied</label>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <lui-checkbox [checked]="true" />
          <label lui-label>Screening</label>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <lui-checkbox />
          <label lui-label>Interview</label>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <lui-checkbox />
          <label lui-label>Offer</label>
        </div>
      </fieldset>
    `,
  }),
};
