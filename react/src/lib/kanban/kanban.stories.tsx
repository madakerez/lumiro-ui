import { useState, useCallback } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  KanbanBoard,
  type KanbanColumn,
  type KanbanMoveEvent,
} from './kanban';

const meta: Meta = {
  title: 'ATS/KanbanBoard',
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

interface Candidate {
  id: string;
  name: string;
  role: string;
}

const initialPipeline: KanbanColumn<Candidate>[] = [
  {
    id: 'applied',
    title: 'Applied',
    items: [
      { id: '1', name: 'Piotr Zielinski', role: 'DevOps' },
      { id: '2', name: 'Ewa Mazur', role: 'Backend' },
    ],
  },
  {
    id: 'screening',
    title: 'Screening',
    items: [{ id: '3', name: 'Jan Nowak', role: 'Backend' }],
  },
  {
    id: 'interview',
    title: 'Interview',
    items: [
      { id: '4', name: 'Anna Kowalczyk', role: 'Frontend' },
      { id: '5', name: 'Kasia Dabrowska', role: 'QA' },
    ],
  },
  {
    id: 'offer',
    title: 'Offer',
    items: [{ id: '6', name: 'Marta Wisniewska', role: 'Design' }],
  },
  { id: 'hired', title: 'Hired', items: [] },
];

function KanbanDemo() {
  const [columns, setColumns] = useState(initialPipeline);

  const handleMove = useCallback((event: KanbanMoveEvent<Candidate>) => {
    setColumns((prev) => {
      const next = prev.map((col) => ({
        ...col,
        items: [...col.items],
      }));

      const fromCol = next.find((c) => c.id === event.fromColumnId);
      const toCol = next.find((c) => c.id === event.toColumnId);
      if (!fromCol || !toCol) return prev;

      const [item] = fromCol.items.splice(event.fromIndex, 1);
      if (item) {
        toCol.items.splice(event.toIndex, 0, item);
      }

      return next;
    });
  }, []);

  return (
    <div style={{ maxWidth: '100%', overflowX: 'auto' }}>
      <KanbanBoard
        columns={columns}
        onMove={handleMove}
        getItemId={(item) => item.id}
        renderCard={(item) => (
          <div
            style={{
              padding: '12px',
              background: 'var(--lui-bg-card, #fff)',
              border: '1px solid var(--lui-border, #e5e5e5)',
              borderRadius: '8px',
            }}
          >
            <div style={{ fontWeight: 500, fontSize: '14px' }}>
              {item.name}
            </div>
            <div
              style={{
                fontSize: '12px',
                color: 'var(--lui-fg-muted, #888)',
                marginTop: '4px',
              }}
            >
              {item.role}
            </div>
          </div>
        )}
      />
      <p
        style={{
          marginTop: '16px',
          fontSize: '12px',
          color: 'var(--lui-fg-muted)',
        }}
      >
        Drag and drop between columns. In a real app, cards render via
        CandidateCard component.
      </p>
    </div>
  );
}

export const Default: Story = {
  render: () => <KanbanDemo />,
};
