/* Read-only content audit; no generated text is executed or published. */
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const base=path.resolve(__dirname,'..'),out=path.join(base,'review-output');
fs.mkdirSync(out,{recursive:true});
const files=['lessons','practicals','quiz','formulas','calculator','curriculum'];
const context=vm.createContext({console});
for(const name of files)new vm.Script(fs.readFileSync(path.join(base,'js',name+'.js'),'utf8'),{filename:name+'.js'}).runInContext(context,{timeout:5000});
const data=vm.runInContext('({lessons,lab,mathCalc})',context);
const issues=[],warnings=[];
const issue=(where,message)=>issues.push({where,message});
const warn=(where,message)=>warnings.push({where,message});
const seen=new Set();
for(const l of data.lessons){
 const loc='Lesson '+l.n;
 if(seen.has(l.n))issue(loc,'Duplicate lesson number');
 seen.add(l.n);
 if(!l.t||!l.en||!l.sections.length)issue(loc,'Missing title or notes');
 for(const [i,s] of l.sections.entries())if(!Array.isArray(s)||!s[0]||!s[1])issue(loc+' section '+(i+1),'Empty heading or note');
 for(const k of l.labs)if(!data.lab[k])issue(loc,'Unknown practical '+k);
 if(new Set(l.labs).size!==l.labs.length)warn(loc,'Duplicate lab links');
 for(const [i,q] of l.q.entries()){
  const where=loc+' MCQ '+(i+1);
  if(!Array.isArray(q[1])||!Number.isInteger(q[2])||q[2]<0||q[2]>=q[1].length){issue(where,'Invalid answer index');continue}
  if(new Set(q[1]).size!==q[1].length)issue(where,'Duplicate options');
  if(!q[0]||q[1].some(v=>!String(v).trim()))issue(where,'Empty prompt or option');
 }
}
for(const [expr,expected] of [['2+3*4',14],['sqrt(81)',9],['sin(30)',.5],['cos(60)',.5],['tan(45)',1],['2^3^2',512],['-2^2',-4]]){
 try{if(Math.abs(data.mathCalc(expr)-expected)>1e-9)issue('Calculator',expr+' gives unexpected result')}catch(e){issue('Calculator',expr+': '+e.message)}
}
for(const [k,v] of Object.entries(data.lab)){
 if(!Array.isArray(v)||!Array.isArray(v[1])){issue('Lab '+k,'Invalid definition');continue}
 if(typeof v[2]!=='function')continue;
 const inputs=v[1];
 if(!inputs.every(x=>Array.isArray(x)&&x.length>=5&&typeof x[1]==='number'))continue;
 try{const result=String(v[2](...inputs.map(x=>x[1])));if(/(?:NaN|Infinity|undefined)/.test(result))warn('Lab '+k,'Default result may be undefined: inspect manually')}catch(e){warn('Lab '+k,'Default calculation raised '+e.message)}
}
const summary={generatedAt:new Date().toISOString(),lessons:data.lessons.length,practicals:Object.keys(data.lab).length,mcqs:data.lessons.reduce((n,l)=>n+l.q.length,0),issues,warnings,scope:'Structural and sample numerical checks only; not proof of scientific correctness.'};
fs.writeFileSync(path.join(out,'audit.json'),JSON.stringify(summary,null,2));
fs.writeFileSync(path.join(out,'lesson-review-input.json'),JSON.stringify(data.lessons.map(l=>({n:l.n,title:l.en,sinhala:l.t,notes:l.sections,formulas:l.f,mcqs:l.q.map(q=>({question:q[0],options:q[1],correctIndex:q[2]}))})),null,2));
console.log(JSON.stringify(summary,null,2));
if(issues.length)process.exitCode=1;
