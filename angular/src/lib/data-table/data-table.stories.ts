import type { Meta, StoryObj } from '@storybook/angular';
import { LuiDataTableComponent, ColumnDef, PageState } from './data-table.component';

const meta: Meta<LuiDataTableComponent> = {
  title: 'Data/DataTable',
  component: LuiDataTableComponent,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<LuiDataTableComponent>;

const columns: ColumnDef[] = [
  { key: 'name', header: 'Candidate', sortable: true },
  { key: 'role', header: 'Position', sortable: true },
  { key: 'stage', header: 'Stage' },
  { key: 'applied', header: 'Applied', sortable: true },
  { key: 'source', header: 'Source' },
];

const candidates = [
  { id: 1, name: 'Anna Kowalczyk', role: 'Senior Frontend Developer', stage: 'Interview', applied: '2025-03-18', source: 'LinkedIn' },
  { id: 2, name: 'Jan Nowak', role: 'Backend Engineer', stage: 'Screening', applied: '2025-03-20', source: 'Indeed' },
  { id: 3, name: 'Marta Wisniewska', role: 'Product Designer', stage: 'Offer', applied: '2025-03-10', source: 'Referral' },
  { id: 4, name: 'Piotr Zielinski', role: 'DevOps Engineer', stage: 'Applied', applied: '2025-03-21', source: 'Career Page' },
  { id: 5, name: 'Katarzyna Dabrowska', role: 'QA Engineer', stage: 'Interview', applied: '2025-03-15', source: 'LinkedIn' },
];

export const Default: Story = {
  render: () => ({
    template: `<lui-data-table [columns]="columns" [data]="data" />`,
    props: { columns, data: candidates },
  }),
};

export const WithSelection: Story = {
  render: () => ({
    template: `<lui-data-table [columns]="columns" [data]="data" [selectable]="true" />`,
    props: { columns, data: candidates },
  }),
};

export const WithPagination: Story = {
  render: () => ({
    template: `<lui-data-table [columns]="columns" [data]="data" [selectable]="true" [pagination]="pagination" />`,
    props: {
      columns,
      data: candidates,
      pagination: { page: 1, pageSize: 5, total: 24 } as PageState,
    },
  }),
};

export const Empty: Story = {
  render: () => ({
    template: `<lui-data-table [columns]="columns" [data]="[]" emptyText="No candidates matching the filters" />`,
    props: { columns },
  }),
};
