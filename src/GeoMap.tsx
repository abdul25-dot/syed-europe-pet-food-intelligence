import {useEffect,useMemo,useState} from 'react';
import * as echarts from 'echarts';
import {geoCentroid,geoArea} from 'd3-geo';
import {Chart} from './Chart';
import {fmt,missing} from './model';
type Props={countries:any[];rows:any[];metric:string;onCountry:(cc:string)=>void;selected?:string;world?:boolean;height?:number;flows?:any[];factories?:any[]};
export default function GeoMap({countries,rows,metric,onCountry,selected,world=false,height=370,flows=[],factories=[]}:Props){
 const [geo,setGeo]=useState<any>(null),[back,setBack]=useState<any>(null),[error,setError]=useState(false);
 useEffect(()=>{Promise.all([fetch('/assets/geography/europe-40.geojson').then(r=>r.json()),fetch('/assets/geography/world-110m.geojson').then(r=>r.json())]).then(([a,b])=>{setGeo(a);setBack(b)}).catch(()=>setError(true));},[]);
 const option=useMemo(()=>{
 if(!geo||!back)return null;
 const features=geo.features.map((f:any)=>({...f,properties:{...f.properties,name:f.properties.iso2}}));
 const mapname=world?'intelligence-world':'intelligence-europe';
 // The world base is context; target-country geometry is preserved at higher resolution.
 const targetNames=new Set(geo.features.flatMap((f:any)=>[f.properties.name,f.properties.nameLong]));
 const context=world?back.features.filter((f:any)=>!targetNames.has(f.properties.name)):[];
 echarts.registerMap(mapname,{type:'FeatureCollection',features:[...context,...features]} as any);
 const points:any={};for(const f of features){let g=f.geometry;if(g.type==='MultiPolygon'){const parts=g.coordinates.map((p:any)=>({type:'Polygon',coordinates:p}));g=parts.sort((a:any,b:any)=>geoArea(b)-geoArea(a))[0];}points[f.properties.name]=geoCentroid({type:'Feature',geometry:g,properties:{}} as any);}
 const mapdata=rows.map((r:any)=>({name:r.country,value:missing(r[metric])?undefined:r[metric],itemStyle:r.country===selected?{borderColor:'#163c79',borderWidth:2}:undefined}));
 const values=rows.map(r=>r[metric]).filter(v=>!missing(v));const max=Math.max(1,...values.map(Math.abs));
 const signed=metric==='balance';
 const series:any[]=[{type:'map',map:mapname,geoIndex:0,data:mapdata,selectedMode:false}];
 const arcs=flows.filter(f=>points[f.country]&&points[f.partnerCountry]&&f.country!==f.partnerCountry).sort((a,b)=>b.valueUSD-a.valueUSD).slice(0,35);
 if(arcs.length)series.push({type:'lines',coordinateSystem:'geo',zlevel:2,data:arcs.map(f=>({coords:[points[f.partnerCountry],points[f.country]],value:f.valueUSD,name:`${f.partnerName} → ${countries.find(c=>c.id===f.country)?.name||f.country}`})),lineStyle:{color:'#158a8a',width:1.4,opacity:.45,curveness:.23},effect:{show:false},tooltip:{formatter:(p:any)=>`${p.name}<br/>${fmt(p.value)} · ${arcs[0]?.year}`}});
 const pins=factories.filter(f=>Number.isFinite(f.latitude)&&Number.isFinite(f.longitude));
 if(pins.length)series.push({type:'scatter',coordinateSystem:'geo',data:pins.map(f=>({name:f.name,value:[f.longitude,f.latitude,f.capacityTonnes]})),symbolSize:10,itemStyle:{color:'#158a8a'}});
 return {tooltip:{trigger:'item',backgroundColor:'#fff',borderColor:'#dce3ed',textStyle:{color:'#172b4d'},formatter:(p:any)=>{const c=countries.find(c=>c.id===p.name);if(!c)return p.name;const r=rows.find(x=>x.country===c.id);const val=r?.[metric];return `<div style="padding:4px;min-width:170px"><img width="24" height="16" style="object-fit:cover;vertical-align:middle;margin-right:8px" src="${c.flag}"/><b>${c.name}</b><div style="margin-top:9px;font-size:18px">${fmt(val,/Tonnes/.test(metric)?'tonnes':metric==='companies'||metric==='cats'||metric==='dogs'?'count':'USD')}</div><div style="margin-top:6px;font-size:11px;color:#6b7890">${r?.year||'Undated'} · ${missing(val)?'No compatible record':metric==='companies'?'Document registry count':metric==='cats'||metric==='dogs'?'Published population estimate':'Primary-source record'} · click to explore</div></div>`;}},
 visualMap:{type:'continuous',min:signed?-max:0,max,show:true,orient:'horizontal',left:18,bottom:4,itemWidth:7,itemHeight:115,text:[signed?'Surplus / higher':'Higher','Lower'],textGap:8,textStyle:{fontSize:10,color:'#718099'},calculable:false,inRange:{color:signed?['#bd7474','#eef2f7','#2f76af']:['#e7eef8','#99bcdf','#477eb9','#19477f']},outOfRange:{color:'#e7ebf1'},seriesIndex:0},
 geo:{map:mapname,roam:true,zoom:1,boundingCoords:world?undefined:[[-28,74],[53,31]],left:12,right:12,top:10,bottom:45,scaleLimit:{min:.7,max:14},itemStyle:{areaColor:'#e9edf3',borderColor:'#ffffff',borderWidth:.7},emphasis:{itemStyle:{areaColor:'#a2c6e8'},label:{show:false}},label:{show:false}},series};
 },[geo,back,rows,metric,selected,world,flows,factories]);
 if(error)return <div className="empty-state">Geographic assets could not be loaded. All 40 countries remain available in the country selector.</div>;
 return <div className="map-wrap">{option?<Chart height={height} option={option} onClick={p=>{if(countries.some(c=>c.id===p.name))onCountry(p.name)}}/>:<div className="map-loading">Loading geographic evidence…</div>}<div className="map-caption">Natural Earth · borders are for analytical reference · scroll to zoom</div><div className="micro-countries">{['LU','MT','XK'].map(id=>{const c=countries.find(c=>c.id===id);return c&&<button key={id} title={`Explore ${c.name}`} onClick={()=>onCountry(id)}><img className="flag" src={c.flag}/>{c.name}</button>})}</div></div>;
}
