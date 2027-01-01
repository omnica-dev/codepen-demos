import React from 'react';
import {Badge} from '../ui/index.jsx';
import {Grid} from '../layout/index.jsx';
import {SearchFilter} from '../business/index.jsx';
export function RoadmapBadge({status}){const road=/roadmap/i.test(status||'');return <Badge tone={road?'amber':'pine'}>{road?'Roadmap — not yet built':status||'Built'}</Badge>}
export function DepartmentCard({dept}){return <a className="oc-card oc-card-link" href={`#/departments/${dept.slug}`}><Badge>{dept.freq?dept.freq+' FM':'Department'}</Badge><h3>{dept.name}</h3><p>{dept.tagline||dept.mission}</p><p className="oc-hint">{dept.built?.length??dept.builtCount??''} built{dept.roadmap?` · ${dept.roadmap.length} roadmap`:''}</p></a>}
export function ProductCard({product}){return <article className="oc-card"><RoadmapBadge status={product.status}/><h3>{product.name}</h3><p>{product.description}</p>{product.href&&<a href={product.href}>Open demo →</a>}</article>}
export function CatalogGrid({products=[]}){return <><SearchFilter items={products} keys={['name','description']} placeholder="Search products…"/><Grid>{products.map(p=><ProductCard key={p.name} product={p}/>)}</Grid></>}
