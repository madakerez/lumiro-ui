import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { LuiKanbanBoardComponent, KanbanColumn } from './kanban.component';

const meta: Meta<LuiKanbanBoardComponent> = {
  title: 'ATS/KanbanBoard',
  component: LuiKanbanBoardComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [DragDropModule] })],
};
export default meta;
type Story = StoryObj<LuiKanbanBoardComponent>;

const pipeline: KanbanColumn<{ name: string; role: string }>[] = [
  { id: 'applied', title: 'Applied', items: [
    { name: 'Piotr Zielinski', role: 'DevOps' },
    { name: 'Ewa Mazur', role: 'Backend' },
  ]},
  { id: 'screening', title: 'Screening', items: [
    { name: 'Jan Nowak', role: 'Backend' },
  ]},
  { id: 'interview', title: 'Interview', items: [
    { name: 'Anna Kowalczyk', role: 'Frontend' },
    { name: 'Kasia Dabrowska', role: 'QA' },
  ]},
  { id: 'offer', title: 'Offer', items: [
    { name: 'Marta Wisniewska', role: 'Design' },
  ]},
  { id: 'hired', title: 'Hired', items: [] },
];

export const Default: Story = {
  render: () => ({
    template: `
      <lui-kanban-board [columns]="columns" style="max-width: 100%; overflow-x: auto;">
        <!-- Card rendering would be done via ng-template in real usage -->
      </lui-kanban-board>
      <p style="margin-top: 16px; font-size: var(--lui-text-xs); color: var(--lui-fg-muted);">
        Drag and drop between columns. In real app, cards render via CandidateCard component.
      </p>
    `,
    props: { columns: pipeline },
  }),
};
