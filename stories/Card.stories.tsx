import type { Meta, StoryObj } from '@storybook/react';
import { Button, Card, CardBody, CardFooter, CardHeader, Typography } from '../src';
const meta = { title: 'Components/Card', component: Card, tags: ['autodocs'] } satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { render: (args) => <Card {...args}><CardHeader title="Team plan" subtitle="Billed annually" /><CardBody><Typography>12 seats, 3 workspaces.</Typography></CardBody><CardFooter><Button>Manage</Button><Button variant="primary">Upgrade</Button></CardFooter></Card> };
export const Raised: Story = { args: { elevation: 'raised' }, render: Default.render };
