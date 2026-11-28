import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../mcp-site-worker.js';
const html=fs.readFileSync('index.html','utf8');
assert.match(html,/<input type="email"[^>]*id="fb-email"[^>]*required/);
assert(!html.includes('optional reply email'));
for(const l of ['fr','es','pt','tr','id','hr','sl','zh','hi','ta','th']){let d=JSON.parse(fs.readFileSync('i18n/'+l+'.json'));assert(d['862']);assert(d['863']);}
const env={DB:{prepare(){return {bind(){return this},async run(){return {success:true}}}}},SHOTS:{},TURNSTILE_SECRET:'test',LINK_SECRET:'test'};
for(const type of ['Suggest Edits','Improve Guide']){
 for(const email of [undefined,'','   ','wrong','x@y','x'.repeat(201)]){
  let form=new FormData();form.set('message','Test message');form.set('type',type);form.set('page','https://germandex.com/manifesto');if(email!==undefined)form.set('email',email);
  let r=await worker.fetch(new Request('https://germandex.com/api/feedback',{method:'POST',headers:{Origin:'https://germandex.com'},body:form}),env,{});assert.equal(r.status,400);assert.equal((await r.json()).error,'Invalid fields');
 }
 let form=new FormData();form.set('message','Test message');form.set('type',type);form.set('page','https://germandex.com/manifesto');form.set('email','test@example.invalid');
 let r=await worker.fetch(new Request('https://germandex.com/api/feedback',{method:'POST',headers:{Origin:'https://germandex.com'},body:form}),env,{});assert.equal((await r.json()).error,'Invalid submission ID');
}
console.log('Mandatory-email checks passed: both submission types reject absent, blank, malformed and oversized emails; valid emails pass the field gate. No live submissions sent.');
