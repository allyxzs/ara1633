import { readFileSync, writeFileSync } from "node:fs";
import { compute, demo } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const [cmd,...rest]=process.argv.slice(2);
if(!cmd||cmd==="demo") console.log(JSON.stringify(demo(),null,2));
else if(cmd==="--version"||cmd==="version") console.log("ara1633 1.0.0");
else if(cmd==="explore"){
  if(!rest[0]){console.error("usage: explore <file.json>");process.exit(2);}
  const input=JSON.parse(readFileSync(rest[0],"utf8"));
  try{console.log(JSON.stringify({input,result:compute(input)},null,2));}
  catch(e){console.log(JSON.stringify({error:String((e as Error).message||e)}));process.exit(1);}
}
else if(cmd==="grafico"){ if(rest[0]) writeFileSync(rest[0],graficoSvg()); else process.stdout.write(graficoSvg()); }
else if(cmd==="serve") serve();
else {console.error("usage: demo | explore <file.json> | grafico [path] | serve | --version");process.exit(2);}
