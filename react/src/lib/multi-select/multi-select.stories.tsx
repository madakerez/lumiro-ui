import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MultiSelect, type MultiSelectOption } from './multi-select';
import { Label } from '../label';

const meta: Meta<typeof MultiSelect> = {
  title: 'Form/MultiSelect',
  component: MultiSelect,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof MultiSelect>;

const skillOptions: MultiSelectOption[] = [
  { value: 'angular', label: 'Angular' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'nestjs', label: 'NestJS' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'python', label: 'Python' },
  { value: 'go', label: 'Go' },
  { value: 'postgresql', label: 'PostgreSQL' },
  { value: 'mongodb', label: 'MongoDB' },
  { value: 'docker', label: 'Docker' },
  { value: 'aws', label: 'AWS' },
  { value: 'figma', label: 'Figma' },
];

function SkillsDemo() {
  const [value, setValue] = useState<string[]>([]);
  return (
    <div
      style={{
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Skills</Label>
      <MultiSelect
        options={skillOptions}
        value={value}
        onChange={setValue}
        placeholder="Add skills..."
      />
    </div>
  );
}

export const Skills: Story = {
  render: () => <SkillsDemo />,
};

const tagOptions: MultiSelectOption[] = [
  { value: 'senior', label: 'Senior' },
  { value: 'junior', label: 'Junior' },
  { value: 'mid', label: 'Mid' },
  { value: 'remote', label: 'Remote' },
  { value: 'on-site', label: 'On-site' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'vip', label: 'VIP' },
  { value: 'referral', label: 'Internal referral' },
];

function TagsDemo() {
  const [value, setValue] = useState<string[]>([]);
  return (
    <div
      style={{
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <Label>Candidate tags</Label>
      <MultiSelect
        options={tagOptions}
        value={value}
        onChange={setValue}
        placeholder="Add tags..."
      />
    </div>
  );
}

export const Tags: Story = {
  render: () => <TagsDemo />,
};
