import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { compute, demo, DEMO_INPUT } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
import { PAGINA } from "../src/pagina.ts";
test("demo first value",()=>{assert.ok(Math.abs(demo().result.water_balance_mm-(370.6))<0.01);});
test("deterministic",()=>{assert.deepEqual(compute(DEMO_INPUT),compute({...DEMO_INPUT}));});
test("invalid throws",()=>{assert.throws(()=>compute({...DEMO_INPUT,mean_temp_c:1040}));});
test("grafico deterministic and file matches",()=>{
  assert.equal(graficoSvg(),graficoSvg());
  assert.equal(readFileSync(new URL("../assets/grafico.svg",import.meta.url),"utf8"),graficoSvg());});
test("trilingual dictionaries same keys",()=>{
  const m=PAGINA.match(/const I18N=(\{.*?\});const FIELDS/s); assert.ok(m);
  const i18n=JSON.parse(m[1]); assert.deepEqual(Object.keys(i18n).sort(),["en","es","pt"]);
  assert.deepEqual(Object.keys(i18n.en).sort(),Object.keys(i18n.pt).sort());
  assert.deepEqual(Object.keys(i18n.en).sort(),Object.keys(i18n.es).sort());});
test("selector, storage, english default",()=>{
  for(const tok of ['data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage",'lang="en"']) assert.ok(PAGINA.includes(tok),tok);});
test("readmes exist and link",()=>{
  for(const f of ["README.md","README.pt-BR.md","README.es.md"]){
    const txt=readFileSync(new URL("../"+f,import.meta.url),"utf8");
    for(const link of ["README.md","README.pt-BR.md","README.es.md","assets/demo.gif"]) assert.ok(txt.includes(link),f+" "+link);}});
test("assets exist",()=>{
  for(const f of ["assets/logo.svg","assets/print.png","assets/demo.gif","assets/grafico.svg"])
    assert.ok(statSync(new URL("../"+f,import.meta.url)).size>100,f);});
