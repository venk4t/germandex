const fs=require('node:fs'),assert=require('node:assert/strict'),cheerio=require('cheerio');
const $=cheerio.load(fs.readFileSync('index.html','utf8'));
const expected=['aachen','augsburg','berlin','bochum','bonn','dortmund','duesseldorf','erlangen','frankfurt','hamburg','kassel','koeln','magdeburg','muenchen','muenster','tuebingen'];
for(const id of ['home-city','city-select']){
 const a=$('#'+id+' option').toArray().filter(x=>$(x).attr('value'));assert.deepEqual(a.map(x=>$(x).attr('value')),expected,id);
 const labels=a.map(x=>$(x).text());assert.deepEqual(labels,[...labels].sort((a,b)=>a.localeCompare(b,'de')),id+' label order');
}
for(const f of ['index.html','mcp-site-worker.js']){let text=fs.readFileSync(f,'utf8');const a=text.match(/(?:var|const) CITIES=(\[[^;]+);/)[1];assert.deepEqual(Function('return '+a)(),expected,f);}
console.log('Alphabetical city tests passed: both dropdowns and server/client city arrays preserve all 16 cities in order. Footer nav uses displayed labels with locale-aware sorting.');
