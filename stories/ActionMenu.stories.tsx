import {useState} from 'react';
import type {Meta,StoryObj} from '@storybook/react';
import {ActionMenu} from '../src';
const meta={title:'Components/ActionMenu',component:ActionMenu,tags:['autodocs'],args:{heading:'Menu Heading',items:[{label:'Support',icon:'settings',onSelect:()=>{}},{label:'Edit',icon:'edit',disabled:true,onSelect:()=>{}},{label:'Sign',icon:'edit',onSelect:()=>{}}]}} satisfies Meta<typeof ActionMenu>;
export default meta;type Story=StoryObj<typeof meta>;
function Example(args:React.ComponentProps<typeof ActionMenu>){const [selected,setSelected]=useState('Sign');return <ActionMenu {...args} items={args.items.map(item=>({...item,selected:selected===item.label,onSelect:()=>{setSelected(item.label);item.onSelect()}}))}/>}
export const Interactive:Story={render:args=><Example {...args}/>};
