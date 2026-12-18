# ARA 1633 · Climate Data Explorer

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Read a place's climate normals and feel the anomaly in stripes.

## What it does

Explores climate normals (mean temperature, rainfall, seasonal range) and a temperature anomaly: converts the anomaly, spreads rainfall over months, scores seasonality and heat load, and estimates a simple water balance against evaporative demand.

Interface: temperature anomaly stripes · accent `#facc15` · TypeScript · trilingual EN/PT/ES (English default, selector + saved preference).

## Demo (deterministic, offline)

Input: `mean_temp_c=24.5`, `annual_rain_mm=1450`, `temp_range_c=9.5`, `anomaly_c=1.2`

| | |
|---|---|
| Water balance (mm/year) | 370.6 |
| Anomaly (°F) | 2.16 |
| Rain per month (mm) | 120.8333 |
| Seasonality index | 1.4729 |
| Heat-load index | 24.415 |

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run

```sh
./bin/ara1633 demo
./bin/ara1633 explore exemplo/entrada.json
./bin/ara1633 grafico assets/grafico.svg
./bin/ara1633 serve   # http://127.0.0.1:16330
./bin/ara1633 --version
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1633","porta":16330}`
- `GET /api/demo`
- `POST /api/explore` with a JSON body like `exemplo/entrada.json`

## Tests

`make check` runs the full test suite (including trilingual checks), regenerates the chart and diffs it, and runs the demo and the main command on the example.

## Privacy

Local and private: the server binds only to `127.0.0.1:16330`, no external network, no CDN, no telemetry, zero dependencies (standard library only).

## Honest limits

Educational tool with the simplifications stated in the interface. It does not replace a teacher, laboratory manual or professional judgement. Demo normals are fictional teaching values, not station data. The water balance is a rough index, not a forecast; for real decisions use official meteorological services.

## License

MIT © 2026 allyxzs
