## Copula Utilities (`@/utils/copulaUtils`)

Copula transforms map independent uniforms to dependent uniforms reflecting a target dependence structure. Implementations include simplified, performant approximations suited for simulation and UI use.

- **gaussianCopula(u: number[], correlation: number[][]): number[]**
  - Uses inverse normal, Cholesky, and normal CDF to impose linear correlation.
```ts
import { gaussianCopula } from "@/utils/copulaUtils";
const uniforms = Array(3).fill(0).map(Math.random);
const rho = [
  [1, 0.5, 0.2],
  [0.5, 1, 0.1],
  [0.2, 0.1, 1],
];
const dependent = gaussianCopula(uniforms, rho);
```

- **studentTCopula(u: number[], correlation: number[][], df: number): number[]**
  - Heavier tails. For df > 100 it approximates by Gaussian.
```ts
import { studentTCopula } from "@/utils/copulaUtils";
const dep = studentTCopula(uniforms, rho, 5);
```

- **claytonCopula(u: number[], theta: number): number[]**
  - 2D Clayton with lower tail dependence; returns input if `u.length !== 2` or `theta <= 0`.
```ts
import { claytonCopula } from "@/utils/copulaUtils";
const [u1, u2] = claytonCopula([Math.random(), Math.random()], 2);
```

- **gumbelCopula(u: number[], theta: number): number[]**
  - 2D Gumbel with upper tail dependence; returns input if `u.length !== 2` or `theta <= 1`.
```ts
import { gumbelCopula } from "@/utils/copulaUtils";
const [v1, v2] = gumbelCopula([Math.random(), Math.random()], 1.5);
```

Notes:
- Inputs are uniforms in (0,1). Outputs are clipped to [0.001, 0.999] in tail-heavy cases to avoid numeric issues.
- Correlation must be symmetric positive semidefinite; otherwise a fallback to independent uniforms is used.