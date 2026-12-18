import { demo } from "./core.ts";
export function graficoSvg():string{
  const vals=Object.entries(demo().result) as [string,number][];
  const mx=Math.max(...vals.map(([,v])=>Math.abs(v)))||1;
  let out=`<svg xmlns="http://www.w3.org/2000/svg" width="980" height="${110+vals.length*52}" viewBox="0 0 980 ${110+vals.length*52}">\n<rect width="100%" height="100%" fill="#070b14"/>\n<text x="30" y="42" fill="#fff" font-size="26" font-family="sans-serif">ARA 1633 · Climate Data Explorer — demo</text>\n`;
  vals.forEach(([k,v],i)=>{const w=Math.max(8,Math.abs(v)/mx*560);const y=70+i*52;
    const col=i%2===0?"#facc15":"#38bdf8";
    out+=`<text x="30" y="${y+20}" fill="#dbeafe" font-size="15">${k}</text><rect x="300" y="${y}" width="${w.toFixed(1)}" height="26" rx="8" fill="${col}"/><text x="${(310+w).toFixed(1)}" y="${y+20}" fill="#fff" font-size="15">${v}</text>\n`;});
  return out+"</svg>\n";
}
