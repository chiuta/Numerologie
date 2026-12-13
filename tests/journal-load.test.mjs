// Run: node tests/journal-load.test.mjs  (needs playwright)
import {chromium} from 'playwright';
import {fileURLToPath} from 'url';import {dirname,join} from 'path';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+root+'/index.html');
await p.evaluate(()=>document.querySelector('a[data-target=jurnal]').click());
await p.fill('#journalText','vechi');
await p.setInputFiles('#journalFile',{name:'j.txt',mimeType:'text/plain',buffer:Buffer.from('nou text')});
await p.waitForFunction(()=>document.getElementById('journalText').value.includes('nou text'));
const v=await p.inputValue('#journalText');
await p.setInputFiles('#journalFile',{name:'big.txt',mimeType:'text/plain',buffer:Buffer.alloc(1100000,97)});
const v2=await p.inputValue('#journalText');
console.log(JSON.stringify(v),v2===v,errs);
if(v!=='vechi\n\nnou text'||v2!==v||errs.length)process.exit(1);
await b.close();
