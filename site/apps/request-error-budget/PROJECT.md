# Request Error Budget

Released 2026-11-29. Calculate how many failed requests an observed traffic window can absorb at a chosen success target.

Counts are for one closed measurement window. The success target is entered in basis points, so 9990 means 99.90 percent.

## Run

Open index.html through the [portfolio](https://lavkeshhhh.github.io/daily-cloud-tools/apps/request-error-budget/). The browser interface uses the shared stylesheet and calculator UI in site/shared. The standalone Node program in this directory requires no packages.

```sh
node model.js '{"total":150000,"errors":80,"target":9990}'
```

## Verification

From the repository root run `node --test test/*.test.cjs` and `node scripts/verify.cjs`. The project metadata and expected examples are in tool.json and cases.json. The generator is scripts/publish.cjs.
