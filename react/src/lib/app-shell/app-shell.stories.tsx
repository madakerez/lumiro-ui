import type { Meta, StoryObj } from '@storybook/react';
import { AppShell } from './app-shell';
import { Sidebar, SidebarSection, SidebarItem } from '../sidebar';
import { Header } from '../header';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  BarChart2,
  Settings,
  Bell,
  Search,
} from 'lucide-react';

const meta: Meta<typeof AppShell> = {
  title: 'Layout/AppShell',
  component: AppShell,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof AppShell>;

export const Default: Story = {
  render: () => (
    <div style={{ height: '600px', border: '1px solid var(--lui-border, #e5e5e5)' }}>
      <AppShell
        sidebar={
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
              <SidebarItem icon={<BarChart2 size={18} />}>
                Reports
              </SidebarItem>
            </SidebarSection>
            <SidebarSection label="Settings">
              <SidebarItem icon={<Settings size={18} />}>Settings</SidebarItem>
            </SidebarSection>
          </Sidebar>
        }
        header={
          <Header
            search={
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--lui-fg-muted)',
                  fontSize: '14px',
                }}
              >
                <Search size={16} />
                Search...
              </div>
            }
            actions={
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Bell size={18} />
              </div>
            }
          />
        }
      >
        <div style={{ padding: '24px' }}>
          <h1 style={{ margin: 0, fontSize: '24px' }}>Dashboard</h1>
          <p style={{ color: 'var(--lui-fg-muted)', marginTop: '8px' }}>
            Main content area
          </p>
        </div>
      </AppShell>
    </div>
  ),
};
