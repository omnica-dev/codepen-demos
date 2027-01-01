import React from 'react';
import {Button} from '../ui/index.jsx';
export function Container({children,className=''}){return <div className={`oc-container ${className}`}>{children}</div>}
export function Section({eyebrow,title,lede,children,id}){return <section className="oc-section" id={id}>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}{title&&<h2>{title}</h2>}{lede&&<p className="lede">{lede}</p>}{children}</section>}
export function Grid({children,min=240}){return <div className="oc-grid" style={{'--oc-min':min+'px'}}>{children}</div>}
export function Header({brand='Omnica',links=[],cta}){return <header className="oc-header"><a className="oc-brand" href="#/">{brand}</a><nav aria-label="Primary">{links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</nav>{cta}</header>}
export const Nav=Header;
export function Footer({note='Omnica by Alonza Searer — omni, we can build anything',links=[]}){return <footer className="oc-footer"><p>{note}</p><nav aria-label="Footer">{links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</nav></footer>}
export function Hero({eyebrow,title,lede,primary,secondary}){return <section className="oc-hero">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{lede&&<p className="lede">{lede}</p>}<div className="oc-actions">{primary}{secondary}</div></section>}
export function Sidebar({title,items,children}){return <div className="oc-sidebar-layout"><aside aria-label={title}><h2>{title}</h2><ul>{items.map(it=><li key={it.href}><a href={it.href} aria-current={it.active?'page':undefined}>{it.label}</a></li>)}</ul></aside><div>{children}</div></div>}
export function PageShell({header,footer,children}){return <>{header}<main className="oc-container">{children}</main>{footer}</>}
