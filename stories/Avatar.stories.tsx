import type {Meta,StoryObj} from '@storybook/react';
import {Avatar} from '../src';
const meta={title:'Components/Avatar',component:Avatar,tags:['autodocs'],args:{name:'Jamie Morgan'}} satisfies Meta<typeof Avatar>;
export default meta;type Story=StoryObj<typeof meta>;export const Initials:Story={args:{tone:'blue'}};export const Document:Story={args:{name:'PDF document',initials:'PDF'}};export const Account:Story={args:{name:'Account',icon:'user',tone:'pale'}};
