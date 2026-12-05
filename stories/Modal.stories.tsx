import {useState} from 'react';
import type {Meta,StoryObj} from '@storybook/react';
import {Button,Modal} from '../src';
const meta={title:'Components/Modal',component:Modal,tags:['autodocs'],args:{open:false,title:'Super modal title',children:'Configure your workspace settings.',onClose:()=>{}}} satisfies Meta<typeof Modal>;
export default meta;type Story=StoryObj<typeof meta>;
function Example(args:React.ComponentProps<typeof Modal>){const [open,setOpen]=useState(args.open);const close=()=>{setOpen(false);args.onClose()};return <><Button variant="primary" onClick={()=>setOpen(true)}>Open modal</Button><Modal {...args} open={open} onClose={close} footer={<><Button onClick={close}>Cancel</Button><Button variant="primary" onClick={close}>Apply</Button></>}/></>}
export const Interactive:Story={render:args=><Example key={String(args.open)} {...args}/>};
