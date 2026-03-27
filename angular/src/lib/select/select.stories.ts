import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiSelectImports } from './select.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta = {
  title: 'Primitives/Select',
  decorators: [moduleMetadata({ imports: [...LuiSelectImports, LuiLabelDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="max-width: 280px;">
        <brn-select placeholder="Select stage...">
          <button brnSelectTrigger>
            <brn-select-value />
          </button>
          <brn-select-content>
            <div brnOption value="applied">Applied</div>
            <div brnOption value="screening">Screening</div>
            <div brnOption value="interview">Interview</div>
            <div brnOption value="offer">Offer</div>
            <div brnOption value="hired">Hired</div>
          </brn-select-content>
        </brn-select>
      </div>
    `,
  }),
};

export const WithLabel: Story = {
  render: () => ({
    template: `
      <div style="max-width: 280px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Pipeline stage</label>
        <brn-select placeholder="Select stage...">
          <button brnSelectTrigger>
            <brn-select-value />
          </button>
          <brn-select-content>
            <div brnOption value="applied">Applied</div>
            <div brnOption value="screening">Screening</div>
            <div brnOption value="interview">Interview</div>
            <div brnOption value="offer">Offer</div>
            <div brnOption value="hired">Hired</div>
          </brn-select-content>
        </brn-select>
      </div>
    `,
  }),
};

export const WithGroups: Story = {
  render: () => ({
    template: `
      <div style="max-width: 280px;">
        <brn-select placeholder="Assign to...">
          <button brnSelectTrigger>
            <brn-select-value />
          </button>
          <brn-select-content>
            <div brnSelectGroup>
              <label brnSelectLabel>Recruiters</label>
              <div brnOption value="anna">Anna Kowalczyk</div>
              <div brnOption value="jan">Jan Nowak</div>
            </div>
            <div brnSelectGroup>
              <label brnSelectLabel>Hiring Managers</label>
              <div brnOption value="marta">Marta Wisniewska</div>
              <div brnOption value="piotr">Piotr Zielinski</div>
            </div>
          </brn-select-content>
        </brn-select>
      </div>
    `,
  }),
};
