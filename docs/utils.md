## Utilities (`@/utils`)

### Math Utilities (`@/utils/mathUtils`)

- **normalRandom(): number**
  - Box–Muller standard normal variate.
  - Example:
```ts
import { normalRandom } from "@/utils/mathUtils";
const z = normalRandom();
```

- **choleskyDecomposition(matrix: number[][]): number[][]**
  - Lower-triangular Cholesky factor L where L·Lᵀ ≈ matrix.
```ts
import { choleskyDecomposition } from "@/utils/mathUtils";
const L = choleskyDecomposition([[1, 0.5],[0.5, 1]]);
```

- **multiplyMatrixVector(matrix: number[][], vector: number[]): number[]**
```ts
import { multiplyMatrixVector } from "@/utils/mathUtils";
const y = multiplyMatrixVector([[1,2],[3,4]],[0.1,0.2]);
```

- **calculateCorrelation(x: number[], y: number[]): number**
  - Pearson correlation in [-1, 1].
```ts
import { calculateCorrelation } from "@/utils/mathUtils";
const rho = calculateCorrelation([0.01, -0.02], [0.02, -0.01]);
```

- **calculateVaR(returns: number[], confidence: number): number**
  - Historical VaR at `confidence` percent. Returns positive loss magnitude.
```ts
import { calculateVaR } from "@/utils/mathUtils";
const var95 = calculateVaR(dailyReturns, 95);
```

- **calculateCVaR(returns: number[], confidence: number): number**
  - Expected Shortfall (tail average) at `confidence` percent.
```ts
import { calculateCVaR } from "@/utils/mathUtils";
const cvar95 = calculateCVaR(dailyReturns, 95);
```

- **calculateMaxDrawdown(returns: number[]): number**
  - Max peak-to-trough drawdown (as fraction) from a return series.
```ts
import { calculateMaxDrawdown } from "@/utils/mathUtils";
const mdd = calculateMaxDrawdown(dailyReturns);
```

- **calculateSharpeRatio(returns: number[], riskFreeRate = 0.02): number**
  - Annualized Sharpe using daily returns and given annual risk-free.
```ts
import { calculateSharpeRatio } from "@/utils/mathUtils";
const sharpe = calculateSharpeRatio(dailyReturns, 0.02);
```

- **computeGoF(hist: number[], sim: number[]): number**
  - KS-like max CDF deviation. Lower is better.
```ts
import { computeGoF } from "@/utils/mathUtils";
const gof = computeGoF(histSamples, simSamples);
```

- **computeUpperTailDep(x: number[], y: number[], u = 0.95): number**
- **computeLowerTailDep(x: number[], y: number[], u = 0.05): number**
  - Empirical tail dependence estimates at threshold u.
```ts
import { computeUpperTailDep, computeLowerTailDep } from "@/utils/mathUtils";
const lambdaU = computeUpperTailDep(uSeries, vSeries, 0.95);
const lambdaL = computeLowerTailDep(uSeries, vSeries, 0.05);
```

- **calculateKendallsTau(x: number[], y: number[]): number**
```ts
import { calculateKendallsTau } from "@/utils/mathUtils";
const tau = calculateKendallsTau(x, y);
```

- **calculateAIC(logLikelihood: number, k: number): number**
- **calculateBIC(logLikelihood: number, k: number, n: number): number**
```ts
import { calculateAIC, calculateBIC } from "@/utils/mathUtils";
const aic = calculateAIC(ll, params);
const bic = calculateBIC(ll, params, sampleSize);
```

### General Utils (`@/lib/utils`)

- **cn(...inputs: ClassValue[]): string**
  - Tailwind `clsx` + `twMerge` helper to compose class names.
```ts
import { cn } from "@/lib/utils";
const className = cn("px-2", condition && "text-red-500");
```