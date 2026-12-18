# ARA 1633 · Explorador de Datos Climáticos

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Lee las normales climáticas de un lugar y siente la anomalía en franjas.

## Qué hace

Explora normales climáticas (temperatura media, lluvia, amplitud estacional) y una anomalía de temperatura: convierte la anomalía, reparte la lluvia por meses, puntúa estacionalidad y carga de calor y estima un balance hídrico simple frente a la demanda evaporativa.

Interfaz: temperature anomaly stripes · acento `#facc15` · TypeScript · trilingüe EN/PT/ES (inglés por defecto, selector + preferencia guardada).

## Demo (determinista, sin conexión)

Entrada: `mean_temp_c=24.5`, `annual_rain_mm=1450`, `temp_range_c=9.5`, `anomaly_c=1.2`

| | |
|---|---|
| Balance hídrico (mm/año) | 370.6 |
| Anomalía (°F) | 2.16 |
| Lluvia por mes (mm) | 120.8333 |
| Índice de estacionalidad | 1.4729 |
| Índice de carga de calor | 24.415 |

## Captura

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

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

## Pruebas

`make check` ejecuta la suite completa (incluidas comprobaciones trilingües), regenera el gráfico y lo compara, y ejecuta la demo y el comando principal en el ejemplo.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:16330`, sin red externa, sin CDN, sin telemetría, cero dependencias (solo biblioteca estándar).

## Límites honestos

Herramienta educativa con las simplificaciones declaradas en la interfaz. No sustituye a un profesor, manual de laboratorio ni juicio profesional. Las normales de la demo son valores ficticios de enseñanza, no datos de estación. El balance hídrico es un índice aproximado, no un pronóstico; para decisiones reales usa los servicios meteorológicos oficiales.

## Licencia

MIT © 2026 allyxzs
