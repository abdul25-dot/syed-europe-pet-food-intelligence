export const missing=(v:any)=>v===null||v===undefined||v===''||!Number.isFinite(Number(v));
export function fmt(v:any,unit='USD',compact=true):string{
 if(missing(v))return 'Not available';const n=Number(v);const opt:Intl.NumberFormatOptions={maximumFractionDigits:compact?2:0};
 if(compact&&Math.abs(n)>=1e9)return (unit==='USD'?'$':unit==='EUR'?'€':'')+(n/1e9).toLocaleString('en-GB',{maximumFractionDigits:2})+'bn'+(unit==='tonnes'?' t':'');
 if(compact&&Math.abs(n)>=1e6)return (unit==='USD'?'$':unit==='EUR'?'€':'')+(n/1e6).toLocaleString('en-GB',{maximumFractionDigits:2})+'m'+(unit==='tonnes'?' t':'');
 if(compact&&Math.abs(n)>=1e3&&unit!=='USD'&&unit!=='EUR')return (n/1e3).toLocaleString('en-GB',{maximumFractionDigits:1})+'k'+(unit==='tonnes'?' t':'');
 return (unit==='USD'?'$':unit==='EUR'?'€':'')+n.toLocaleString('en-GB',opt)+(unit==='percent'?'%':unit==='tonnes'?' t':'');
}
export const sumKnown=(xs:any[])=>xs.filter(x=>!missing(x)).reduce((a,x)=>a+Number(x),0);
export function annualValue(annual:any[],cc:string,year:number,flow:string,unit='USD'){
 const r=annual.find(x=>x.country===cc&&x.year===year&&x.flow===flow);return r?(unit==='tonnes'?r.quantityTonnes:r.valueUSD):null;
}
export function countryRows(data:any,year:number){return data.countries.map((c:any)=>{
 const imports=annualValue(data.annual,c.id,year,'imports'),exports=annualValue(data.annual,c.id,year,'exports');
 const pop=data.populations.find((p:any)=>p.country===c.id&&p.reportingYear===year);
 return {...c,country:c.id,year,imports,exports,balance:missing(imports)||missing(exports)?null:exports-imports,importTonnes:annualValue(data.annual,c.id,year,'imports','tonnes'),exportTonnes:annualValue(data.annual,c.id,year,'exports','tonnes'),companies:data.companies.filter((x:any)=>x.countries?.includes(c.id)&&x.roles?.includes('manufacturer')).length,capacity:null,cats:pop?.cats??null,dogs:pop?.dogs??null};});}
export function growth(current:any,previous:any){return missing(current)||missing(previous)||previous<=0?null:(current/previous-1)*100;}
export function csvDownload(name:string,rows:any[]){if(!rows.length)return;const keys=Array.from(new Set(rows.flatMap(Object.keys)));const q=(v:any)=>'"'+String(v??'').replaceAll('"','""')+'"';const safe=(v:any)=>typeof v==='string'&&/^[=+@\-]/.test(v)?"'"+v:v;const text=keys.map(q).join(',')+'\r\n'+rows.map(r=>keys.map(k=>q(safe(typeof r[k]==='object'?JSON.stringify(r[k]):r[k]))).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
