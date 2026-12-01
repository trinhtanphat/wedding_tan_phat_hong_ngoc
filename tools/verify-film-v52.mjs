import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const html=fs.readFileSync(path.join(root,'demo','index.html'),'utf8');
const js=fs.readFileSync(path.join(root,'demo','film-v52.js'),'utf8');
const css=fs.readFileSync(path.join(root,'demo','film-v52.css'),'utf8');
const video=path.join(root,'assets','videos','phat-ngoc-royal-wedding-v52.mp4');
const poster=path.join(root,'assets','videos','phat-ngoc-v52-poster.jpg');
const pageOrder=['id="album"','id="film"','id="event"'].map(s=>html.indexOf(s));
assert.ok(pageOrder.every(x=>x>0)&&pageOrder[0]<pageOrder[1]&&pageOrder[1]<pageOrder[2],'Film must be between album and event');
assert.equal((html.match(/href="#film"/g)||[]).length,2,'Both desktop/mobile menus must link to film');
assert.equal((html.match(/id="weddingFilm"/g)||[]).length,1);
assert.match(html,/<video id="weddingFilm" controls playsinline preload="none"/);
assert.doesNotMatch(html,/<video[^>]*autoplay/);
assert.match(html,/<link rel="stylesheet" href="film-v52.css\?v=5\.2">/);
assert.match(html,/<script defer src="film-v52.js\?v=5\.2"><\/script>/);
assert.match(js,/background\.pause\(\)/);
assert.match(js,/video\.pause\(\)/);
assert.match(css,/@media\(max-width:750px\)/);
assert.ok(fs.statSync(video).size>1e6&&fs.statSync(video).size<100e6);
assert.ok(fs.statSync(poster).size>1000);
const mp4=fs.openSync(video,'r'),head=Buffer.alloc(12);fs.readSync(mp4,head,0,12,0);fs.closeSync(mp4);
assert.equal(head.toString('ascii',4,8),'ftyp');
const jpg=fs.readFileSync(poster).subarray(0,2);assert.equal(jpg.toString('hex'),'ffd8');
for(const s of ['../assets/videos/phat-ngoc-royal-wedding-v52.mp4','../assets/videos/phat-ngoc-v52-poster.jpg']){
 const abs=path.resolve(root,'demo',s);assert.ok(fs.existsSync(abs),'Broken relative asset '+s);
}
for(const p of ['film-v52.js','wedding.js','enhancements.js']){
 const full=path.join(root,'demo',p);const result=spawnSync(process.execPath,['--check',full],{encoding:'utf8'});assert.equal(result.status,0,p+': '+result.stderr);
}
console.log('PASS: film location, 2 nav links, one accessible native player, no autoplay, poster, assets and audio arbitration');
console.log('PASS: MP4 header, JPEG poster, stylesheet, responsive CSS, 3 JS syntax checks');
