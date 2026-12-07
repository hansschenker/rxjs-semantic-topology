import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
export const graph = JSON.parse(readFileSync(new URL('./knowledge/graph.json', import.meta.url), 'utf8'));
export const rules = JSON.parse(readFileSync(new URL('./knowledge/rules.json', import.meta.url), 'utf8'));
export const derive = (graph,rules,query)=>{
  const known=graph.nodes.some(n=>n.kind==="Strategy"&&n.id===query.strategy);
  if(!known)return {status:"unknown-strategy",candidates:[]};
  const knownTopology=graph.nodes.some(n=>n.kind==="Topology"&&n.name===query.topology);
  if(!knownTopology)return {status:"unknown-topology",candidates:[]};
  const supplied=Object.keys(query.parameters??{});
  const candidates=rules.variants.filter(v=>v.strategy===query.strategy&&v.topology===query.topology&&(!query.input||v.input===query.input)&&(!query.output||v.output===query.output)).map(v=>({...v,missing:v.required.filter(k=>!supplied.includes(k)),unrecognized:supplied.filter(k=>![...v.required,...v.optional].includes(k))}));
  return {status:candidates.length?"review-candidates":"unresolved",candidates};
};
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) { console.error('Pass a JSON query. See LLM.md.'); process.exitCode = 1; }
  else console.log(JSON.stringify(derive(graph, rules, JSON.parse(process.argv[2])), null, 2));
}
