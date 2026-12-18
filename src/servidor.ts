import { createServer } from "node:http";
import { compute, demo } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export const PORT=16330;
export function servidor(){
  return createServer((req,res)=>{
    const send=(code:number,body:string,ct="application/json")=>{res.writeHead(code,{"Content-Type":ct});res.end(body);};
    if(req.method==="GET"&&req.url==="/") return send(200,PAGINA,"text/html; charset=utf-8");
    if(req.method==="GET"&&req.url==="/api/health") return send(200,JSON.stringify({ok:true,agente:"ara1633",porta:PORT}));
    if(req.method==="GET"&&req.url==="/api/demo") return send(200,JSON.stringify(demo()));
    if(req.method==="POST"&&req.url==="/api/explore"){
      let b=""; req.on("data",c=>b+=c); req.on("end",()=>{
        try{const input=JSON.parse(b||"{}"); send(200,JSON.stringify({input,result:compute(input)}));}
        catch(e){send(400,JSON.stringify({error:String((e as Error).message||e)}));}
      }); return;
    }
    return send(404,JSON.stringify({error:"not found"}));
  });
}
export function serve():void{ servidor().listen(PORT,"127.0.0.1",()=>console.log(`ARA 1633 on http://127.0.0.1:${PORT}`)); }
