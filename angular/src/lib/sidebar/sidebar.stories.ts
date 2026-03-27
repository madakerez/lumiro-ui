import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, LayoutDashboard, Users, Briefcase, Calendar, BarChart2, Settings, Bell } from 'lucide-angular';
import { LuiSidebarComponent, LuiSidebarSectionComponent, LuiSidebarItemComponent } from './sidebar.component';

const meta: Meta = {
  title: 'Layout/Sidebar',
  decorators: [
    moduleMetadata({
      imports: [
        LuiSidebarComponent, LuiSidebarSectionComponent, LuiSidebarItemComponent,
        LucideAngularModule.pick({ LayoutDashboard, Users, Briefcase, Calendar, BarChart2, Settings, Bell }),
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
      <lui-sidebar style="height: 500px; border-right: 1px solid var(--lui-border); background: var(--lui-bg-card);">
        <div style="padding: 16px 20px; font-family: var(--lui-font-serif); font-size: 18px; font-weight: 700; color: var(--lui-color-primary);">
          Lumiro
        </div>

        <lui-sidebar-section>
          <lui-sidebar-item [active]="true">
            <lucide-icon icon [img]="LayoutDashboard" [size]="18" />
            Dashboard
          </lui-sidebar-item>
          <lui-sidebar-item badge="24">
            <lucide-icon icon [img]="Users" [size]="18" />
            Candidates
          </lui-sidebar-item>
          <lui-sidebar-item badge="3">
            <lucide-icon icon [img]="Briefcase" [size]="18" />
            Jobs
          </lui-sidebar-item>
          <lui-sidebar-item>
            <lucide-icon icon [img]="Calendar" [size]="18" />
            Interviews
          </lui-sidebar-item>
          <lui-sidebar-item>
            <lucide-icon icon [img]="BarChart2" [size]="18" />
            Reports
          </lui-sidebar-item>
        </lui-sidebar-section>

        <lui-sidebar-section label="Settings">
          <lui-sidebar-item>
            <lucide-icon icon [img]="Settings" [size]="18" />
            Settings
          </lui-sidebar-item>
        </lui-sidebar-section>
      </lui-sidebar>
    `,
    props: { LayoutDashboard, Users, Briefcase, Calendar, BarChart2, Settings, Bell },
  }),
};
