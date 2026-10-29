import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import ts from 'typescript';
const root=resolve(import.meta.dirname,'..');
const data=JSON.parse(readFileSync(resolve(root,'public/data/app.json'),'utf8'));
const modelText=readFileSync(resolve(root,'src/model.ts'),'utf8');
const js=ts.transpileModule(modelText,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {missing,fmt,annualValue,countryRows,growth}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
test('all 40 target countries have unique authentic assets and map geometry',()=>{
 const expected='DE GB FR IT ES PL NL SE BE CH AT DK NO PT CZ FI RO HU GR IE SK HR BG RS SI LT LV EE LU IS UA TR BY BA AL MK MD ME XK MT'.split(' ');
 assert.equal(data.countries.length,40);assert.deepEqual(new Set(data.countries.map(c=>c.id)),new Set(expected));
 const geo=JSON.parse(readFileSync(resolve(root,'public/assets/geography/europe-40.geojson'),'utf8'));
 assert.deepEqual(new Set(geo.features.map(f=>f.properties.iso2)),new Set(expected));
 for(const c of data.countries)assert.ok(existsSync(resolve(root,'public'+c.flag)),c.name+' flag');
});
test('primary trade has unique keys, exact unit conversion, valid dates and traceable source',()=>{
 const keys=new Set();
 for(const r of data.annual){const k=[r.country,r.year,r.flow].join(':');assert.ok(!keys.has(k),k);keys.add(k);assert.ok(r.year>=2022&&r.year<=2025);assert.equal(r.status,'primary_verified');assert.match(r.sourceUrl,/^https:\/\/wits\.worldbank\.org\//);assert.ok(Math.abs(r.valueUSD-Number(r.originalValue.replaceAll(',',''))*1000)<.01);if(r.quantityTonnes!==null)assert.ok(Math.abs(r.quantityTonnes-Number(r.originalQuantity.replaceAll(',',''))/1000)<.01);}
 assert.equal(data.annual.find(r=>r.country==='TR'&&r.year===2025&&r.flow==='exports').quantityTonnes,null);
});
test('missing is never zero and balances require both annual flows',()=>{
 assert.equal(missing(null),true);assert.equal(missing(''),true);assert.equal(missing(0),false);assert.equal(growth(10,0),null);assert.equal(growth(null,3),null);
 assert.match(fmt(1800000,'tonnes'),/ t$/);
 for(const year of [2022,2023,2024,2025,2026])for(const r of countryRows(data,year)){
  const i=annualValue(data.annual,r.country,year,'imports'),e=annualValue(data.annual,r.country,year,'exports');
  if(i==null||e==null)assert.equal(r.balance,null);else assert.equal(r.balance,e-i);
 }
 assert.ok(countryRows(data,2026).every(r=>r.imports===null&&r.exports===null&&r.balance===null));
});
test('registry identifiers resolve and each company has original source provenance',()=>{
 const ids=new Set(data.companies.map(c=>c.id));assert.equal(ids.size,data.companies.length);
 for(const c of data.companies){assert.ok(c.sourceRefs.length,c.name);if(c.parentId)assert.ok(ids.has(c.parentId),c.name);if(c.logo?.path){assert.ok(existsSync(resolve(root,'public'+c.logo.path)));assert.ok(c.logo.sourceUrl);assert.ok(c.logo.license);}}
 for(const f of data.factories){assert.ok(ids.has(f.companyId));assert.ok(f.sourceRefs.length);assert.equal(f.latitude,null);assert.equal(f.longitude,null);}
 for(const b of data.brands)if(b.ownerId)assert.ok(ids.has(b.ownerId));
});
test('single-exporter mirror evidence remains available across importing reporters',()=>{
 const evidence=data.partners.filter(p=>p.year===2025&&p.partnerCountry==='DE'&&p.country!=='DE');
 assert.ok(evidence.length>=25,'Germany has many distinct mirror destination observations');
 assert.ok(evidence.some(p=>p.country==='FR'));
});
test('source-only claims retain source-only status and independent source families are not doubled',()=>{
 assert.ok(data.metrics.every(r=>r.status==='source_report_only'));
 assert.ok(data.annual.every(r=>r.independentSourceCount===1));
 assert.ok(data.sources.every(s=>s.verificationStatus==='not_independently_retrieved'));
 assert.equal(data.documents.length,9);
});
