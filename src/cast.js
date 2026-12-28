/* the invented class. Every child has a symbol; names are made up and share one theme so nobody can be mistaken for a real class */
import {COL} from './kit.js';
export const KIDS=[
 {id:'yagmur',ad:'Yağmur',sym:'damla',look:{skin:'#f1c9a4',hair:'#3a241a',style:'bob',top:'#4f8fd6',bands:[[.56,.62,'#eaf3fb'],[.68,.74,'#eaf3fb']],trim:'#2f6cb3',legs:'#33425f',shoe:COL.yellow,scarf:'#f2b91d'}},
 {id:'deniz',ad:'Deniz',sym:'dalga',look:{skin:'#e7b78e',hair:'#4b2c1a',style:'tousled',top:COL.orange,bands:[[.42,.58,'#fbe9d2']],trim:'#c2430f',legs:'#3d5488',shoe:'#2a3558',scarf:'#1f57c3'}},
 {id:'nehir',ad:'Nehir',sym:'balik',look:{skin:'#c98d63',hair:'#1f1512',style:'buns',tie:COL.yellow,top:COL.pink,dots:'#fff3f3',tunic:1,trim:'#d96f8d',legs:'#5b4a8f',shoe:COL.red,scarf:'#7b5ea7'}},
 {id:'gunes',ad:'Güneş',sym:'gunes',look:{skin:'#f3cdaa',hair:'#a4552a',style:'curly',top:COL.yellow,bands:[[.62,.68,'#fff6d8']],trim:'#d99a10',legs:'#7a4c2e',shoe:COL.green,scarf:'#1b7d49'}},
 {id:'toprak',ad:'Toprak',sym:'filiz',look:{skin:'#d8a27a',hair:'#241913',style:'short',top:'#f6ead2',bands:[[.6,.66,'#c9d9b8'],[.74,.8,'#c9d9b8']],bib:COL.green,legs:COL.green,shoe:'#e0a92e',scarf:'#ee5a1c'}},
 {id:'bulut',ad:'Bulut',sym:'bulut',look:{skin:'#f0c39c',hair:'#6a4327',style:'short',top:'#8a93a8',bands:[[.45,.62,'#eef1f7']],trim:'#5d6780',legs:'#2a3558',shoe:COL.red,glasses:1,scarf:'#85c02d'}},
 {id:'defne',ad:'Defne',sym:'yaprak',look:{skin:'#eec19a',hair:'#5a3420',style:'braids',tie:COL.red,top:COL.lime,dots:'#f7fbe9',tunic:1,trim:'#5d9a1f',legs:'#f7efe4',shoe:'#7b5ea7',scarf:'#ee8fa8'}},
 {id:'poyraz',ad:'Poyraz',sym:'pervane',look:{skin:'#b97c55',hair:'#17110f',style:'curly',top:COL.red,bands:[[.5,.58,'#fff1e4']],trim:'#a92f20',legs:'#4b5670',shoe:'#e9e4da',scarf:'#4f8fd6'}}];
export const TEACHER={id:'ogretmen',ad:'Öğretmen',look:{adult:1,s:1.26,muscle:1,skin:'#dfa97f',hair:'#3a2519',style:'bald',top:'#26407f',trim:'#f3ede0',legs:'#5b6072',shoe:'#4a3022',scarf:'#8a93a8'}};
export const kid=id=>KIDS.find(k=>k.id==id)||(id=='ogretmen'?TEACHER:null);
