import type {Meta,StoryObj} from '@storybook/react';
import {Label} from '../src';
const meta={title:'Components/Label',component:Label,tags:['autodocs'],args:{children:'Label',count:616}} satisfies Meta<typeof Label>;
export default meta;type Story=StoryObj<typeof meta>;export const Solid:Story={};export const Soft:Story={args:{appearance:'soft'}};export const Green:Story={args:{tone:'green'}};export const Purple:Story={args:{tone:'purple'}};
