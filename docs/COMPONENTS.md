# Omnica Component Suite

Reusable React components for every Omnica project. No dependencies beyond React. Theme tokens in `react/src/components/components.css` (pine `#0E4D2E`, amber `#E39A2D`, cream `#F7F0DD`). Live gallery: `#/components`.

## Import
```jsx
import { Button, PricingCard, DepartmentCard } from './components/index.js';
```

## Accessibility standards
- Semantic HTML first; ARIA only where native semantics fall short (tabs, switch, dialog, progressbar).
- Visible `:focus-visible` outline on every interactive element; full keyboard operation (Tabs arrows, Modal Escape, native inputs/buttons).
- Labels on every form control; errors via `role=alert` + `aria-invalid`; live regions for search counts/toasts.
- `prefers-reduced-motion` respected (spinner). Color is never the only signal (badges/pills carry text).

## Do / Don't
- DO label simulated/placeholder content (testimonials, logos, charts, uploads, booking availability).
- DO use published pricing ($249/$499/$749, tools 14-day pilot → $49/mo/location) and mailto CTAs until lead inbox/Stripe are live.
- DON'T invent testimonials, logos, stats, customers, or traction.
- DON'T remove focus outlines or aria labels when restyling; keep token names.

## ui/ (25 components)

### Button
Button variants primary/amber/ghost/danger, sizes sm/lg, href renders link.

```jsx
import { Button } from './components/index.js';
// <Button … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Card
Card title/footer/href.

```jsx
import { Card } from './components/index.js';
// <Card … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Badge
Badge tones pine/amber/muted/red.

```jsx
import { Badge } from './components/index.js';
// <Badge … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Input
Input label/hint/error + aria-invalid/describedby.

```jsx
import { Input } from './components/index.js';
// <Input … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Textarea
Select options [{value,label}].

```jsx
import { Textarea } from './components/index.js';
// <Textarea … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Select
Textarea rows.

```jsx
import { Select } from './components/index.js';
// <Select … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Checkbox
Checkbox label/description.

```jsx
import { Checkbox } from './components/index.js';
// <Checkbox … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Radio
Radio name/label.

```jsx
import { Radio } from './components/index.js';
// <Radio … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Switch
Switch role=switch.

```jsx
import { Switch } from './components/index.js';
// <Switch … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Slider
Slider label/value/unit.

```jsx
import { Slider } from './components/index.js';
// <Slider … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Modal
Modal/Dialog Escape, overlay click, focus return, aria-modal.

```jsx
import { Modal } from './components/index.js';
// <Modal … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Dialog
Toast role=status auto-dismiss.

```jsx
import { Dialog } from './components/index.js';
// <Dialog … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Toast
Tabs arrow-key navigation, tablist semantics.

```jsx
import { Toast } from './components/index.js';
// <Toast … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Tabs
Accordion aria-expanded.

```jsx
import { Tabs } from './components/index.js';
// <Tabs … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Accordion
Tooltip hover+focus, role=tooltip.

```jsx
import { Accordion } from './components/index.js';
// <Accordion … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Tooltip
Progress progressbar aria values.

```jsx
import { Tooltip } from './components/index.js';
// <Tooltip … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Progress
Spinner role=status, reduced-motion safe.

```jsx
import { Progress } from './components/index.js';
// <Progress … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Spinner
EmptyState title/description/action.

```jsx
import { Spinner } from './components/index.js';
// <Spinner … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### EmptyState
Alert tones info/warning/error.

```jsx
import { EmptyState } from './components/index.js';
// <EmptyState … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Alert
Table caption + scope=col.

```jsx
import { Alert } from './components/index.js';
// <Alert … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Table
Pagination aria-current.

```jsx
import { Table } from './components/index.js';
// <Table … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Pagination
Breadcrumbs aria-label + aria-current.

```jsx
import { Pagination } from './components/index.js';
// <Pagination … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Breadcrumbs
Avatar initials role=img.

```jsx
import { Breadcrumbs } from './components/index.js';
// <Breadcrumbs … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Avatar
Skeleton aria-hidden loading lines.

```jsx
import { Avatar } from './components/index.js';
// <Avatar … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/ui/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

## layout/ (9 components)

### Container
Header/Nav brand/links/cta.

```jsx
import { Container } from './components/index.js';
// <Container … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Section
Footer note/links.

```jsx
import { Section } from './components/index.js';
// <Section … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Grid
Hero eyebrow/title/lede/actions.

```jsx
import { Grid } from './components/index.js';
// <Grid … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Header
Section eyebrow/title/lede.

```jsx
import { Header } from './components/index.js';
// <Header … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Nav
Container max-width wrapper.

```jsx
import { Nav } from './components/index.js';
// <Nav … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Footer
Grid responsive auto-fit, min prop.

```jsx
import { Footer } from './components/index.js';
// <Footer … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Hero
Sidebar nav + content, collapses mobile.

```jsx
import { Hero } from './components/index.js';
// <Hero … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Sidebar
PageShell header/main/footer.

```jsx
import { Sidebar } from './components/index.js';
// <Sidebar … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/layout/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

## marketing/ (9 components)

### PricingCard
PricingCard price/period/features/featured.

```jsx
import { PricingCard } from './components/index.js';
// <PricingCard … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### PricingTable
PricingTable plans[].

```jsx
import { PricingTable } from './components/index.js';
// <PricingTable … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### CTA
CTA mailto default asearerdev@gmail.com.

```jsx
import { CTA } from './components/index.js';
// <CTA … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### FeatureGrid
FeatureGrid icon/title/description.

```jsx
import { FeatureGrid } from './components/index.js';
// <FeatureGrid … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### TestimonialCard
TestimonialCard PLACEHOLDER ONLY — real permissioned quotes only.

```jsx
import { TestimonialCard } from './components/index.js';
// <TestimonialCard … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### FAQ
FAQ items [{q,a}].

```jsx
import { FAQ } from './components/index.js';
// <FAQ … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### LogoCloud
LogoCloud PLACEHOLDER — real logos with permission only.

```jsx
import { LogoCloud } from './components/index.js';
// <LogoCloud … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### StatsBar
StatsBar stats [{label,value}] — real numbers only.

```jsx
import { StatsBar } from './components/index.js';
// <StatsBar … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### LeadForm
LeadForm mailto compose, nothing sent until user sends email.

```jsx
import { LeadForm } from './components/index.js';
// <LeadForm … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/marketing/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

## business/ (11 components)

### StatusPill
BookingCalendar days/slots simulated labeled.

```jsx
import { StatusPill } from './components/index.js';
// <StatusPill … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### BookingCalendar
QuoteCalculator items estimate-only note.

```jsx
import { BookingCalendar } from './components/index.js';
// <BookingCalendar … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### QuoteCalculator
InvoiceTable status pills.

```jsx
import { QuoteCalculator } from './components/index.js';
// <QuoteCalculator … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### InvoiceTable
StatusPill status tones.

```jsx
import { InvoiceTable } from './components/index.js';
// <InvoiceTable … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### KanbanBoard
KanbanBoard columns/cards.

```jsx
import { KanbanBoard } from './components/index.js';
// <KanbanBoard … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### SearchFilter
SearchFilter items/keys, aria-live count.

```jsx
import { SearchFilter } from './components/index.js';
// <SearchFilter … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### DataTable
DataTable sortable columns.

```jsx
import { DataTable } from './components/index.js';
// <DataTable … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### BarChart
BarChart SVG role=img, label data honestly.

```jsx
import { BarChart } from './components/index.js';
// <BarChart … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### LineChart
LineChart SVG placeholder labeled.

```jsx
import { LineChart } from './components/index.js';
// <LineChart … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### Timeline
Timeline events.

```jsx
import { Timeline } from './components/index.js';
// <Timeline … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### FileUpload
FileUpload simulated UI, no upload occurs.

```jsx
import { FileUpload } from './components/index.js';
// <FileUpload … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/business/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

## department/ (4 components)

### RoadmapBadge
DepartmentCard dept {slug,name,freq,tagline}.

```jsx
import { RoadmapBadge } from './components/index.js';
// <RoadmapBadge … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/department/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### DepartmentCard
ProductCard honest status.

```jsx
import { DepartmentCard } from './components/index.js';
// <DepartmentCard … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/department/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### ProductCard
CatalogGrid search + grid.

```jsx
import { ProductCard } from './components/index.js';
// <ProductCard … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/department/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.

### CatalogGrid
RoadmapBadge roadmap = not yet built.

```jsx
import { CatalogGrid } from './components/index.js';
// <CatalogGrid … /> — see ComponentGallery.jsx for a live example
```

Props: see JSDoc/signature in `react/src/components/department/index.jsx`; all standard HTML props pass through where sensible. Accessibility: keyboard operable, labeled, focus-visible.


**Total: 58 exported components** across ui/layout/marketing/business/department. Gallery: `react/src/pages/ComponentGallery.jsx` at `#/components`.
