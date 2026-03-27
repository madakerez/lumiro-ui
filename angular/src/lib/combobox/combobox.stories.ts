import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiComboboxImports } from './combobox.component';
import { LuiLabelDirective } from '../label/label.component';

const meta: Meta = {
  title: 'Forms/Combobox',
  decorators: [moduleMetadata({ imports: [...LuiComboboxImports, LuiLabelDirective] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <div style="max-width: 320px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Assign to person</label>
        <div brnCombobox>
          <div brnComboboxAnchor>
            <div brnComboboxInputWrapper>
              <input brnComboboxInput placeholder="Search team member..." />
            </div>
            <button brnComboboxTrigger></button>
          </div>
          <div brnComboboxContent>
            <div brnComboboxList>
              <div brnComboboxItem [value]="'anna'">Anna Kowalczyk</div>
              <div brnComboboxItem [value]="'jan'">Jan Nowak</div>
              <div brnComboboxItem [value]="'marta'">Marta Wisniewska</div>
              <div brnComboboxItem [value]="'piotr'">Piotr Zielinski</div>
              <div brnComboboxItem [value]="'katarzyna'">Katarzyna Dabrowska</div>
              <div brnComboboxEmpty>No results found</div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const WithGroups: Story = {
  render: () => ({
    template: `
      <div style="max-width: 320px; display: flex; flex-direction: column; gap: 6px;">
        <label lui-label>Select position</label>
        <div brnCombobox>
          <div brnComboboxAnchor>
            <div brnComboboxInputWrapper>
              <input brnComboboxInput placeholder="Search position..." />
            </div>
            <button brnComboboxTrigger></button>
          </div>
          <div brnComboboxContent>
            <div brnComboboxList>
              <div brnComboboxGroup>
                <div brnComboboxLabel>Engineering</div>
                <div brnComboboxItem [value]="'fe'">Senior Frontend Developer</div>
                <div brnComboboxItem [value]="'be'">Backend Engineer</div>
                <div brnComboboxItem [value]="'devops'">DevOps Engineer</div>
              </div>
              <div brnComboboxGroup>
                <div brnComboboxLabel>Design</div>
                <div brnComboboxItem [value]="'pd'">Product Designer</div>
                <div brnComboboxItem [value]="'ux'">UX Researcher</div>
              </div>
              <div brnComboboxEmpty>No results</div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};
