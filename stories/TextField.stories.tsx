import type {Meta,StoryObj} from '@storybook/react';
import {TextField} from '../src';
const meta={title:'Components/TextField',component:TextField,tags:['autodocs'],args:{label:'Form field',placeholder:'Placeholder text'}} satisfies Meta<typeof TextField>;
export default meta;type Story=StoryObj<typeof meta>;
export const Default:Story={};export const WithHelp:Story={args:{helperText:'Form field helper text'}};export const Invalid:Story={args:{required:true,error:'Enter a value'}};export const Disabled:Story={args:{disabled:true}};
