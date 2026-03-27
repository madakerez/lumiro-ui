import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LuiPageHeaderComponent, LuiPageTitleComponent, LuiPageDescriptionComponent } from './page-layout.component';
import { LuiButtonDirective } from '../button/button.component';
import { LuiBreadcrumbComponent, LuiBreadcrumbItemComponent, LuiBreadcrumbSeparatorComponent } from '../breadcrumb/breadcrumb.component';

const meta: Meta = {
  title: 'Layout/PageLayout',
  decorators: [
    moduleMetadata({
      imports: [
        LuiPageHeaderComponent, LuiPageTitleComponent, LuiPageDescriptionComponent,
        LuiButtonDirective, LuiBreadcrumbComponent, LuiBreadcrumbItemComponent, LuiBreadcrumbSeparatorComponent,
      ],
    }),
  ],
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => ({
    template: `
      <lui-page-header style="max-width: 800px;">
        <lui-breadcrumb breadcrumb>
          <lui-breadcrumb-item><a href="#">Jobs</a></lui-breadcrumb-item>
          <lui-breadcrumb-separator />
          <lui-breadcrumb-item [active]="true">Senior Frontend Developer</lui-breadcrumb-item>
        </lui-breadcrumb>
        <lui-page-title title>Senior Frontend Developer</lui-page-title>
        <lui-page-description description>Warsaw - Full-time - Engineering</lui-page-description>
        <button lui-button>Add candidate</button>
        <button lui-button variant="outline">Edit</button>
      </lui-page-header>
    `,
  }),
};

export const Simple: Story = {
  render: () => ({
    template: `
      <lui-page-header style="max-width: 800px;">
        <lui-page-title title>Dashboard</lui-page-title>
        <lui-page-description description>Recruitment activity summary</lui-page-description>
      </lui-page-header>
    `,
  }),
};
