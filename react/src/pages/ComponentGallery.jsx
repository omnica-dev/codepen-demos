
import React,{useState} from 'react';
import * as C from '../components/index.js';
import {DEPARTMENTS} from '../data/departments.js';
export default function ComponentGallery(){
 const [modal,setModal]=useState(false);const [toast,setToast]=useState('');const [on,setOn]=useState(true);const [vol,setVol]=useState(50);const [page,setPage]=useState(2);
 return <main className="wrap"><p className="eyebrow">Omnica design system</p><h1>Component Gallery</h1><p className="lede">Every reusable component, live. Docs: <code>docs/COMPONENTS.md</code>. Placeholder/simulated items are labeled.</p>
 <C.Section title="UI"><div className="oc-actions"><C.Button>Primary</C.Button><C.Button variant="amber">Amber</C.Button><C.Button variant="ghost">Ghost</C.Button><C.Button variant="danger">Danger</C.Button><C.Badge>Badge</C.Badge><C.Badge tone="amber">Roadmap</C.Badge><C.Avatar name="Alonza Searer"/><C.Spinner/></div>
 <C.Grid><C.Card title="Card">Reusable surface with optional footer.</C.Card><C.Card title="Linked card" href="#/radio">Whole card is a link.</C.Card></C.Grid>
 <C.Input label="Email" type="email" hint="We never share it." placeholder="you@business.com"/><C.Textarea label="Message"/><C.Select label="Plan" options={['$249 landing page','$499 Starter','$749 Business']}/>
 <C.Checkbox label="Add booking" description="$49/mo after 14-day pilot"/><C.Radio name="g" label="Option A"/><C.Radio name="g" label="Option B"/>
 <C.Switch label="Notifications" checked={on} onChange={setOn}/><C.Slider label="Volume" value={vol} onChange={setVol} unit="%"/>
 <div className="oc-actions"><C.Button onClick={()=>setModal(true)}>Open modal</C.Button><C.Button variant="ghost" onClick={()=>setToast('Saved (demo)')}>Show toast</C.Button><C.Tooltip label="Clear pricing, no surprises">Hover / focus me</C.Tooltip></div>
 <C.Modal open={modal} onClose={()=>setModal(false)} title="Example dialog"><p>Escape or × closes; focus returns to the opener.</p><C.Button onClick={()=>setModal(false)}>Done</C.Button></C.Modal>
 <C.Toast message={toast} onClose={()=>setToast('')}/>
 <C.Tabs tabs={[{label:'Overview',content:<p>Arrow keys move between tabs.</p>},{label:'Pricing',content:<p>$249 / $499 / $749.</p>}]}/>
 <C.Accordion items={[{title:'What is Omnica?',content:'Omni — we can build anything.'},{title:'Pricing?',content:'Clear, published, no surprises.'}]}/>
 <C.Progress value={68} label="Build progress"/><C.Alert tone="warning" title="Heads up:">Simulated demo data.</C.Alert><C.EmptyState title="Nothing here yet" description="Empty states explain the next step." action={<C.Button>Add first item</C.Button>}/><C.Skeleton lines={3}/>
 <C.Breadcrumbs items={[{label:'Home',href:'#/'},{label:'Components'}]}/>
 <C.Table caption="Example table" columns={['name','price']} rows={[{name:'Landing page',price:'$249'},{name:'Starter',price:'$499'}]}/>
 <C.Pagination page={page} pages={5} onChange={setPage}/></C.Section>
 <C.Section title="Layout"><C.Hero eyebrow="Hero" title="We can build anything" lede="Websites, booking, quotes, automations — priced in the open." primary={<C.Button variant="amber" size="lg">Start $249</C.Button>} secondary={<C.Button variant="ghost" href="#/radio">Try the radio</C.Button>}/>
 <C.Sidebar title="Departments" items={DEPARTMENTS.map(d=>({label:d.name,href:'#/departments/'+d.slug}))}><p>Sidebar layout content.</p></C.Sidebar></C.Section>
 <C.Section title="Marketing"><C.PricingTable plans={[{name:'Landing Page',price:'$249',features:['One-page site','Fast-start build'],href:'mailto:asearerdev@gmail.com'},{name:'Starter',price:'$499',features:['Multi-page site','Contact funnel'],featured:true,href:'mailto:asearerdev@gmail.com'},{name:'Business',price:'$749',features:['Booking/quote tools','Care plan options'],href:'mailto:asearerdev@gmail.com'}]}/>
 <C.FeatureGrid features={[{icon:'🗓',title:'Booking',description:'No phone tag.'},{icon:'🧾',title:'Clear pricing',description:'No call-for-quote.'},{icon:'📻',title:'Showpiece demos',description:'Try before you buy.'}]}/>
 <C.StatsBar stats={[{label:'Built products',value:'44'},{label:'Roadmap',value:'29'},{label:'Departments',value:'7'}]}/>
 <C.TestimonialCard/><C.LogoCloud/><C.FAQ items={[{q:'How fast?',a:'Fast-start: build begins once work and payment are approved.'}]}/><C.LeadForm/><C.CTA title="Don't see what you need? Ask us!" description="Custom builds welcome."/></C.Section>
 <C.Section title="Business"><C.BookingCalendar days={['Mon','Tue','Wed']} slots={[{time:'9:00 AM'},{time:'10:30 AM',taken:true},{time:'1:00 PM'}]}/>
 <C.QuoteCalculator items={[{id:'a',label:'Landing page',price:249},{id:'b',label:'Booking add-on',price:199},{id:'c',label:'Care plan /mo',price:49}]}/>
 <C.InvoiceTable invoices={[{id:'INV-001',client:'Example Co (demo)',amount:'$249',status:'pending'},{id:'INV-002',client:'Demo LLC',amount:'$499',status:'done'}]}/>
 <C.KanbanBoard columns={[{title:'To do',cards:[{title:'Wire Stripe',meta:'Owner decision'}]},{title:'Doing',cards:[{title:'Vercel demos'}]},{title:'Done',cards:[{title:'React migration'}]}]}/>
 <C.DataTable caption="Products (sortable)" columns={[{key:'name',label:'Name'},{key:'status',label:'Status'}]} rows={[{name:'Kept',status:'Prototype'},{name:'Booking Flow',status:'Demo'}]}/>
 <C.BarChart data={[{label:'Radio',value:134},{label:'Booking',value:63},{label:'Pricing',value:23}]} label="Demo views by post (Jan 1 data)"/>
 <C.LineChart data={[{label:'Dec 31',value:285},{label:'Jan 1',value:6}]} label="Placeholder trend — replace with real series"/>
 <C.Timeline events={[{date:'Dec 31',title:'Demos live',description:'9 CodePen pens.'},{date:'Jan 1',title:'GitHub org populated',description:'34 repos.'}]}/>
 <C.FileUpload/></C.Section>
 <C.Section title="Departments"><C.Grid>{DEPARTMENTS.map(d=><C.DepartmentCard key={d.slug} dept={d}/>)}</C.Grid>
 <C.CatalogGrid products={[{name:'Kept',status:'Prototype',description:'Universal appointment reminders.'},{name:'OmniProof',status:'Roadmap',description:'Records/provenance concept.'}]}/></C.Section>
 </main>;
}
