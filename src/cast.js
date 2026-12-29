/* the invented class. Every child has a symbol; names are made up and share one theme so nobody can be mistaken for a real class */
import {COL} from './kit.js';
/* what a figure can look like. In a teacher's own class these are dealt out at random and cannot be matched to a child: a figure that looks like the child would undo the nickname. Glasses and aids are left out for the same reason */
const F=(style,hair,skin,x={})=>({style,hair,skin,...x});
export const FIGUR=[F('bob','#3a241a','#f1c9a4'),F('tousled','#4b2c1a','#e7b78e'),F('buns','#1f1512','#c98d63',{tie:COL.yellow}),F('curly','#a4552a','#f3cdaa'),F('short','#241913','#d8a27a'),F('short','#6a4327','#f0c39c'),F('braids','#5a3420','#eec19a',{tie:COL.red}),F('curly','#17110f','#b97c55'),
 F('long','#2b1a12','#eec19a',{tie:COL.pink}),F('pony','#7a4a25','#f3cdaa',{tie:COL.blue}),F('short','#c99550','#f6d5b5'),F('bun','#17110f','#a96f4b',{tie:COL.lime}),F('tousled','#c78a45','#f6d5b5'),F('long','#8a5a30','#f1c9a4',{tie:COL.purple}),F('bob','#17110f','#d8a27a'),F('short','#17110f','#8f5d40'),
 F('pony','#1f1512','#d8a27a',{tie:COL.red}),F('tousled','#17110f','#a96f4b'),F('braids','#c99550','#f6d5b5',{tie:COL.green}),F('curly','#3a241a','#d8a27a')];
export const GIYSI=[{top:'#4f8fd6',bands:[[.56,.62,'#eaf3fb'],[.68,.74,'#eaf3fb']],trim:'#2f6cb3',legs:'#33425f',shoe:COL.yellow,scarf:'#f2b91d'},{top:COL.orange,bands:[[.42,.58,'#fbe9d2']],trim:'#c2430f',legs:'#3d5488',shoe:'#2a3558',scarf:'#1f57c3'},{top:COL.pink,dots:'#fff3f3',tunic:1,trim:'#d96f8d',legs:'#5b4a8f',shoe:COL.red,scarf:'#7b5ea7'},{top:COL.yellow,bands:[[.62,.68,'#fff6d8']],trim:'#d99a10',legs:'#7a4c2e',shoe:COL.green,scarf:'#1b7d49'},{top:'#f6ead2',bands:[[.6,.66,'#c9d9b8'],[.74,.8,'#c9d9b8']],bib:COL.green,legs:COL.green,shoe:'#e0a92e',scarf:'#ee5a1c'},{top:'#8a93a8',bands:[[.45,.62,'#eef1f7']],trim:'#5d6780',legs:'#2a3558',shoe:COL.red,scarf:'#85c02d'},{top:COL.lime,dots:'#f7fbe9',tunic:1,trim:'#5d9a1f',legs:'#f7efe4',shoe:'#7b5ea7',scarf:'#ee8fa8'},{top:COL.red,bands:[[.5,.58,'#fff1e4']],trim:'#a92f20',legs:'#4b5670',shoe:'#e9e4da',scarf:'#4f8fd6'},
 {top:'#7b5ea7',bands:[[.5,.56,'#e9dff7'],[.64,.7,'#e9dff7']],trim:'#5d4488',legs:'#3a3f55',shoe:COL.yellow,scarf:'#f2b91d'},{top:'#2f9c95',trim:'#1f716c',legs:'#7a4c2e',shoe:'#f4f1ea',scarf:'#ee5a1c'},{top:'#fbe9d2',bands:[[.44,.5,COL.red],[.58,.64,COL.red]],trim:COL.red,legs:'#3d5488',shoe:COL.red,scarf:'#1b7d49'},{top:'#f3c9d6',tunic:1,trim:'#c9849b',legs:'#8a93a8',shoe:'#5b4a8f',scarf:'#4f8fd6'}];
const cocuk=(id,ad,sym,f,g,x={})=>({id,ad,sym,look:{...FIGUR[f],...GIYSI[g],...x}});
/* the invented class shown to visitors */
export const ORNEKSINIF=[cocuk('yagmur','Yağmur','damla',0,0),cocuk('deniz','Deniz','dalga',1,1),cocuk('gunes','Güneş','gunes',3,3),cocuk('nehir','Nehir','balik',2,2),cocuk('toprak','Toprak','filiz',4,4),cocuk('bulut','Bulut','bulut',5,5,{glasses:1}),cocuk('defne','Defne','yaprak',6,6),cocuk('poyraz','Poyraz','pervane',7,7)];
export const KIDS=[...ORNEKSINIF];
const O=(ad,style,hair,skin,x)=>({ad,look:{adult:1,s:1.26,style,hair,skin,shoe:'#4a3022',scarf:'#8a93a8',...x}});
export const OGR=[O('Erkek öğretmen','bald','#3a2519','#dfa97f',{muscle:1,top:'#26407f',trim:'#f3ede0',legs:'#5b6072'}),O('Kadın öğretmen','bob','#4b2c1a','#eec19a',{tunic:1,top:'#2f8f88',trim:'#216b66',legs:'#3a3f55'})];
export const TEACHER={id:'ogretmen',ad:'Öğretmen',look:OGR[0].look};
export const SIMGE=['damla','dalga','gunes','balik','filiz','bulut','yaprak','pervane','yildiz','ay','elma','kelebek','mantar','cicek','semsiye','top','kayik','ucurtma','kiraz','ugur','kalem','anahtar','kedi','kus','armut','ev','balon','tren','havuc','kar'];
/* a child the note mentions without a name ("arkadaşı", "başka bir çocuk"): stands in the scene unpainted and without a symbol, so it cannot be taken for anybody in the class */
export const ARKADAS={id:'arkadas',ad:'Arkadaşı',look:{...FIGUR[4],...GIYSI[0]}};
/* the class of whoever uses the page. The list itself never changes place, so everyone who holds it sees the new class */
export const kurSinif=(L,ogr=0)=>{KIDS.splice(0,KIDS.length,...L.map(c=>c.look?c:{...cocuk(c.id,c.ad,c.sym,c.fig%FIGUR.length,c.giy%GIYSI.length)}));TEACHER.look=(OGR[ogr]||OGR[0]).look};
export const kid=id=>KIDS.find(k=>k.id==id)||(id=='ogretmen'?TEACHER:id=='arkadas'?ARKADAS:null);
