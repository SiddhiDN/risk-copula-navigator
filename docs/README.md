# Project Documentation

## Overview

This repository contains a copula-based portfolio risk analysis app built with React, TypeScript, Vite, and a Supabase backend. The public API surface includes:

- Utilities in `src/utils` for math and copula modeling
- Data services in `src/services`
- Reusable hooks in `src/hooks`
- App components in `src/components`
- UI primitives in `src/components/ui`

Use the sections below for full API docs and examples.

## Contents

- [Utilities](./utils.md)
- [Copula Utilities](./copulas.md)
- [Data Services (Supabase)](./services.md)
- [Hooks](./hooks.md)
- [App Components](./components.md)
- [UI Components (Primitives)](./ui.md)

## Quick Start

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import CopulaPortfolioRiskTool from "@/components/CopulaPortfolioRiskTool";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/toaster";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="system">
    <CopulaPortfolioRiskTool />
    <Toaster />
  </ThemeProvider>
);
```

## TypeScript

All public APIs are typed. Enable strict checks via `tsconfig.json`. When copying examples, ensure your environment has the same path alias (`@` → `src`).