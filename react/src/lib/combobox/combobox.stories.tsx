import { useState, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Combobox,
  ComboboxAnchor,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxContext,
} from './combobox';
import { Label } from '../label';
import { useContext } from 'react';

const meta: Meta = {
  title: 'Form/Combobox',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

const people = [
  { value: 'anna', label: 'Anna Kowalczyk' },
  { value: 'jan', label: 'Jan Nowak' },
  { value: 'marta', label: 'Marta Wisniewska' },
  { value: 'piotr', label: 'Piotr Zielinski' },
  { value: 'katarzyna', label: 'Katarzyna Dabrowska' },
];

function FilteredCombobox() {
  const [value, setValue] = useState('');

  return (
    <div
      style={{
        maxWidth: '320px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Assign to person</Label>
      <Combobox value={value} onValueChange={setValue}>
        <ComboboxAnchor>
          <ComboboxInput placeholder="Search team member..." />
          <ComboboxTrigger />
        </ComboboxAnchor>
        <ComboboxContent>
          <ComboboxList>
            {people.map((person) => (
              <ComboboxItem key={person.value} value={person.value}>
                {person.label}
              </ComboboxItem>
            ))}
            <ComboboxEmpty>No results found</ComboboxEmpty>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

export const Default: Story = {
  render: () => <FilteredCombobox />,
};

function GroupedCombobox() {
  const [value, setValue] = useState('');

  return (
    <div
      style={{
        maxWidth: '320px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Select position</Label>
      <Combobox value={value} onValueChange={setValue}>
        <ComboboxAnchor>
          <ComboboxInput placeholder="Search position..." />
          <ComboboxTrigger />
        </ComboboxAnchor>
        <ComboboxContent>
          <ComboboxList>
            <ComboboxGroup>
              <ComboboxLabel>Engineering</ComboboxLabel>
              <ComboboxItem value="fe">Senior Frontend Developer</ComboboxItem>
              <ComboboxItem value="be">Backend Engineer</ComboboxItem>
              <ComboboxItem value="devops">DevOps Engineer</ComboboxItem>
            </ComboboxGroup>
            <ComboboxGroup>
              <ComboboxLabel>Design</ComboboxLabel>
              <ComboboxItem value="pd">Product Designer</ComboboxItem>
              <ComboboxItem value="ux">UX Researcher</ComboboxItem>
            </ComboboxGroup>
            <ComboboxEmpty>No results</ComboboxEmpty>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

export const WithGroups: Story = {
  render: () => <GroupedCombobox />,
};
