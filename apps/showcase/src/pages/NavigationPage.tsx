import { useState } from 'react';
import { ActionMenu, Button, CommandPalette, Dropdown, Pagination, Sidebar, Tab, TabList, TabPanel, Tabs, useCommandShortcut, type SidebarItem } from '@/index';
import { PageHeader, Section } from '../components';
import { demoCommands } from '../animated';

const pages = [
  { id: 'dash', label: 'Dashboard', icon: 'home' as const },
  { id: 'projects', label: 'Projects', icon: 'folder' as const },
  { id: 'people', label: 'People', icon: 'people' as const },
  { id: 'reports', label: 'Reports', icon: 'document' as const },
  { id: 'settings', label: 'Settings', icon: 'settings' as const },
];

export function NavigationPage() {
  const [current, setCurrent] = useState('dash');
  const [collapsed, setCollapsed] = useState(false);
  const [page, setPage] = useState(3);
  const [palette, setPalette] = useState(false);
  const [last, setLast] = useState('');
  useCommandShortcut(() => setPalette(true));
  const items: SidebarItem[] = pages.map((p) => ({ ...p, current: p.id === current, onSelect: () => setCurrent(p.id) }));
  const label = pages.find((p) => p.id === current)?.label;
  return (
    <>
      <PageHeader title="Navigation patterns" description="Sidebar, tabs, menus, pagination and the command palette, each with its keyboard behaviour." />
      <Section title="Sidebar navigation" description="Collapse with the chevron. Labels remain available to assistive technology and as tooltips when collapsed.">
        <div className="demo-sidebar-frame">
          <Sidebar label="Application" items={items} collapsed={collapsed} onCollapsedChange={setCollapsed} header="Acme" />
          <div className="demo-sidebar-content">
            <h3 style={{ marginTop: 0 }}>{label}</h3>
            <p>
              Tab reaches the toggle and each link once. Enter activates. The current page is exposed with <code>aria-current=&quot;page&quot;</code>.
            </p>
          </div>
        </div>
      </Section>
      <Section title="Tabs" description="Left and Right move between tabs, Home and End jump. The indicator slides.">
        <Tabs defaultValue="activity">
          <TabList aria-label="Project sections">
            <Tab value="activity">Activity</Tab>
            <Tab value="files">Files</Tab>
            <Tab value="members">Members</Tab>
            <Tab value="settings">Settings</Tab>
          </TabList>
          <TabPanel value="activity">Recent activity.</TabPanel>
          <TabPanel value="files">Shared files.</TabPanel>
          <TabPanel value="members">Members and roles.</TabPanel>
          <TabPanel value="settings">Project settings.</TabPanel>
        </Tabs>
      </Section>
      <Section title="Menus" description="Menu button (popup) and an always-visible action list.">
        <div className="demo-grid-2">
          <Dropdown
            items={[
              { id: 'a', label: 'Rename', icon: 'edit' },
              { id: 'b', label: 'Move', icon: 'move' },
              { id: 'c', label: 'Archive', icon: 'archive', separatorBefore: true },
            ]}
          >
            Project actions
          </Dropdown>
          <ActionMenu
            heading="View"
            items={[
              { label: 'List', icon: 'document', selected: true, onSelect: () => undefined },
              { label: 'Board', icon: 'clipboard', onSelect: () => undefined },
            ]}
          />
        </div>
      </Section>
      <Section title="Pagination">
        <Pagination page={page} pageCount={12} onPageChange={setPage} />
      </Section>
      <Section title="Command palette" description="Cmd/Ctrl+K opens it from any page of the portal.">
        <Button icon="search" onClick={() => setPalette(true)}>
          Search commands
        </Button>
        <p role="status" className="demo-note">
          {last && `Ran: ${last}`}
        </p>
        <CommandPalette open={palette} onClose={() => setPalette(false)} commands={demoCommands(setLast)} />
      </Section>
    </>
  );
}
