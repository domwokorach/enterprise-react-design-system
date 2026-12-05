import type { Meta, StoryObj } from '@storybook/react';
import { AccordionDemo, AnimatedIconDemo, ChartsDemo, CommandDemo, DrawerDemo, PopoverDemo, ProgressDemo, SidebarDemo, SortableDemo, ToastDemo } from '../../apps/showcase/src/animated';

const meta: Meta = {
  title: 'Motion Design/Animated components',
  parameters: { layout: 'padded', docs: { description: { component: 'Switch the Motion toolbar item to Reduced motion to compare. All values come from motion tokens.' } } },
};
export default meta;

export const AnimatedIcons: StoryObj = { render: () => <AnimatedIconDemo /> };
export const Accordion: StoryObj = { render: () => <AccordionDemo multiple /> };
export const Progress: StoryObj = { render: () => <ProgressDemo /> };
export const Toasts: StoryObj = { render: () => <ToastDemo /> };
export const Drawer: StoryObj = { render: () => <DrawerDemo /> };
export const Popover: StoryObj = { render: () => <PopoverDemo /> };
export const CommandPalette: StoryObj = { render: () => <CommandDemo /> };
export const Sidebar: StoryObj = { render: () => <SidebarDemo /> };
export const Charts: StoryObj = { render: () => <ChartsDemo /> };
export const DragAndDrop: StoryObj = { render: () => <SortableDemo /> };
