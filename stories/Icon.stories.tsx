import type {Meta,StoryObj} from '@storybook/react';
import {Icon,iconNames} from '../src';
const meta={title:'Foundations/Icon',component:Icon,tags:['autodocs'],args:{name:'info',size:24}} satisfies Meta<typeof Icon>;
export default meta;type Story=StoryObj<typeof meta>;
export const Default:Story={};export const All:Story={render:()=> <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(100px,1fr))',gap:20}}>{iconNames.map(name=><div key={name} style={{display:'grid',justifyItems:'center',gap:8}}><Icon name={name} size={24}/><span>{name}</span></div>)}</div>};
