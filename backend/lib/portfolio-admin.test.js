// Isolated API regression test. No real database, credentials or Cloudinary account are used.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { once } from 'node:events';
import { PLANS, COMPARE } from '../../frontend/src/components/bpoh/portfolioData.js';
test('admin content, media edits, ordering, settings and access control', async () => {
  process.env.MONGODB_URI='mongodb://test.invalid/mock';
  process.env.AUTH_SECRET='isolated-test-session-secret-1234567890';
  process.env.CLOUDINARY_CLOUD_NAME='test-only'; process.env.CLOUDINARY_API_KEY='12345'; process.env.CLOUDINARY_API_SECRET='fake-secret';
  global.__mongooseCache={conn:{},promise:null};
  const {Admin}=await import('../models/Admin.js');
  const {PortfolioContent}=await import('../models/PortfolioContent.js');
  const {PortfolioItem}=await import('../models/PortfolioItem.js');
  const {ActivityLog}=await import('../models/ActivityLog.js');
  const {Settings}=await import('../models/Settings.js');
  const {signSession}=await import('./jwt.js');
  const {cloudinarySignature}=await import('./cloudinary.js');
  const app=(await import('../app.js')).default;
  const id='123456789012345678901234';
  const admin={_id:id,email:'qa@example.invalid',name:'QA',isActive:true,tokenVersion:0};
  const settings={ownerName:'QA',contactEmail:'qa@example.invalid',socialLinks:[{label:'QA',url:'https://example.invalid'}],seoTitle:'QA Title',seoDescription:'QA description'};
  let sections={},items=[], deleted=[];
  const chain=value=>({lean:async()=>structuredClone(value),select(){return this},sort(){return this}});
  const match=(x,f)=>Object.entries(f).every(([k,v])=>v && typeof v==='object' && '$ne' in v ? x[k]!==v.$ne:x[k]===v);
  Admin.findById=()=>chain(admin);
  Settings.findOne=()=>chain(settings);
  PortfolioContent.findOne=()=>chain({sections});
  PortfolioContent.updateOne=async(_,change)=>{for(const [k,v] of Object.entries(change.$set||{}))sections[k.split('.')[1]]=v;for(const k of Object.keys(change.$unset||{}))delete sections[k.split('.')[1]];};
  PortfolioItem.find=(f={})=>chain(items.filter(x=>match(x,f)).sort((a,b)=>a.displayOrder-b.displayOrder));
  PortfolioItem.findOne=(f={})=>chain(items.filter(x=>match(x,f)).at(-1)||null);
  PortfolioItem.create=async d=>{const x={...d,_id:crypto.randomBytes(12).toString('hex')};items.push(x);return {_id:x._id,toObject:()=>x};};
  PortfolioItem.findById=async id=>items.find(x=>x._id===id)||null;
  PortfolioItem.findOneAndUpdate=(f,change)=>{const x=items.find(x=>match(x,f)); if(x)Object.assign(x,change.$set); return chain(x||null);};
  PortfolioItem.bulkWrite=async writes=>{for(const {updateOne:{filter,update}} of writes){const x=items.find(x=>match(x,filter));if(x)Object.assign(x,update.$set);}};
  ActivityLog.create=async()=>{};
  const realFetch=global.fetch;
  global.fetch=async(url,opts)=>{
    if(!String(url).includes('api.cloudinary.com'))return realFetch(url,opts);
    const p=opts.body.get('public_id');
    if(String(url).endsWith('/destroy')){deleted.push(p);return Response.json({result:'ok'});}
    return Response.json({public_id:p,resource_type:'image',version:1,bytes:50,format:'png',secure_url:'https://res.cloudinary.com/test-only/image/upload/v1/'+p+'.png',signature:cloudinarySignature({public_id:p,version:1},process.env.CLOUDINARY_API_SECRET)});
  };
  const server=app.listen(0,'127.0.0.1');await once(server,'listening');
  const base='http://127.0.0.1:'+server.address().port;
  const token=await signSession({sub:id,email:admin.email,tv:0});
  const req=async(path,method='GET',body,expected=200,auth=true)=>{
    const headers={Origin:base,...(auth?{Cookie:'bpoh_admin='+token}:{}),...(body!==undefined&&!(body instanceof FormData)?{'Content-Type':'application/json'}:{})};
    const r=await realFetch(base+path,{method,headers,body:body===undefined?undefined:body instanceof FormData?body:JSON.stringify(body)});
    const data=await r.json();assert.equal(r.status,expected,path+': '+JSON.stringify(data));return data;
  };
  const form=(fields,image=false)=>{const data=new FormData();for(const[k,v]of Object.entries(fields))data.set(k,String(v));if(image)data.set('file',new Blob([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+VFa0AAAAASUVORK5CYII=','base64')],{type:'image/png'}),'qa.png');return data;};
  try{
    await req('/api/admin/portfolio/content','GET',undefined,401,false);
    assert.deepEqual((await req('/api/portfolio')).settings,settings);
    const planOrder=[PLANS[2],PLANS[0],{...PLANS[1],id:'new-workspace'}];
    await req('/api/admin/portfolio/content/plans','PUT',{data:planOrder});
    assert.deepEqual((await req('/api/admin/portfolio/content')).content.compare[0],[COMPARE[0][0],COMPARE[0][3],COMPARE[0][1],false]);
    await req('/api/admin/portfolio/content/compare','PUT',{data:[['Feature',true,false]]},400);
    await req('/api/admin/portfolio/content/plans','PUT',{data:[PLANS[0],PLANS[0]]},400);
    await req('/api/admin/portfolio/content/plans','DELETE');
    assert.equal((await req('/api/admin/portfolio/content')).content.compare[0].length,PLANS.length+1);
    for(const [fields,update,image] of [
      [{kind:'client',name:'QA'},{name:'Edited'},true],
      [{kind:'gallery',title:'QA',galleryType:'system'},{title:'Edited',galleryType:'shop'},true],
      [{kind:'screen',title:'brand-logo-dark',device:'pc'},{title:'brand-logo-light'},true],
      [{kind:'testimonial',name:'QA',shop:'QA',rating:5,text:'QA'},{rating:4,text:'Edited'},false],
      [{kind:'video',title:'QA',youtube:'https://youtu.be/abcdefghijk',steps:'one'},{title:'Edited',steps:'one\ntwo'},false],
      [{kind:'voice',name:'QA',shop:'QA',youtube:'https://youtu.be/abcdefghijk'},{name:'Edited'},false],
    ]){
      const old=(await req('/api/admin/portfolio','POST',form(fields,image),201)).item;
      const next=(await req('/api/admin/portfolio/'+old.id,'PATCH',form({...fields,...update}))).item;
      assert.equal(next.id,old.id);
      if(image)assert.equal(next.imageUrl,old.imageUrl);
      if(fields.kind==='video')assert.deepEqual(next.steps,['one','two']);
      if(fields.kind==='testimonial')assert.equal(next.rating,4);
      if(fields.kind==='client'){
        const newer=(await req('/api/admin/portfolio/'+old.id,'PATCH',form({...fields,...update},true))).item;
        assert.notEqual(newer.imageUrl,old.imageUrl);assert.equal(deleted.length,1);
      }
    }
    const a=items.find(x=>x.kind==='gallery');
    const b=(await req('/api/admin/portfolio','POST',form({kind:'gallery',title:'Second',galleryType:'system'},true),201)).item;
    await req('/api/admin/portfolio/order','PUT',{kind:'gallery',ids:[b.id,a._id]});
    assert.deepEqual((await req('/api/portfolio')).items.filter(x=>x.kind==='gallery').map(x=>x.id),[b.id,a._id]);
    await req('/api/admin/portfolio/order','PUT',{kind:'gallery',ids:[b.id]},409);
    await req('/api/admin/portfolio/'+a._id,'PATCH',form({kind:'client',name:'wrong'}),400);
  }finally{server.close();server.closeAllConnections?.();global.fetch=realFetch;}
});
