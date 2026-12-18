import { test } from "node:test";
import assert from "node:assert/strict";
import { servidor } from "../src/servidor.ts";
test("health, demo, post, index",async()=>{
  const srv=servidor(); await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
  const port=(srv.address() as {port:number}).port; const base=`http://127.0.0.1:${port}`;
  try{
    const h=await (await fetch(base+"/api/health")).json() as any;
    assert.equal(h.ok,true); assert.equal(h.agente,"ara1633"); assert.equal(h.porta,16330);
    const dm=await (await fetch(base+"/api/demo")).json() as any;
    assert.ok(dm.result.water_balance_mm!==undefined);
    const p=await (await fetch(base+"/api/explore",{method:"POST",body:JSON.stringify(dm.input)})).json() as any;
    assert.ok(p.result.water_balance_mm!==undefined);
    const idx=await (await fetch(base+"/")).text(); assert.ok(idx.includes("I18N"));
  } finally { srv.close(); }
});
