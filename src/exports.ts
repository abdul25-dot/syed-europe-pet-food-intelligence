import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
export function pdfReport(title:string,year:number,rows:any[],notes:string[],sources:any[]){
 const doc=new jsPDF({orientation:'landscape',format:'a4'});const w=doc.internal.pageSize.getWidth();
 doc.setFillColor(23,43,77);doc.rect(0,0,w,30,'F');doc.setTextColor(255);doc.setFontSize(19);doc.text('European Pet Food Intelligence Platform',14,15);doc.setFontSize(9);doc.text(`${title} | Reporting year ${year} | Evidence checked 29 October 2026`,14,23);doc.setTextColor(23,43,77);
 autoTable(doc,{startY:37,head:[['Country','Imports USD','Exports USD','Balance USD','Import tonnes','Export tonnes','Manufacturers in registry']],body:rows.map(r=>[r.name,...['imports','exports','balance','importTonnes','exportTonnes','companies'].map(k=>r[k]==null?'Not available':Number(r[k]).toLocaleString('en-GB',{maximumFractionDigits:2}))]),styles:{fontSize:8,cellPadding:3},headStyles:{fillColor:[35,87,165]},alternateRowStyles:{fillColor:[247,249,252]},margin:{left:14,right:14},didDrawPage:()=>{doc.setFontSize(8);doc.setTextColor(110);doc.text(`HS230910 | gross reporter trade includes intra-European flows | Page ${doc.getNumberOfPages()}`,14,202);}});
 doc.addPage();doc.setTextColor(23,43,77);doc.setFontSize(17);doc.text('Definitions and evidence',14,18);let y=29;doc.setFontSize(9);for(const note of notes){const lines=doc.splitTextToSize(note,w-28);doc.text(lines,14,y);y+=lines.length*4.5+5;}
 doc.setFontSize(12);doc.text('Primary source links',14,y+5);y+=13;doc.setFontSize(7);
 for(const s of sources.slice(0,12)){const url=s.url||s.sourceUrl;if(!url)continue;const lines=doc.splitTextToSize(url,w-28);if(y+lines.length*4>191){doc.addPage();y=18;}doc.text(lines,14,y);doc.link(14,y-3,w-28,lines.length*4,{url});y+=lines.length*4+4;}
 doc.save(`European-Pet-Food-${title.replace(/[^a-z0-9]/gi,'-')}-${year}.pdf`);
}
