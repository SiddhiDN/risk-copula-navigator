## Pages (`@/pages`)

- **Index**: Renders `CopulaPortfolioRiskTool` as the main experience.
```tsx
import Index from "@/pages/Index";
```

- **App**: Alias page that renders `CopulaPortfolioRiskTool`.
```tsx
import AppPage from "@/pages/App";
```

- **Landing**: Futuristic hero that navigates to `/auth` on click.
```tsx
import Landing from "@/pages/Landing";
```

- **Auth**: Sign-in flow built with `SignInPage` component.
```tsx
import Auth from "@/pages/Auth";
```

- **NotFound**: 404 route with link back to home.
```tsx
import NotFound from "@/pages/NotFound";
```

Integrate these routes using `react-router-dom` in your app shell.