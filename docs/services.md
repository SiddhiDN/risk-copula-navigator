## Data Services (`@/services/supabaseDataService`)

### Types

- **Asset**
  - `{ id: number; symbol: string; name: string | null; sector: string | null }`
- **DailyReturn**
  - Market bar/ohlcv row: `{ id: string; symbol: string; date: string | null; open/high/low/close: number | null; volume: number | null }`
- **ProcessedReturn**
  - `{ date: string; [symbol: string]: number | string }`

### Functions

- **fetchAssets(): Promise<Asset[]>**
```ts
import { fetchAssets } from "@/services/supabaseDataService";
const assets = await fetchAssets();
```

- **fetchDailyReturns(symbols: string[], limit = 252): Promise<DailyReturn[]>**
```ts
import { fetchDailyReturns } from "@/services/supabaseDataService";
const rows = await fetchDailyReturns(["AAPL","MSFT"], 252);
```

- **processMarketData(dailyReturns: DailyReturn[]): { portfolioData: ProcessedReturn[]; returns: ProcessedReturn[] }**
  - Groups by date, produces price panel (`portfolioData`) and log-returns panel (`returns`).
```ts
import { processMarketData } from "@/services/supabaseDataService";
const { portfolioData, returns } = processMarketData(rows);
```

- **saveRiskMetrics(metrics): Promise<any>**
  - Persists VaR/CVaR, selected `stocks`, and `weights` to `risk_metrics`.
```ts
import { saveRiskMetrics } from "@/services/supabaseDataService";
await saveRiskMetrics({
  VaR_5: 0.025,
  CVaR_5: 0.035,
  stocks: ["AAPL","MSFT"],
  weights: [0.6, 0.4],
  optimization: null,
  stress_test: null,
});
```

### Supabase Client (`@/integrations/supabase/client`)

Exports `supabase` configured client. Ensure environment/network access is available at runtime. Use the client directly if advanced queries are required.