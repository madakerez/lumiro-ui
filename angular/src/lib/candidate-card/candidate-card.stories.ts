import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiCandidateCardComponent, CandidateCardData } from './candidate-card.component';
import { LuiAvatarComponent } from '../avatar/avatar.component';
import { LuiBadgeComponent } from '../badge/badge.component';

const meta: Meta<LuiCandidateCardComponent> = {
  title: 'ATS/CandidateCard',
  component: LuiCandidateCardComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [LuiAvatarComponent, LuiBadgeComponent] })],
};
export default meta;
type Story = StoryObj<LuiCandidateCardComponent>;

const anna: CandidateCardData = {
  name: 'Anna Kowalczyk',
  role: 'Senior Frontend Developer',
  stage: 'Interview',
  stageVariant: 'default',
  tags: ['Angular', 'TypeScript', '5+ yrs'],
  appliedDate: '3 days ago',
  source: 'LinkedIn',
};

const jan: CandidateCardData = {
  name: 'Jan Nowak',
  role: 'Backend Engineer',
  stage: 'Screening',
  stageVariant: 'secondary',
  tags: ['NestJS', 'PostgreSQL'],
  appliedDate: '1 day ago',
};

const marta: CandidateCardData = {
  name: 'Marta Wisniewska',
  role: 'Product Designer',
  stage: 'Offer',
  stageVariant: 'success',
  tags: ['Figma', 'UX Research'],
  appliedDate: '2 weeks ago',
};

export const Default: Story = {
  args: { candidate: anna },
  render: args => ({
    props: args,
    template: `<lui-candidate-card [candidate]="candidate" style="max-width: 300px;" />`,
  }),
};

export const InKanban: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 16px;">
        <div style="width: 280px; display: flex; flex-direction: column; gap: 8px;">
          <div style="font-size: var(--lui-text-sm); font-weight: var(--lui-weight-semibold); padding: 8px 0; color: var(--lui-fg-muted);">
            Interview <span style="color: var(--lui-color-neutral-400);">2</span>
          </div>
          <lui-candidate-card [candidate]="anna" />
          <lui-candidate-card [candidate]="jan" />
        </div>
        <div style="width: 280px; display: flex; flex-direction: column; gap: 8px;">
          <div style="font-size: var(--lui-text-sm); font-weight: var(--lui-weight-semibold); padding: 8px 0; color: var(--lui-fg-muted);">
            Offer <span style="color: var(--lui-color-neutral-400);">1</span>
          </div>
          <lui-candidate-card [candidate]="marta" />
        </div>
      </div>
    `,
    props: { anna, jan, marta },
  }),
};

export const Minimal: Story = {
  args: {
    candidate: { name: 'Piotr Zielinski', role: 'QA Engineer' },
  },
  render: args => ({
    props: args,
    template: `<lui-candidate-card [candidate]="candidate" style="max-width: 280px;" />`,
  }),
};
