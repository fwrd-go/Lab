/* FWRD LAB — fictional test fixtures, no production data. */
(()=>{
const fetchReal=window.fetch.bind(window);
const sample=[
['LAB000000001','101 Example Lane','North Park',39.735,-104.975,'available','Vacant Lot',4200,500],
['LAB000000002','202 Example Avenue','East Park',39.712,-104.945,'available','Vacant Lot',7100,1000],
['LAB000000003','303 Example Road','South Park',39.687,-104.975,'owner occupancy','Structure',5400,1500],
['LAB000000004','404 Example Court','West Park',39.712,-105.005,'structure rehabilitation','Structure',6200,1],
['LAB000000005','505 Example Lane','North Park',39.738,-104.978,'demolition pathway','Structure',6800,1],
['LAB000000006','606 Example Avenue','East Park',39.715,-104.948,'approved application','Vacant Lot',5200,1000]];
const records=Object.fromEntries(sample.map(([id,address,neighborhood,latitude,longitude,portal_status,inventory_type,parcel_square_feet,asking_price])=>[id,{parcel_id:id,address,neighborhood,latitude,longitude,portal_status,inventory_type,parcel_square_feet,asking_price,owner:'Fictional Property Trust',postal_code:'00001',zoning:'R-1',property_class:inventory_type,status:'verified',building_square_feet:inventory_type==='Structure'?1200:0,year_built:inventory_type==='Structure'?1950:null,current_property_url:'https://demo.invalid/listing/'+id}]));
const fc=features=>({type:'FeatureCollection',features});
const rect=(x,y,dx,dy,properties)=>({type:'Feature',properties,geometry:{type:'Polygon',coordinates:[[[x-dx,y-dy],[x+dx,y-dy],[x+dx,y+dy],[x-dx,y+dy],[x-dx,y-dy]]]}});
const neighborhoods=fc([[-104.975,39.738,'North Park'],[-104.945,39.712,'East Park'],[-104.975,39.684,'South Park'],[-105.005,39.712,'West Park']].map(([x,y,name])=>rect(x,y,.012,.012,{name})));
const point=(r,extra={})=>({type:'Feature',geometry:{type:'Point',coordinates:[r.longitude,r.latitude]},properties:{address:r.address,neighborhood:r.neighborhood,zip:r.postal_code,owner:r.owner,parcel_type:r.inventory_type,zoning:r.zoning,...extra}});
const work=fc(Object.values(records).slice(0,3).map((r,i)=>point(r,{status:'Open',record_type:'Sample maintenance',date_opened:'2026-11-15',description:'Illustrative work order',record_id:'DEMO-W'+i})));
const base=Object.entries({DATA_NEIGHBORHOODS:neighborhoods,DATA_METRO:fc(Object.values(records).map(r=>point(r))),DATA_WORK:work,DATA_ANNUAL:fc([]),DATA_ZONING:fc([]),DATA_MUNICIP:fc([]),DATA_DESIGNATED:fc([])}).map(([k,v])=>'const '+k+' = '+JSON.stringify(v)+';\n').join('');
const history=sample.flatMap(([id,address,area,lat,lng],i)=>[['DEMO-C'+i,address,'Closed','2026-10-15','Sample maintenance','2026-09-15',lat,lng],...(i%2===0?[['DEMO-P'+i,address,'Awaiting Payment','2026-11-15','Sample civil penalty','2026-10-15',lat,lng]]:[])]);
const json=v=>new Response(JSON.stringify(v),{headers:{'Content-Type':'application/json'}});
async function historyFile(rows){const stream=new Blob([JSON.stringify(rows)]).stream().pipeThrough(new CompressionStream('gzip'));const bytes=new Uint8Array(await new Response(stream).arrayBuffer());return new Response(btoa(String.fromCharCode(...bytes)));}
window.fetch=async function(input,opts){
 const raw=typeof input==='string'?input:input instanceof URL?input.href:input.url;
 const url=new URL(raw,location.href),path=url.pathname;
 if(path.endsWith('/citywide-base.html'))return new Response(base);
 if(path.endsWith('/landbank-verification.json'))return json({source:'live published inventory (simulated fixture)',checked_at:new Date().toISOString(),lba_published_total:sample.length,records});
 if(/\/vap-closed-\d\d\.txt$/.test(path))return historyFile(path.endsWith('00.txt')?history:[]);
 if(url.hostname==='demo.invalid'){
   if(path.startsWith('/parcel')){const id=sample.find(r=>(url.searchParams.get('where')||'').includes(r[0]));return json(fc(id?[rect(id[4],id[3],.00019,.00016,{PARCELID:id[0]})]:[]));}
   if(path.startsWith('/district'))return json(fc(Array.from({length:26},(_,i)=>rect(-105.025+(i%7)*.015,39.66+Math.floor(i/7)*.028,.0074,.0138,{COUNDIST:i+1}))));
   if(path.startsWith('/zip'))return json(fc([rect(-104.975,39.712,.06,.06,{ZIPCODE:'00001'})]));
   if(path.startsWith('/geocode')){const q=String(url.searchParams.get('SingleLine')||url.searchParams.get('singleLine')||'').toLowerCase();return json({candidates:sample.filter(r=>!q||r[1].toLowerCase().includes(q)||q.includes(r[1].toLowerCase())).map(r=>({address:r[1],score:100,location:{x:r[4],y:r[3]},attributes:{Addr_type:'PointAddress'}}))});}
   return json({features:[]});
 }
 return fetchReal(input,opts);
};
document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(a&&(/^(https:\/\/demo\.invalid|mailto:|tel:)/i.test(a.getAttribute('href')||''))){e.preventDefault();alert('FWRD LAB: simulated link. No application or communication is sent.');}},true);
})();