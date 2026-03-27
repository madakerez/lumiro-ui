import type { Meta, StoryObj } from '@storybook/react';
import { DataTable, type ColumnDef, type PageState } from './data-table';

const meta: Meta<typeof DataTable> = {
  title: 'DataDisplay/DataTable',
  component: DataTable,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof DataTable>;

interface Candidate {
  id: number;
  name: string;
  role: string;
  stage: string;
  applied: string;
  source: string;
}

const columns: ColumnDef<Candidate>[] = [
  { key: 'name', header: 'Candidate', sortable: true },
  { key: 'role', header: 'Position', sortable: true },
  { key: 'stage', header: 'Stage' },
  { key: 'applied', header: 'Applied', sortable: true },
  { key: 'source', header: 'Source' },
];

const candidates: Candidate[] = [
  {
    id: 1,
    name: 'Anna Kowalczyk',
    role: 'Senior Frontend Developer',
    stage: 'Interview',
    applied: '2025-03-18',
    source: 'LinkedIn',
  },
  {
    id: 2,
    name: 'Jan Nowak',
    role: 'Backend Engineer',
    stage: 'Screening',
    applied: '2025-03-20',
    source: 'Indeed',
  },
  {
    id: 3,
    name: 'Marta Wisniewska',
    role: 'Product Designer',
    stage: 'Offer',
    applied: '2025-03-10',
    source: 'Referral',
  },
  {
    id: 4,
    name: 'Piotr Zielinski',
    role: 'DevOps Engineer',
    stage: 'Applied',
    applied: '2025-03-21',
    source: 'Career Page',
  },
  {
    id: 5,
    name: 'Katarzyna Dabrowska',
    role: 'QA Engineer',
    stage: 'Interview',
    applied: '2025-03-15',
    source: 'LinkedIn',
  },
];

export const Default: Story = {
  args: {
    columns,
    data: candidates,
  },
};

export const WithSelection: Story = {
  args: {
    columns,
    data: candidates,
    selectable: true,
  },
};

export const WithPagination: Story = {
  args: {
    columns,
    data: candidates,
    selectable: true,
    pagination: { page: 1, pageSize: 5, total: 24 } as PageState,
  },
};

export const Empty: Story = {
  args: {
    columns,
    data: [],
    emptyText: 'No candidates matching the filters',
  },
};
