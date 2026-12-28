/* One self-contained page: code, fonts, paper textures and pictures all inside dist/index.html */
import {build} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const kok=path.dirname(fileURLToPath(import.meta.url)),y=p=>path.join(kok,p),b64=p=>fs.readFileSync(y(p)).toString('base64');
const ARALIK={latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212','latin-ext':'U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1EFF'};
const yazi=(ad,kalin,dosya,aralik)=>`@font-face{font-family:${ad};font-weight:${kalin};font-display:block;src:url(data:font/woff2;base64,${b64(dosya)});unicode-range:${aralik}}`;
const js=(await build({entryPoints:[y('src/app.js')],bundle:true,minify:true,format:'iife',target:'es2022',legalComments:'none',write:false})).outputFiles[0].text.replaceAll('</script','<\\/script');
let fonts='',pano='';
for(const [s,r] of Object.entries(ARALIK)){
 fonts+=yazi("'Onest Variable'",'100 900',`node_modules/@fontsource-variable/onest/files/onest-${s}-wght-normal.woff2`,r);
 for(const w of [400,700])fonts+=yazi('Kalam',w,`node_modules/@fontsource/kalam/files/kalam-${s}-${w}-normal.woff2`,r);
 for(const [ad,d] of [['Playpen','playpen'],['Marker','marker'],['Cut','cut']])pano+=yazi(ad,ad=='Playpen'?'500 700':400,`varliklar/${d}-${s}.woff2`,r)}
pano+=`#pn{--pt:url(data:image/jpeg;base64,${b64('varliklar/paper.jpg')});--ct:url(data:image/jpeg;base64,${b64('varliklar/card.jpg')})}`+(await build({entryPoints:[y('src/pano.css')],minify:true,write:false})).outputFiles[0].text;
/* functions as replacements, so that $ signs in the code stay as they are */
const html=fs.readFileSync(y('src/shell.html'),'utf8').replace('@PANOCSS@',()=>pano).replace('@VERI@','').replace('@FONTS@',()=>fonts).replace('@JS@',()=>js);
fs.mkdirSync(y('dist'),{recursive:true});fs.writeFileSync(y('dist/index.html'),html);
console.log(`dist/index.html ${Math.round(Buffer.byteLength(html)/1024)} KB`);
