## UI Components (`@/components/ui`)

This project includes a rich set of headless, accessible UI primitives. Most follow a pattern: component exports and sometimes type exports. Below are some commonly used ones. Refer to the source for full prop types.

General usage note: Combine with `cn()` and Tailwind classes for styling. Always import from `@/components/ui/...`.

### Button
```tsx
import { Button } from "@/components/ui/button";
<Button variant="outline" size="sm">Click</Button>
```

### Card
```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### Select
```tsx
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
<Select value={value} onValueChange={setValue}>
  <SelectTrigger><SelectValue placeholder="Pick one" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="a">A</SelectItem>
    <SelectItem value="b">B</SelectItem>
  </SelectContent>
</Select>
```

### Slider
```tsx
import { Slider } from "@/components/ui/slider";
<Slider value={[50]} min={0} max={100} step={1} onValueChange={setValue} />
```

### Tabs
```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
<Tabs defaultValue="one">
  <TabsList>
    <TabsTrigger value="one">One</TabsTrigger>
    <TabsTrigger value="two">Two</TabsTrigger>
  </TabsList>
  <TabsContent value="one">Content 1</TabsContent>
  <TabsContent value="two">Content 2</TabsContent>
</Tabs>
```

### Toast + Toaster
```tsx
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";

const { toast } = useToast();
toast({ title: "Saved", description: "Done" });
<Toaster />
```

### Miscellaneous
- Accordion, Alert, Alert Dialog
- Avatar, Badge, Breadcrumb
- Checkbox, Command, Context Menu, Dialog, Drawer, Dropdown Menu
- Form, Hover Card, Input, Label, Menubar, Navigation Menu, Pagination, Popover
- Progress, Radio Group, Resizable, Scroll Area, Separator, Sheet, Sidebar
- Skeleton, Slider, Switch, Table, Textarea, Toggle, Toggle Group, Tooltip, Chart, Carousel

See each file in `src/components/ui/` for additional props and examples.