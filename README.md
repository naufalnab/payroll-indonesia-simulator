# Payroll Indonesia Simulator

**Standalone, illustrative payroll calculation demo — not a live payroll system.**

[Open the demo](https://naufalnab.github.io/payroll-indonesia-simulator/)

- Gross, Nett (employer-borne taxable benefit), Gross-Up, and inverse Target Nett.
- Monthly non-final PPh 21 TER A; standard employee/employer JKN, JHT, JP, JKK, and JKM contributions; illustrative rounding per component.
- Fixed monthly salary range Rp6–10m; target THP Rp6–9m. Assumes wage exceeds applicable minimum and stays below contribution caps. Five JKK risk categories. No personal data, network requests, database, or Odoo integration.
- Compare costs, copy results, print or export PDF via browser.

## Run
Open `index.html` in any modern browser. No install, backend, or build needed. Run `node test.cjs` for 774 synthetic regression scenarios including the Rp8.5m reference (net Rp8,003,530; employer cost Rp9,425,650).

## Limitations
Illustrations only. No TER B/C, final-period tax reconciliation, PPh 21 DTP, THR, overtime, additional dependents, regional minimum or variable wage basis, or official payroll accounting. Not Finance-certified; confirm current rules before using for actual payroll. References: PP 58/2023, PMK 168/2023, Perpres 59/2024, BPJS program regulations and amendments. No proprietary source code or employee data.
