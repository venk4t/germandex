const fs=require('node:fs'),assert=require('node:assert/strict'),cheerio=require('cheerio');
const $=cheerio.load(fs.readFileSync('index.html','utf8')),seo=JSON.parse(fs.readFileSync('seo.json','utf8')),sitemap=fs.readFileSync('sitemap.xml','utf8');
const langs=['en','fr','es','pt','tr','id','hr','sl','zh','hi','ta','th'];
const cities=['bonn','kassel','magdeburg'];
for(const c of cities){
 for(const t of ['admin','housing','medical','sports','restaurants','party','groceries']){
  const route='/'+c+'/'+t,a=$(`article[data-route="${route}"]`);assert.equal(a.length,1,route);assert.equal(a.find('h1').length,1,route);assert(a.find('a[href^="http"]').length>0);
  for(const l of langs){assert(seo.T[l][route]);assert(sitemap.includes('https://germandex.com/'+(l==='en'?'':l+'/')+c+'/'+t+'</loc>'));
   if(l==='en')continue;let d=JSON.parse(fs.readFileSync('i18n/'+l+'.json','utf8'));a.find('[data-i18n]').each((i,e)=>assert.equal(typeof d[$(e).attr('data-i18n')],'string',l+' '+route+' '+$(e).attr('data-i18n')));
  }
 }
 assert.equal($(`article[data-route="/${c}/restaurants"] .venue`).length,3);assert.equal($(`article[data-route="/${c}/party"] .venue`).length,2);
 assert.equal($(`.ccourse[data-city="${c}"]`).length,1);
 assert.equal($(`.cap[data-city="${c}"]`).length,1);assert(fs.statSync('img/'+c+'.jpg').size>10000);
 for(const n of $(`article[data-city="${c}"] .venue`).toArray()){let a=$(n);assert.equal(a.find('a[href*="reddit.com"]').length,1);assert.equal(a.find('a[href*="google.com/maps"]').length,1);assert(a.text().includes('Google'))}
}
assert.equal($('article.page').length,130);assert.equal(new Set($('article.page').map((i,e)=>$(e).attr('data-route')).get()).size,130);
console.log('Three-city checks passed: 21 pages, 12 languages, 15 review-backed picks, course blocks, photos, sitemap and metadata.');
