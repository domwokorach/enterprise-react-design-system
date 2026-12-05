import type { Meta, StoryObj } from '@storybook/react';
import { Tab, TabList, TabPanel, Tabs } from './index.js';
const meta = { title: 'Components/Tabs', component: Tabs, tags: ['autodocs'], args: { defaultValue: 'one', children: null } } satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
const body = (
  <>
    <TabList aria-label="Sections">
      <Tab value="one">Overview</Tab>
      <Tab value="two">Members</Tab>
      <Tab value="three" disabled>
        Disabled
      </Tab>
    </TabList>
    <TabPanel value="one">Overview content.</TabPanel>
    <TabPanel value="two">Members content.</TabPanel>
  </>
);
export const Automatic: Story = { args: { children: body } };
export const Manual: Story = { args: { activation: 'manual', children: body } };
