import type { Meta, StoryObj } from '@storybook/react';
import { Gallery } from '../demo/pages/Gallery';
import '../demo/gallery.css';

const meta = { title: 'Gallery/Complete gallery', component: Gallery, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof Gallery>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Overview: Story = {};
