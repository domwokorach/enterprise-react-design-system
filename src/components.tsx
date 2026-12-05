import { forwardRef, useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type HTMLAttributes } from 'react';
export type Tone = 'neutral' | 'info' | 'positive' | 'negative' | 'warning';
const cx = (...values: (string | false | undefined)[]) => values.filter(Boolean).join(' ');
const paths = {
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-11v6m0-10v.1',
  warning: 'M10.3 4.2 2.5 18a1.5 1.5 0 0 0 1.3 2.2h16.4a1.5 1.5 0 0 0 1.3-2.2L13.7 4.2a2 2 0 0 0-3.4 0ZM12 9v4m0 3v.1',
  check: 'm5 12 4 4L19 6', message: 'M4 4h16v12h-7l-5 4v-4H4zM8 8h8m-8 4h6',
  close: 'm6 6 12 12M18 6 6 18', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2z',
  file: 'M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8', mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  bell: 'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4', home: 'm3 10 9-7 9 7v11h-6v-7H9v7H3z',
  folder: 'M3 6h7l2 2h9v12H3z', copy: 'M8 8h13v13H8zM3 16V3h13', trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  edit: 'm4 16-1 5 5-1L20 8l-4-4zM14 6l4 4', logout: 'M11 4H4v16h7m3-12 5 4-5 4m-5-4h10',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  move: 'M12 3v18M3 12h18M9 6l3-3 3 3m-6 12 3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3',
  tag: 'M3 3h9l9 9-9 9-9-9zM8 8h.1', lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
  clipboard: 'M8 5H5v16h14V5h-3M8 3h8v5H8z', people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3zm15-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 4 4v2',
  archive: 'M3 4h18v5H3zM5 9v11h14V9m-10 4h6', help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM9 9a3 3 0 1 1 4 3c-1 1-1 1-1 2m0 3v.1',
  document: 'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',
} as const;
export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];
export function Icon({ name, size = 16 }: {name:IconName;size?:number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[name]}/></svg>;
}
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary'|'secondary'|'subtle'; icon?: IconName; }
export const Button = forwardRef<HTMLButtonElement,ButtonProps>(function Button({variant='secondary',icon,className,children,type='button',...props},ref){return <button {...props} ref={ref} type={type} className={cx('eds-button',`eds-button--${variant}`,className)}>{icon && <Icon name={icon}/>} {children}</button>});
export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> { label:string; helperText?:string; error?:string; }
export const TextField = forwardRef<HTMLInputElement,TextFieldProps>(function TextField({label,helperText,error,id,required,className,'aria-describedby':describedBy,...props},ref){
  const generated=useId(); const fieldId=id??generated; const helpId=fieldId+'-help'; const errorId=fieldId+'-error';
  const description=[describedBy,helperText&&helpId,error&&errorId].filter(Boolean).join(' ')||undefined;
  return <div className={cx('eds-field',error&&'eds-field--error',className)}><label htmlFor={fieldId}>{label}{required&&<span aria-hidden="true"> *</span>}</label><input {...props} id={fieldId} ref={ref} required={required} aria-invalid={error?true:props['aria-invalid']} aria-describedby={description}/>{helperText&&<span id={helpId} className="eds-field-help">{helperText}</span>}{error&&<span id={errorId} className="eds-field-error">{error}</span>}</div>;
});
const toneIcons:Record<Tone,IconName>={neutral:'message',info:'info',positive:'check',negative:'warning',warning:'warning'};
export function Message({tone='neutral',heading,children,announce=false}: {tone?:Tone;heading:string;children:ReactNode;announce?:boolean}) {return <div className={`eds-message eds-message--${tone}`} role={announce?(tone==='negative'?'alert':'status'):undefined}><Icon name={toneIcons[tone]}/><div><strong>{heading}</strong><div className="eds-message-body">{children}</div></div></div>}
export function Avatar({name,initials,icon,tone='neutral'}:{name:string;initials?:string;icon?:IconName;tone?:'neutral'|'blue'|'pale'}) {return <span className={`eds-avatar eds-avatar--${tone}`} role="img" aria-label={name}>{icon?<Icon name={icon}/>:<span aria-hidden="true">{initials??name.split(/\s+/).slice(0,2).map(n=>n.charAt(0)).join('').toUpperCase()}</span>}</span>}
export function Label({children,count,tone='blue',appearance='solid'}:{children:ReactNode;count?:number;tone?:'blue'|'green'|'purple';appearance?:'solid'|'soft'}){return <span className={`eds-label eds-label--${tone}-${appearance}`}><span className="eds-label-dot" aria-hidden="true"/>{children}{count!==undefined&&<span>{count}</span>}</span>}
export function Surface({subtle=false,className,...props}:HTMLAttributes<HTMLDivElement>&{subtle?:boolean}){return <div {...props} className={cx('eds-surface',subtle&&'eds-surface--subtle',className)}/>}
export function Switch({checked,onChange,label,disabled=false}:{checked:boolean;onChange:(checked:boolean)=>void;label:string;disabled?:boolean}){return <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} className="eds-switch" onClick={()=>onChange(!checked)}><span aria-hidden="true"/></button>}
export interface ActionItem { label:string; icon?:IconName; disabled?:boolean; selected?:boolean; onSelect:()=>void; separatorBefore?:boolean }
// A list of ordinary action buttons, not an ARIA menu: Tab/Shift+Tab are native.
export function ActionMenu({heading,items}:{heading:string;items:ActionItem[]}) {const id=useId();return <div className="eds-menu" role="group" aria-labelledby={id}><div id={id} className="eds-menu-heading">{heading}</div>{items.map(item=><div key={item.label} className={item.separatorBefore?'eds-menu-separator':undefined}><button type="button" disabled={item.disabled} aria-pressed={item.selected===undefined?undefined:item.selected} className="eds-menu-item" onClick={item.onSelect}>{item.icon&&<Icon name={item.icon}/>}<span>{item.label}</span></button></div>)}</div>}
export function ModalFrame({title,children,footer,onClose}:{title:string;children:ReactNode;footer?:ReactNode;onClose:()=>void}){return <><header className="eds-modal-header"><h2>{title}</h2><button className="eds-icon-button" type="button" onClick={onClose} aria-label="Close dialog"><Icon name="close"/></button></header><div className="eds-modal-body">{children}</div>{footer&&<footer className="eds-modal-footer">{footer}</footer>}</>}
export function Modal({open,title,children,footer,onClose}:{open:boolean;title:string;children:ReactNode;footer?:ReactNode;onClose:()=>void}){const ref=useRef<HTMLDialogElement>(null);useEffect(()=>{const el=ref.current;if(!el)return;if(open&&!el.open)el.showModal();else if(!open&&el.open)el.close();},[open]);return <dialog ref={ref} className="eds-modal" aria-label={title} onCancel={e=>{e.preventDefault();onClose();}}><ModalFrame title={title} footer={footer} onClose={onClose}>{children}</ModalFrame></dialog>}
