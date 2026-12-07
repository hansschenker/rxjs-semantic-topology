import {graph, rules, derive} from './derive.mjs';
const validate = (graph,rules)=>{
 const fail=m=>{throw Error(m)};
 const ids=new Set(graph.nodes.map(n=>n.id));if(ids.size!==graph.nodes.length)fail("duplicate ids");
 const kinds={contains:["Family","Strategy"],hasFacet:["Strategy","Parameterization"],realizes:[["Implementation","SupplementalRealization"],"Strategy"],participatesIn:["Implementation","Strategy"],hasTopology:["Implementation","Topology"],supports:["Topology","Strategy"]};
 const byId=new Map(graph.nodes.map(n=>[n.id,n]));
 for(const e of graph.edges){if(!ids.has(e.from)||!ids.has(e.to))fail("dangling edge");const k=kinds[e.relation];if(!k||![k[0]].flat().includes(byId.get(e.from).kind)||![k[1]].flat().includes(byId.get(e.to).kind))fail("edge type "+e.relation);}
 for(const [kind,n] of Object.entries({Topology:10,Family:11,Strategy:55,Parameterization:15}))if(graph.nodes.filter(x=>x.kind===kind).length!==n)fail("count "+kind);
 const pp=graph.nodes.filter(x=>x.api==="pipeable-profile");
 if(pp.length!==114)fail("profile count");
 for(const p of pp)if(graph.edges.filter(e=>e.from===p.id&&e.relation==="realizes"&&e.role==="primary").length!==1)fail("primary "+p.id);
 for(const s of graph.nodes.filter(x=>x.kind==="Strategy"))if(graph.edges.filter(e=>e.to===s.id&&e.relation==="contains").length!==1)fail("family "+s.id);
 if(graph.edges.filter(e=>e.relation==="participatesIn").length!==91)fail("participating links");
 const vids=new Set();
 for(const v of rules.variants){if(vids.has(v.id))fail("duplicate variant");vids.add(v.id);if(!ids.has(v.strategy)||!ids.has("topology:"+v.topology)||!ids.has("implementation:"+v.implementation))fail("variant ref "+v.id);for(const p of [...v.required,...v.optional])if(!ids.has("parameter:"+p))fail("parameter "+p);if(!graph.edges.some(e=>e.from==="implementation:"+v.implementation&&e.relation==="realizes"&&e.to===v.strategy))fail("variant strategy "+v.id);if(!graph.edges.some(e=>e.from==="implementation:"+v.implementation&&e.relation==="hasTopology"&&e.to==="topology:"+v.topology))fail("variant topology "+v.id);}
 return {nodes:graph.nodes.length,edges:graph.edges.length,variants:rules.variants.length,profiles:pp.length};
};
const checks = (graph,rules)=>{
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({actual:a,expected:b}))};
 const q=(strategy,topology,parameters={},input)=>derive(graph,rules,{strategy,topology,parameters,input});
 eq(q("BND.Count","Buffering",{n:3}).candidates.map(x=>x.implementation),["bufferCount"]);
 eq(q("BND.Count","Windowing",{n:3}).candidates.map(x=>x.implementation),["windowCount"]);
 eq(q("CON.Latest","Dynamic Expansion",{sel:"search"},"first-order").candidates.map(x=>x.implementation),["switchMap"]);
 eq(q("CON.Latest","Flattening",{},"higher-order").candidates.map(x=>x.implementation),["switchAll"]);
 eq(q("SHR.Replay","Distribution",{n:1}).candidates[0].missing,["conn"]);
 eq(q("CON.Queue","Dynamic Expansion",{sel:"save",max:4}).candidates[0].unrecognized,["max"]);
 eq(q("PRO.Encode","Transformation").status,"unresolved");
 eq(q("not-found","Transformation").status,"unknown-strategy");
 eq(q("CON.Latest","nonexistent").status,"unknown-topology");
 eq(q("CON.Latest","Flattening",{},"first-order").status,"unresolved");
 return 10;
};
console.log(JSON.stringify({status:'passed', ...validate(graph,rules), derivationChecks:checks(graph,rules)}, null, 2));
