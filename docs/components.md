## App Components (`@/components`)

### ThemeProvider (`@/components/ThemeProvider`)

- **Props**: `{ children: ReactNode; defaultTheme?: 'dark' | 'light' | 'system'; storageKey?: string }`
- **useTheme()** → `{ theme, setTheme }`
```tsx
import { ThemeProvider, useTheme } from "@/components/ThemeProvider";

function ToggleTheme() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Toggle</button>
  );
}
```

### CopulaPortfolioRiskTool

Self-contained page-level tool that loads assets from Supabase, lets users configure copula, weights, and parameters, and runs risk analysis.

- Fetches assets with `fetchAssets`, returns with `fetchDailyReturns`
- Computes historical metrics and runs Monte Carlo simulations
- Renders `PortfolioConfiguration`, `RiskMetricsDashboard`, `VisualizationCharts`, `DiagnosticsPanel`

Usage:
```tsx
import CopulaPortfolioRiskTool from "@/components/CopulaPortfolioRiskTool";

<CopulaPortfolioRiskTool />
```

### PortfolioConfiguration

- **Props**:
  - `selectedCopula: string`
  - `setSelectedCopula: (v: string) => void`
  - `confidenceLevel: number[]`
  - `setConfidenceLevel: (v: number[]) => void`
  - `timeHorizon: number[]`
  - `setTimeHorizon: (v: number[]) => void`
  - `weights: number[]`
  - `setWeights: (w: number[]) => void`
  - `selectedAssets: string[]`
  - `setSelectedAssets: (a: string[]) => void`
  - `isCalculating: boolean`
  - `performRiskAnalysis: () => void`

```tsx
<PortfolioConfiguration
  selectedCopula={selectedCopula}
  setSelectedCopula={setSelectedCopula}
  confidenceLevel={confidenceLevel}
  setConfidenceLevel={setConfidenceLevel}
  timeHorizon={timeHorizon}
  setTimeHorizon={setTimeHorizon}
  weights={weights}
  setWeights={setWeights}
  selectedAssets={selectedAssets}
  setSelectedAssets={setSelectedAssets}
  isCalculating={isCalculating}
  performRiskAnalysis={performRiskAnalysis}
/>
```

### RiskMetricsDashboard

- **Props**: `{ results: RiskResults | null; confidenceLevel: number }`
- Displays historical/simulated VaR, CVaR, volatility, max drawdown, Sharpe, and model type.

```tsx
<RiskMetricsDashboard results={results} confidenceLevel={confidenceLevel[0]} />
```

### VisualizationCharts

- **Props**: `{ results: RiskResults | null; returns: any[]; riskDistributionData: any[]; selectedAssets: string[] }`
- Renders risk distribution histogram, recent historical returns chart, and correlation matrix heatmap.

```tsx
<VisualizationCharts
  results={results}
  returns={returns}
  riskDistributionData={riskDistributionData}
  selectedAssets={selectedAssets}
/>
```

### DiagnosticsPanel

- **Props**: `{ selectedAssets: string[]; weights: number[]; results: RiskResults | null; selectedCopula: string }`
- Shows stress tests, diagnostics (GoF, tail dependence, Kendall’s tau, AIC/BIC), and optimization suggestions.

```tsx
<DiagnosticsPanel
  selectedAssets={selectedAssets}
  weights={weights}
  results={results}
  selectedCopula={selectedCopula}
/>
```