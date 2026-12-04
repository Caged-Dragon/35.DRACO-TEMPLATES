import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {prepareCatalog,queryCatalog} from '../catalog.mjs';
const index=prepareCatalog(JSON.parse(readFileSync(new URL('../data/catalog.json',import.meta.url),'utf8')));
export default function handler(req,res){
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Content-Type','application/json; charset=utf-8');
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET'&&req.method!=='HEAD'){res.setHeader('Allow','GET, HEAD');return res.status(405).json({error:'method_not_allowed'});}
 try{
  if(typeof req.url!=='string'||req.url.length>2048)return res.status(400).json({error:'invalid_query'});
  const result=queryCatalog(index,new URL(req.url,'https://catalog.invalid').searchParams);
  const body=JSON.stringify(result),etag='"'+createHash('sha256').update(body).digest('hex')+'"';
  res.setHeader('ETag',etag);
  res.setHeader('Cache-Control','public, max-age=60, s-maxage=300, stale-while-revalidate=600');
  if(req.headers['if-none-match']===etag)return res.status(304).end();
  if(req.method==='HEAD')return res.status(200).end();
  return res.status(200).send(body);
 }catch{return res.status(400).json({error:'invalid_query'});}
}
