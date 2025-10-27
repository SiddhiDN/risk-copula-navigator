## Hooks

### useIsMobile (`@/hooks/use-mobile`)

- **useIsMobile(): boolean**
  - Returns `true` on screens narrower than 768px, `false` otherwise.
```tsx
import { useIsMobile } from "@/hooks/use-mobile";

function Example() {
  const isMobile = useIsMobile();
  return <div>{isMobile ? "Mobile" : "Desktop"}</div>;
}
```

### Toast System (`@/hooks/use-toast`)

- **useToast()** → `{ toasts, toast, dismiss }`
- **toast(opts)** → `{ id, dismiss, update }`
  - Works with `<Toaster />` UI component.
```tsx
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

function Demo() {
  const { toast } = useToast();
  return (
    <>
      <button
        onClick={() =>
          toast({ title: "Saved", description: "Your changes were saved." })
        }
      >Notify</button>
      <Toaster />
    </>
  );
}
```