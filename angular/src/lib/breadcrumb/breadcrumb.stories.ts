import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiBreadcrumbComponent, LuiBreadcrumbItemComponent, LuiBreadcrumbSeparatorComponent } from './breadcrumb.component';

const meta: Meta = {
  title: 'Composites/Breadcrumb',
  decorators: [moduleMetadata({ imports: [LuiBreadcrumbComponent, LuiBreadcrumbItemComponent, LuiBreadcrumbSeparatorComponent] })],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <lui-breadcrumb>
        <lui-breadcrumb-item><a href="#">Dashboard</a></lui-breadcrumb-item>
        <lui-breadcrumb-separator />
        <lui-breadcrumb-item><a href="#">Jobs</a></lui-breadcrumb-item>
        <lui-breadcrumb-separator />
        <lui-breadcrumb-item [active]="true">Senior Frontend Developer</lui-breadcrumb-item>
      </lui-breadcrumb>
    `,
  }),
};

export const TwoLevels: Story = {
  render: () => ({
    template: `
      <lui-breadcrumb>
        <lui-breadcrumb-item><a href="#">Candidates</a></lui-breadcrumb-item>
        <lui-breadcrumb-separator />
        <lui-breadcrumb-item [active]="true">Anna Kowalczyk</lui-breadcrumb-item>
      </lui-breadcrumb>
    `,
  }),
};
