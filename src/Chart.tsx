import {useEffect,useRef} from 'react';
import * as echarts from 'echarts';
export function Chart({option,height=300,onClick}:{option:any;height?:number;onClick?:(p:any)=>void}){
 const element=useRef<HTMLDivElement>(null),instance=useRef<echarts.ECharts|null>(null);
 useEffect(()=>{if(!element.current)return; const chart=echarts.init(element.current,undefined,{renderer:'svg'});instance.current=chart;const ro=new ResizeObserver(()=>chart.resize());ro.observe(element.current);return()=>{ro.disconnect();chart.dispose();};},[]);
 useEffect(()=>{const c=instance.current;if(!c)return;c.setOption({animationDuration:250,textStyle:{fontFamily:'Inter, Arial, sans-serif',color:'#61718a'},color:['#2357A5','#158A8A','#8aabd6','#72b8ad','#b4c4db','#d8b77b'],...option},true);c.off('click');if(onClick)c.on('click',onClick);},[option,onClick]);
 return <div className="chart" role="img" aria-label={option?.title?.text || 'Interactive analytical chart'} style={{height,width:'100%',minWidth:0}} ref={element}/>;
}
