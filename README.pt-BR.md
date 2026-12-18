# ARA 1633 · Explorador de Dados Climáticos

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Leia as normais climáticas de um lugar e sinta a anomalia em faixas.

## O que faz

Explora normais climáticas (temperatura média, chuva, amplitude sazonal) e uma anomalia de temperatura: converte a anomalia, distribui a chuva pelos meses, pontua sazonalidade e carga de calor e estima um balanço hídrico simples contra a demanda evaporativa.

Interface: temperature anomaly stripes · acento `#facc15` · TypeScript · trilíngue EN/PT/ES (inglês padrão, seletor + preferência salva).

## Demo (determinística, offline)

Entrada: `mean_temp_c=24.5`, `annual_rain_mm=1450`, `temp_range_c=9.5`, `anomaly_c=1.2`

| | |
|---|---|
| Balanço hídrico (mm/ano) | 370.6 |
| Anomalia (°F) | 2.16 |
| Chuva por mês (mm) | 120.8333 |
| Índice de sazonalidade | 1.4729 |
| Índice de carga de calor | 24.415 |

## Print

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

`make check` roda a suíte completa (incluindo checagens trilíngues), regenera o gráfico e faz diff, e roda a demo e o comando principal no exemplo.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:16330`, sem rede externa, sem CDN, sem telemetria, zero dependências (só biblioteca padrão).

## Limites honestos

Ferramenta educacional com as simplificações declaradas na interface. Não substitui professor, manual de laboratório nem julgamento profissional. As normais da demo são valores fictícios de ensino, não dados de estação. O balanço hídrico é um índice grosseiro, não uma previsão; para decisões reais use os serviços meteorológicos oficiais.

## Licença

MIT © 2026 allyxzs
