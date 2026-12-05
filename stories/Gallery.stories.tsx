import type {Meta,StoryObj} from '@storybook/react';
import {Gallery} from '../demo/Gallery';
import galleryCss from '../demo/gallery.css?inline';
const meta={title:'Overview/Design System',component:Gallery,parameters:{layout:'fullscreen'}} satisfies Meta<typeof Gallery>;
export default meta;type Story=StoryObj<typeof meta>;
export const ReferenceGallery:Story={render:()=> <><style>{galleryCss}</style><Gallery/></>};
