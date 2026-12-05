import type {Meta,StoryObj} from '@storybook/react';
import {Surface} from '../src';
const meta={title:'Components/Surface',component:Surface,tags:['autodocs'],args:{children:'Surface content',style:{minHeight:80,width:240}}} satisfies Meta<typeof Surface>;
export default meta;type Story=StoryObj<typeof meta>;export const Default:Story={};export const Subtle:Story={args:{subtle:true}};
