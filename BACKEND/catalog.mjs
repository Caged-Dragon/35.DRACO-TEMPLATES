// Public design metadata only. No account data, tokens, file uploads or external dependencies.
export function prepareCatalog(entries){
 return entries.map(item=>({item,term:[item.title,item.group,item.description,item.id].join(' ').toLowerCase()}));
}
export function queryCatalog(index,params){
 const allowed=['q','group','page','limit','sort'];
 for(const key of params.keys())if(!allowed.includes(key)||params.getAll(key).length!==1)throw new Error('invalid query');
 const q=(params.get('q')||'').trim().toLowerCase(),group=(params.get('group')||'').trim(),sort=params.get('sort')||'featured';
 const number=(key,fallback,max)=>{const raw=params.get(key);if(raw===null)return fallback;if(!/^[1-9]\d{0,4}$/.test(raw)||Number(raw)>max)throw new Error('invalid query');return Number(raw);};
 const page=number('page',1,1000),limit=number('limit',24,100);
 if(q.length>100||group.length>80||!['featured','az','za'].includes(sort))throw new Error('invalid query');
 const list=index.filter(x=>(!group||x.item.group===group)&&(!q||x.term.includes(q))).map(x=>x.item);
 if(sort==='az'||sort==='za')list.sort((a,b)=>(sort==='az'?1:-1)*a.title.localeCompare(b.title)||Number(a.number)-Number(b.number));
 else list.sort((a,b)=>Number(b.featured)-Number(a.featured)||Number(a.number)-Number(b.number));
 return {items:list.slice((page-1)*limit,page*limit),total:list.length,page,limit,hasMore:page*limit<list.length};
}
