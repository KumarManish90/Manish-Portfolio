import type { ReactNode } from 'react';
export function SectionContainer({id,children,className=''}:{id?:string;children:ReactNode;className?:string}){return <section id={id} className={`section-shell ${className}`}>{children}</section>}
