import {useState} from 'react';
import type {Meta,StoryObj} from '@storybook/react';
import {Switch} from '../src';
const meta={title:'Components/Switch',component:Switch,tags:['autodocs'],args:{label:'Notifications',checked:false,onChange:()=>{}}} satisfies Meta<typeof Switch>;
export default meta;type Story=StoryObj<typeof meta>;
function Interactive(args:React.ComponentProps<typeof Switch>){const [checked,setChecked]=useState(args.checked);return <Switch {...args} checked={checked} onChange={v=>{setChecked(v);args.onChange(v)}}/>}
export const Off:Story={render:args=><Interactive key={String(args.checked)} {...args}/>};export const On:Story={...Off,args:{checked:true}};export const Disabled:Story={args:{disabled:true}};
