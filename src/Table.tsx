import {useMemo,useState} from 'react';
import {flexRender,getCoreRowModel,getSortedRowModel,useReactTable,SortingState} from '@tanstack/react-table';
import {ChevronDown,ChevronUp,ArrowUpDown,Download} from 'lucide-react';
import {csvDownload} from './model';
export function DataTable({rows,columns,name='evidence',pageSize=15}:{rows:any[];columns:any[];name?:string;pageSize?:number}){
 const [sorting,setSorting]=useState<SortingState>([]),[page,setPage]=useState(0);
 const table=useReactTable({data:rows,columns,state:{sorting},onSortingChange:setSorting,getCoreRowModel:getCoreRowModel(),getSortedRowModel:getSortedRowModel()});
 const sorted=table.getRowModel().rows;const p=Math.min(page,Math.max(0,Math.ceil(sorted.length/pageSize)-1));
 return <><div className="table-wrap"><table className="data-table"><thead>{table.getHeaderGroups().map(g=><tr key={g.id}>{g.headers.map(h=><th key={h.id}><button onClick={h.column.getToggleSortingHandler()}>{flexRender(h.column.columnDef.header,h.getContext())}{h.column.getCanSort()&&(h.column.getIsSorted()==='asc'?<ChevronUp size={12}/>:h.column.getIsSorted()==='desc'?<ChevronDown size={12}/>:<ArrowUpDown size={11}/>)}</button></th>)}</tr>)}</thead><tbody>{sorted.slice(p*pageSize,(p+1)*pageSize).map(r=><tr key={r.id}>{r.getVisibleCells().map(c=><td key={c.id}>{flexRender(c.column.columnDef.cell,c.getContext())}</td>)}</tr>)}</tbody></table>{!rows.length&&<div className="empty-state">No records match this selection. Missing values have not been estimated.</div>}</div><div className="table-footer"><span>{rows.length?`${p*pageSize+1}–${Math.min((p+1)*pageSize,rows.length)} of ${rows.length.toLocaleString()} records`:'0 records'}</span><div><button className="text-button" onClick={()=>csvDownload(`${name}.csv`,rows)}><Download size={13}/>CSV</button><button disabled={!p} onClick={()=>setPage(p-1)}>Previous</button><button disabled={(p+1)*pageSize>=rows.length} onClick={()=>setPage(p+1)}>Next</button></div></div></>;
}
