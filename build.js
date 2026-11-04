const fs=require('fs'),R=require('./assets/js/render.js'),{hash}=require('./netlify/lib/hash.js');
const c=JSON.parse(fs.readFileSync('data/content.json','utf8')),h=hash(c);
for(const p of c.built){fs.writeFileSync(p,R.renderDocument(p,c,h));console.log('built',p)}
