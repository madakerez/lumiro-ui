import type { Meta, StoryObj } from '@storybook/react';
import { Sidebar, SidebarSection, SidebarItem } from './sidebar';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  BarChart2,
  Settings,
} from 'lucide-react';

const meta: Meta<typeof Sidebar> = {
  title: 'Layout/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  render: () => (
    <Sidebar>
      <div
        style={{
          padding: '16px 20px',
          fontFamily: 'var(--lui-font-serif)',
          fontSize: '18px',
          fontWeight: 700,
          color: 'var(--lui-color-primary)',
        }}
      >
        Lumiro
      </div>

      <SidebarSection>
        <SidebarItem active icon={<LayoutDashboard size={18} />}>
          Dashboard
        </SidebarItem>
        <SidebarItem badge="24" icon={<Users size={18} />}>
          Candidates
        </SidebarItem>
        <SidebarItem badge="3" icon={<Briefcase size={18} />}>
          Jobs
        </SidebarItem>
        <SidebarItem icon={<Calendar size={18} />}>
          Interviews
        </SidebarItem>
        <SidebarItem icon={<BarChart2 size={18} />}>Reports</SidebarItem>
      </SidebarSection>

      <SidebarSection label="Settings">
        <SidebarItem icon={<Settings size={18} />}>Settings</SidebarItem>
      </SidebarSection>
    </Sidebar>
  ),
  decorators: [
    (Story) => (
      <div
        style={{
          height: '500px',
          borderRight: '1px solid var(--lui-border)',
          background: 'var(--lui-bg-card)',
          width: '260px',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const Collapsed: Story = {
  render: () => (
    <Sidebar collapsed>
      <div style={{ padding: '16px', textAlign: 'center', fontWeight: 700 }}>
        L
      </div>
      <SidebarSection>
        <SidebarItem active icon={<LayoutDashboard size={18} />}>
          Dashboard
        </SidebarItem>
        <SidebarItem icon={<Users size={18} />}>Candidates</SidebarItem>
        <SidebarItem icon={<Briefcase size={18} />}>Jobs</SidebarItem>
      </SidebarSection>
    </Sidebar>
  ),
  decorators: [
    (Story) => (
      <div
        style={{
          height: '400px',
          borderRight: '1px solid var(--lui-border)',
          background: 'var(--lui-bg-card)',
          width: '64px',
        }}
      >
        <Story />
      </div>
    ),
  ],
};
