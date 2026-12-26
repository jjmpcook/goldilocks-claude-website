import assert from 'node:assert/strict';
import {readFile,readdir,writeFile} from 'node:fs/promises';
import {createClient} from '@supabase/supabase-js';
const dir='imports/hotels/ready-to-list-approved-2026-12-25';
const inputs=[];
for(const f of (await readdir(dir)).filter(x=>x.endsWith('.json'))){
 const path=f==='1-75-paris-la-treve.json'?'imports/hotels/la-treve-update-2026-12-25/'+f:dir+'/'+f;
 const d=JSON.parse(await readFile(path,'utf8'));if(!d.onHold)inputs.push(d);
}
const db=createClient(process.env.SUPABASE_URL??process.env.VITE_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
async function rows(q){const {data,error}=await q;if(error)throw Error(error.message);return data;}
const hotels=await rows(db.from('hotels').select('id,slug,status,price_level,place_id').in('slug',[...inputs.map(d=>d.hotel.slug),'argonaut-hotel','lotte-new-york-palace']));
const ids=hotels.map(h=>h.id);
const rooms=await rows(db.from('room_options').select('*').in('hotel_id',ids));
const media=await rows(db.from('hotel_media').select('*').in('hotel_id',ids));
for(const h of hotels.filter(h=>h.slug==='argonaut-hotel')){
 assert.equal(h.status,'draft','Argonaut hotel must remain draft');
 assert(rooms.filter(r=>r.hotel_id===h.id).every(r=>r.status==='draft'),'Argonaut rooms must remain draft');
 assert(media.filter(m=>m.hotel_id===h.id).every(m=>m.status==='draft'),'Argonaut media must remain draft');
}
const towers=hotels.find(h=>h.slug==='the-towers-at-lotte-new-york-palace');
assert(!towers.place_id,'Towers must have no shared place ID');
assert(hotels.filter(h=>h.slug==='lotte-new-york-palace').every(h=>h.id!==towers.id));
const report=[];const assets=[];
for(const d of inputs){
 const matches=hotels.filter(h=>h.slug===d.hotel.slug);assert.equal(matches.length,1);
 const h=matches[0];assert.equal(h.status,'published');assert.equal(h.price_level,d.hotel.priceLevel);
 const own=rooms.filter(r=>r.hotel_id===h.id&&r.status==='published');
 const photos=media.filter(m=>m.hotel_id===h.id&&m.status==='published');
 assert.deepEqual(own.map(r=>r.slug).sort(),d.roomOptions.map(r=>r.slug).sort());
 assert.deepEqual(photos.map(m=>m.storage_path).sort(),d.media.map(m=>m.storagePath).sort());
 for(const r of d.roomOptions){
  const stored=own.find(x=>x.slug===r.slug);
  for(const [input,column] of Object.entries({roomType:'room_type',maxOccupancy:'max_occupancy',beds:'beds',bathrooms:'bathrooms',sizeSqFt:'size_sq_ft',description:'description',bathroomSummary:'bathroom_summary',sleepingSpaces:'sleeping_spaces',sleepingArrangement:'sleeping_arrangement'}))
   if(r[input]!==undefined)assert.deepEqual(stored[column],r[input],h.slug+'/'+r.slug+'/'+column);
 }
 for(const m of d.media){
  assets.push(m.storagePath);
  if(m.kind!=='floor_plan')assets.push(m.storagePath.replace(/\.[^/.]+$/,'.thumb.jpg'));
 }
 report.push({hotel:h.slug,rooms:own.length,photos:photos.filter(x=>x.media_kind!=='floor_plan').length,floorPlans:photos.filter(x=>x.media_kind==='floor_plan').length,priceLevel:h.price_level});
}
let checked=0;
await Promise.all(Array.from({length:6},async()=>{while(assets.length){
 const p=assets.pop();const r=await fetch((process.env.SUPABASE_URL??process.env.VITE_SUPABASE_URL)+'/storage/v1/object/public/hotel-photos/'+p,{method:'HEAD',signal:AbortSignal.timeout(30000)});
 assert.equal(r.status,200,'Public image missing: '+p);assert.match(r.headers.get('content-type'),/^image\//);checked++;
}}));
console.table(report);console.log('Public originals and thumbnails checked:',checked);
await writeFile('/private/tmp/goldilocks-published-audit.json',JSON.stringify({report,checked,argonaut:hotels.filter(h=>h.slug==='argonaut-hotel').map(h=>({slug:h.slug,status:h.status}))},null,2)+'\n');
