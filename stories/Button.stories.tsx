import type {Meta,StoryObj} from '@storybook/react';
import {Button} from '../src';
const meta={title:'Components/Button',component:Button,tags:['autodocs'],args:{children:'Action'},argTypes:{variant:{control:'select',options:['primary','secondary','subtle']}}} satisfies Meta<typeof Button>;
export default meta;type Story=StoryObj<typeof meta>;
export const Secondary:Story={};export const Primary:Story={args:{variant:'primary'}};export const Subtle:Story={args:{variant:'subtle'}};export const Disabled:Story={args:{disabled:true,variant:'primary'}};
