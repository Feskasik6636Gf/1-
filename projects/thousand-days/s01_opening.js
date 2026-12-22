// 0:00 to 0:34, from "Death has spent a thousand days" to "off the high board"
import {scythe} from '/project/gear.js';
const water={sky:'#e4fff6',gnd:'#4f7f96',amb:2.0,sun:'#fff4d4',pow:3.2,tint:'#d6f0f0',wash:'rgba(0,110,140,.07)',vig:.46};
const storm={sky:'#dbe4f6',gnd:'#7d7f9c',amb:2.1,sun:'#fff0da',pow:2.4,tint:'#eef0fa',wash:'rgba(60,80,150,.07)',vig:.36};
const under={sky:'#ffecca',gnd:'#d8ab8c',amb:2.1,sun:'#ffdf9a',pow:4.6,tint:'#fff8ee',wash:'rgba(255,150,60,.03)',vig:.36};
export default function(vo,{L,W}){
  const inR=(o={})=>(g,q,p)=>scythe(g,p.hR[0],p.hR[1]+q.drop,{rot:p.sr||0,glint:p.glint||0,...o});
  const rain={type:'rain',t:0},deep={type:'deep',t:0};
  const S=[];const add=s=>S.push(s);
  // --- the station
  let s=0;add({id:'death',start:0,set:'station',light:under,hand:.3,cam:[{t:0,pos:[.1,.72,2.65],at:[.5,1.42,-.4],fov:44},{pos:[.18,.78,2.3],at:[.52,1.45,-.4],fov:44}],
    props:[{type:'board',id:'b',pos:[1.62,2.2,-.95],rot:[.06,-.16,0],args:[1,1000,.45,1.5],tick:1}],
    actors:[{id:'death',pos:[-.35,-.35],hold:inR({up:70,down:47,blade:.88}),act:[{t:0,pose:'idle',face:'flat',yaw:.05,hR:[25,-44],gR:'fist',hL:[-20,-31]},{t:.55,yaw:.5,look:[1,-.6]},{t:1.35,face:'smile',yaw:.1,look:[0,0]}]}],
    sfx:[{t:.05,n:'whoosh',g:.7},{t:.45,n:'flap'},{t:1.5,n:'ding',g:.7}]});
  s=W(0,'teaching')-.05;const pop=W(0,'life')-s+.02,beats=[.12,.5,.88,1.26];
  add({id:'cpr',start:s,set:'station',light:under,cam:[{t:0,pos:[-.1,1.3,2.95],at:[-.32,.9,-.2],fov:47},{t:pop,pos:[-.12,1.26,2.75],at:[-.35,.9,-.2],fov:47},{t:pop+.3,pos:[-.2,1.3,2.95],at:[-.55,.94,-.2],fov:47,ease:'out'}],
    props:[{type:'dummy',id:'d',pos:[.12,0,.62],args:[beats],tick:1},{type:'dummyHead',id:'dh',pos:[.12,0,.62],args:[pop],tick:1}],
    actors:[{id:'death',pos:[-1.25,-.55],act:[{t:0,pose:'crossed',face:'flat',yaw:.45},{t:pop+.1,face:'worried',yaw:0,look:[0,1]},{t:pop+.45,face:'closed',tilt:-5}]},
      {id:'you',pos:[.16,.12],act:[{t:0,pose:'crouch',face:'angry',hL:[-5,-32],hR:[6,-32],gL:'fist',gR:'fist',yaw:-.1},...beats.flatMap((b,i)=>[{t:b,hL:[-5,-27],hR:[6,-27],drop:16,pop:.1},{t:b+.16,hL:[-5,-33],hR:[6,-33],drop:11,pop:.14,...(i===2?{face:'smug'}:{})}]),{t:pop+.04,face:'scared',hL:[-24,-46],hR:[24,-46],gL:'open',gR:'open',drop:9,yaw:-.5}]}],
    sfx:[...beats.map(t=>({t,n:'step',g:.9})),{t:pop,n:'pop',g:1.2},{t:pop+.52,n:'thud',g:.6}]});
  // --- the scythe
  s=L(1)-.05;const up=W(1,'pick')-.07;
  add({id:'offer',start:s,set:'station',light:under,dof:2.5,cam:[{t:0,pos:[-.05,1.22,2.35],at:[-.05,1.25,-.5],fov:42},{pos:[-.05,1.24,2.1],at:[-.05,1.27,-.5],fov:42}],
    actors:[{id:'death',pos:[.72,-.5],hold:(g,q,p)=>scythe(g,p.hL[0],p.hL[1],{up:62,down:46,blade:.82,dir:1,rot:p.sr||0}),act:[{t:0,pose:'idle',face:'flat',yaw:-.35,hL:[-24,-46],gL:'fist',hR:[21,-31]},{t:.5,hL:[-35,-50],sr:-.1,face:'smile',yaw:-.5,lean:-3}]},
      {id:'you',pos:[-.78,-.3],act:[{t:0,pose:'clasp',face:'sweet',yaw:.5},{t:.62,pose:'idle',hL:[-22,-56],hR:[25,-58],gL:'open',gR:'open',face:'happy',yaw:.55,lift:3}]}],sfx:[{t:.5,n:'whoosh',g:.6},{t:.62,n:'pop',g:.6}]});
  add({id:'lift',start:up,set:'station',light:under,shake:[{t:1.22,a:.02,d:.3}],cam:[{t:0,pos:[.42,.42,2.05],at:[.1,1.02,-.4],fov:46,roll:-2},{t:.45,pos:[.42,.38,1.9],at:[.12,1.12,-.4],fov:46,roll:-2,ease:'out'},{pos:[.44,.38,1.85],at:[.16,1.1,-.4],fov:46,roll:3}],
    actors:[{id:'death',pos:[-1.5,-1.0],act:[{t:0,pose:'behind',face:'smile',yaw:.5},{t:.95,face:'worried',pose:'idle',hR:[30,-48],gR:'open',yaw:.6}]},
      {id:'you',pos:[.02,-.4],hold:inR({up:58,down:47,dir:-1}),act:[{t:0,pose:'idle',face:'angry',hR:[19,-40],hL:[13,-29],gR:'fist',gL:'fist',drop:5,yaw:.2,glint:0},{t:.24,face:'happy',hR:[21,-56],hL:[-25,-80],gL:'fist',drop:0,lift:3,yaw:.05,glint:0,pop:.18},{t:.34,glint:1},{t:.72,glint:0},{t:.86,face:'scared',hR:[18,-54],hL:[8,-44],gL:'fist',lean:7,sr:.13,yaw:.4},{t:1.16,lean:11,sr:.24,yaw:.6,sweat:1}]}],
    sfx:[{t:.2,n:'whoosh'},{t:.34,n:'shing'},{t:.9,n:'whoosh',g:.5},{t:1.22,n:'thud',g:.7}]});
  // --- the bridge and the river
  s=L(2)-.05;const drown=W(2,'drowning')-.06;
  add({id:'points',start:s,set:'bridge',light:storm,dof:0,cam:[{t:0,pos:[-.5,1.78,2.9],at:[.5,.92,-1.7],fov:44},{pos:[-.4,1.76,2.6],at:[.66,.88,-1.9],fov:44}],
    props:[{type:'truck',id:'tail',pos:[5.7,-4.7,-14.5],rot:[.12,-.55,-1.15]},{type:'foam',pos:[5.9,-3.55,-14.2],size:1.3}],
    actors:[{id:'death',pos:[-.3,-1.25],act:[{t:0,pose:'idle',face:'worried',yaw:.3},{t:W(2,'points')-s-.22,pose:'pointR',face:'worried',yaw:.75,hR:[41,-50]}]},{id:'you',pos:[-1.2,.75],dark:.1,hold:(g,q,p)=>scythe(g,-24,-44,{up:62,down:46,dir:-1,blade:.9}),act:[{t:0,pose:'idle',back:true,hL:[-24,-44],gL:'fist',armsOver:true},{t:.55,tilt:6}]}],over:[rain],sfx:[{t:0,n:'rainbed',g:1},{t:.2,n:'whoosh',g:.8}]});
  s=drown;const bang=[.35,.75,1.15,1.6,2.0];const cabin={id:'driver',pos:[.49,0],y:.33,noBlob:true};const truck={type:'truck',id:'t',pos:[0,0,0],rot:[0,0,-.2],args:[1]},beam={type:'beam',pos:[2.62,.62,.78],rot:[0,0,-.2]};
  add({id:'drowning',start:s,set:'river',light:water,hand:.9,cam:[{t:0,pos:[2.3,2.3,6.6],at:[.6,1.05,0],fov:40,roll:2},{t:1.3,pos:[1.7,1.95,4.6],at:[.6,1.3,0],fov:40,roll:0},{pos:[1.25,1.75,3.2],at:[.55,1.48,0],fov:40,roll:-1}],
    props:[truck,beam,{type:'bubbles',id:'b1',pos:[.4,.4,1.1],args:[34,2.4,5,3,.9],tick:1},{type:'bubbles',id:'b2',pos:[-1,-1.8,-1.6],args:[40,9,8,8,1.3],tick:1}],
    actors:[{...cabin,act:[{t:0,pose:'idle',face:'scared',lean:9,hL:[-28,-63],hR:[28,-63],gL:'open',gR:'open',yaw:.15},...bang.flatMap((b,i)=>[{t:b,[i%2?'hR':'hL']:[i%2?30:-30,-72],pop:.08},{t:b+.12,[i%2?'hR':'hL']:[i%2?28:-28,-62],pop:.12}]),{t:1.3,face:'yell'}]}],over:[deep],sfx:[{t:0,n:'plunge'},{t:.1,n:'bubbles',g:1},{t:1.3,n:'bubbles',g:.9},...bang.map(t=>({t,n:'knock',g:.8}))]});
  s=L(3)-.05;
  add({id:'you know',start:s,set:'bridge',light:storm,dof:7,hand:.15,cam:[{t:0,pos:[.05,1.28,1.02],at:[.02,1.21,-.5],fov:34},{pos:[.03,1.27,.74],at:[0,1.22,-.5],fov:34}],
    actors:[{id:'you',pos:[0,-.5],act:[{t:0,pose:'idle',face:'worried',yaw:.35,look:[.8,0]},{t:W(3,'that')-s,face:'scared',yaw:.08,look:[0,0]}]}],over:[rain],sfx:[{t:W(3,'that')-s,n:'heart',g:1.2},{t:0,n:'rainbed',g:.8}]});
  // --- a thousand nights
  s=L(4)-.05;
  add({id:'nightmare',start:s,set:'bunk',mood:'night',light:{amb:1.75,pow:2.1,wash:'rgba(50,30,150,.12)'},cam:[{t:0,pos:[.75,1.42,2.35],at:[-.1,1.12,-1.3],fov:42},{pos:[.6,1.36,1.95],at:[-.12,1.16,-1.3],fov:42}],
    props:[{type:'headlights',id:'h',pos:[-.2,1.9,-1.93],tick:1}],
    actors:[{id:'you',pos:[-.2,-1.12],y:.2,noBlob:true,tint:'#efe0e6',act:[{t:0,pose:'idle',face:'closed',hL:[-14,-36],hR:[14,-36],tilt:9,yaw:.1,drop:3},{t:.52,face:'scared',tilt:0,drop:0,hL:[-23,-64],hR:[23,-64],gL:'open',gR:'open',yaw:0,sweat:1,pop:.16},{t:1.1,yaw:-.35,look:[-1,-.6]}]}],sfx:[{t:0,n:'engine',g:1},{t:.52,n:'pop',g:.6}]});
  s=W(4,'picking')-.05;
  add({id:'shard',start:s,insert:'shard',mood:'night',at:.34,sfx:[{t:.34,n:'shing',g:.7},{t:.36,n:'sparkle',g:.7}]});
  s=W(4,'out')-.05;const jarAt=s;
  add({id:'jar',start:s,set:'bunk',mood:'night',light:{amb:1.75,pow:2.1,wash:'rgba(50,30,150,.1)'},dof:3,cam:[{t:0,pos:[.9,1.3,.86],at:[.45,1.07,-1.05],fov:42},{pos:[.88,1.27,.66],at:[.45,1.06,-1.05],fov:42}],
    props:[{type:'jar',id:'j',pos:[.9,.62,-.92]}],
    actors:[{id:'you',pos:[.1,-1.12],y:.2,noBlob:true,tint:'#e8dcec',hold:(g,q,p)=>{if(q.t-jarAt>.42)return;const[x,y]=p.hR;g.save();g.translate(x+3.5,y+5.5);g.rotate(.4);g.beginPath();g.moveTo(-3,-4);g.lineTo(2.6,-4.4);g.lineTo(4,1);g.lineTo(.6,5);g.lineTo(-3.6,2);g.closePath();g.lineJoin='round';g.strokeStyle='#2b096a';g.lineWidth=1.6;g.stroke();g.fillStyle='#ffe07a';g.fill();g.restore();},
      act:[{t:0,pose:'idle',face:'flat',hR:[36,-50],gR:'fist',hL:[-16,-34],yaw:.5,lean:5,look:[.6,0]},{t:.42,gR:'open'},{t:.8,face:'sad',yaw:0,hR:[20,-36],gR:'relax',lean:0,look:[0,0],pop:.3}]}],sfx:[{t:.52,n:'clink',g:1}]});
  // --- eleven seconds
  s=L(5)-.05;
  add({id:'killer',start:s,set:'river',light:water,hand:.5,cam:[{t:0,pos:[.95,1.62,2.05],at:[.52,1.55,0],fov:34,roll:-4},{pos:[.85,1.6,1.62],at:[.5,1.56,0],fov:34,roll:-4}],
    props:[truck,{type:'bubbles',id:'b3',pos:[.75,1.1,.5],args:[16,1.1,1.6,5,.5],tick:1}],
    actors:[{...cabin,act:[{t:0,pose:'idle',face:'scared',lean:9,hL:[-29,-70],hR:[29,-68],gL:'open',gR:'open',yaw:-.35},{t:W(5,'killed')-s,face:'sad',yaw:.05,hL:[-28,-60],hR:[28,-59],pop:.2}]}],over:[deep],sfx:[{t:0,n:'bubbles',g:.8},{t:W(5,'killed')-s,n:'heart',g:1.1}]});
  s=W(5,'and')-.05;
  add({id:'eleven',start:s,insert:'timer',mood:'day',from:10.78,sfx:[{t:0,n:'ding',g:.5},{t:.02,n:'tick'},{t:.4,n:'tick'},{t:.78,n:'tick',g:1.5}]});
  s=W(5,'to')-.05;
  add({id:'jump',start:s,set:'bridge',light:{...storm,amb:2.5},cam:[{t:0,pos:[1.75,-.75,-7.0],at:[1.4,.72,-2.2],fov:42,roll:-3},{t:.32,pos:[1.75,-.75,-7.0],at:[1.4,1.12,-2.2],fov:42,roll:-2},{t:.85,pos:[1.73,-.88,-7.15],at:[1.42,.92,-2.6],fov:44,roll:1},{pos:[1.7,-1.0,-7.3],at:[1.46,.12,-3.2],fov:46,roll:4}],
    actors:[{id:'death',pos:[2.95,-1.75],act:[{t:0,pose:'idle',face:'worried',yaw:.3},{t:.5,yaw:.45,look:[.6,.8]}]},
      {id:'you',pos:[1.28,-1.95],noBlob:true,hold:inR({up:55,down:46,dir:-1}),move:[{t:.26,pos:[1.5,-5.15],pop:1.13,ease:'lin'}],act:[{t:0,pose:'crouch',face:'angry',hR:[27,-46],hL:[-28,-44],gR:'fist',gL:'fist',sr:.1,yaw:-.1},{t:.24,pose:'cheer',feet:'crouch',face:'yell',hR:[27,-58],hL:[-31,-68],gL:'open',sr:.1,jump:.3,pop:.26,ease:'out'},{t:.5,jump:-.05,tilt:-4,sr:.2,pop:.3,ease:'in'},{t:.8,jump:-1.25,pop:.58,ease:'lin'}]}],
    over:[rain,{type:'lines',t:.56,d:.9}],sfx:[{t:0,n:'rainbed',g:.8},{t:.24,n:'whoosh',g:1.3},{t:1.0,n:'whoosh',g:.7}]});
  // --- the last thing you remember
  s=L(6)-.05;
  add({id:'sinking',start:s,set:'river',light:{...water,wash:'rgba(0,90,140,.2)'},dof:5,hand:.7,cam:[{t:0,pos:[.12,1.42,1.6],at:[0,1.18,-.4],fov:38,roll:-7},{pos:[.05,1.26,1.15],at:[0,1.18,-.4],fov:38,roll:-3}],
    props:[{type:'bubbles',id:'b4',pos:[0,.2,-.2],args:[30,2.2,3,11,.8],tick:1}],
    actors:[{id:'you',pos:[0,-.4],noBlob:true,act:[{t:0,pose:'idle',face:'worried',hL:[-33,-62],hR:[33,-66],gL:'open',gR:'open',tilt:-6,yaw:.1},{t:W(6,'thing')-s,face:'closed',tilt:4,hL:[-31,-54],hR:[34,-58],pop:.5}]}],over:[deep,{type:'fade',t:.95,d:.24,out:true,col:'#fff3d6'}],sfx:[{t:0,n:'plunge'},{t:.25,n:'bubbles',g:.8}]});
  s=W(6,'about')-.05;
  add({id:'alive',start:s,set:'avenue',mood:'golden',cam:[{t:0,pos:[.6,1.5,4.7],at:[-.4,1.22,-.4],fov:42},{pos:[.45,1.42,4.25],at:[-.35,1.12,-.4],fov:42}],
    actors:[{id:'you',pos:[-.95,.1],act:[{t:0,pose:'walk',face:'flat',yaw:.6,pace:11},{t:.55,pose:'shrug',feet:'stand',face:'flat',yaw:.6}],move:[{t:0,pos:[-.62,.1],pop:.6,ease:'lin'}]},{id:'june',pos:[.05,.15],act:[{t:0,pose:'walk',face:'angry',yaw:.55,pace:14},{t:.42,pose:'hips',feet:'stand',yaw:-.6,face:'angry'}],move:[{t:0,pos:[.32,.15],pop:.42,ease:'lin'}]}],over:[{type:'flash',t:0,d:.3,col:'#fff3d6',a:1}],sfx:[{t:0,n:'rewind',g:.55}]});
  s=W(6,'is')-.05;
  add({id:'arguing',start:s,set:'avenue',mood:'golden',dof:2.5,shake:[{t:W(6,'little')-s,a:.02,d:.35}],cam:[{t:0,pos:[-.05,.98,2.75],at:[-.02,.98,-.1],fov:38},{t:W(6,'little')-s,pos:[-.04,.96,2.55],at:[-.02,.98,-.1],fov:38},{t:W(6,'little')-s+.16,pos:[.12,.9,2.1],at:[.1,.92,-.1],fov:38,ease:'out'}],
    actors:[{id:'you',pos:[-.55,-.1],act:[{t:0,pose:'idle',face:'yell',yaw:.6,lean:6,hR:[29,-60],gR:'open',hL:[-13,-34],gL:'fist'},{t:.62,face:'angry',hL:[7,-43],hR:[-7,-40],gR:'fist',gL:'fist',yaw:.65,lean:3}]},{id:'june',pos:[.5,.12],act:[{t:0,pose:'hips',face:'angry',yaw:-.6},{t:.55,pose:'idle',face:'yell',yaw:-.6,lift:4,hL:[-33,-62],gL:'point',hR:[15,-34],gR:'fist',lean:-6},{t:.98,hL:[-37,-70]},{t:1.2,hL:[-32,-60]}]}],
    over:[{type:'lines',t:W(6,'little')-s,d:.5}],sfx:[{t:.05,n:'pop',g:.7},{t:.58,n:'pop',g:.9}]});
  s=W(6,'over')-.05;
  add({id:'one dollar',start:s,insert:'palm',mood:'golden',beats:[.12,.5,.88],sfx:[{t:.12,n:'pop'},{t:.5,n:'pop'},{t:.88,n:'pop'}]});
  // --- walking home
  s=L(7)-.05;const D=L(8)-.05-s;
  add({id:'walk home',start:s,set:'avenue',mood:'golden',cam:[{t:0,pos:[-1.9,1.35,4.7],at:[-1.75,1.12,-.6],fov:42},{pos:[.1,1.35,4.7],at:[.25,1.12,-.6],fov:42,ease:'lin'}],
    actors:[{id:'you',pos:[-2.35,-.1],act:[{t:0,pose:'walk',face:'flat',yaw:.55,pace:10},{t:.9,face:'smile',yaw:.65}],move:[{t:0,pos:[-.35,-.1],pop:D,ease:'lin'}]},{id:'june',pos:[-1.3,.35],act:[{t:0,pose:'walk',face:'happy',yaw:.6,pace:15,holdArms:1,hL:[-33,-58],hR:[33,-58],gL:'open',gR:'open'},{t:.95,yaw:-.45,face:'happy'}],move:[{t:0,pos:[.95,.35],pop:D,ease:'lin'}]}],
    sfx:[.1,.42,.74,1.06,1.38,1.7].map((t,i)=>({t,n:'step',g:i%2?.6:.8}))});
  // --- June
  s=L(8)-.05;const teeth=W(8,"she's")-.05,ins=W(8,'and')-.05,prom=W(8,'you')-.06,jump=W(8,'if')-.05;
  add({id:'june is eight',start:s,set:'avenue',mood:'golden',dof:3,cam:[{t:0,pos:[.25,.86,1.55],at:[.2,.66,-.3],fov:40},{pos:[.23,.86,1.4],at:[.2,.68,-.3],fov:40}],
    actors:[{id:'june',pos:[.2,-.3],act:[{t:0,pose:'hips',face:'smug',yaw:-.3},{t:.34,pose:'cheer',hL:[-30,-72],hR:[30,-72],gL:'open',gR:'open',face:'happy',yaw:0,lift:3}]}],sfx:[{t:.36,n:'pop'}]});
  s=teeth;
  add({id:'front teeth',start:s,set:'avenue',mood:'golden',dof:7,cam:[{t:0,pos:[.2,.86,.92],at:[.2,.79,-.3],fov:34},{t:.3,pos:[.2,.82,.52],at:[.2,.775,-.3],fov:34,ease:'out'},{pos:[.2,.815,.44],at:[.2,.77,-.3],fov:34}],
    actors:[{id:'june',pos:[.2,-.3],act:[{t:0,pose:'idle',face:'happy',grin:0,yaw:.25},{t:.14,grin:1,yaw:0,pop:.18},{t:W(8,'both')-s,grin:1.22,face:'happy',tilt:7,pop:.16},{t:1.15,grin:1.1,tilt:-4,pop:.3}]}],sfx:[{t:.16,n:'pop'},{t:W(8,'both')-s,n:'sparkle',g:.9}]});
  s=ins;
  add({id:'insists',start:s,set:'avenue',mood:'golden',dof:1.5,cam:[{t:0,pos:[-.5,1.5,2.15],at:[.22,.7,-.5],fov:38},{pos:[-.42,1.46,1.95],at:[.26,.7,-.5],fov:38}],
    actors:[{id:'june',pos:[.5,-.55],act:[{t:0,pose:'hips',face:'angry',yaw:-.35},{t:.18,pose:'idle',face:'yell',hL:[-31,-66],gL:'point',hR:[14,-34],gR:'fist',yaw:-.4,lift:3},{t:.5,hL:[-35,-74]}]},{id:'you',pos:[-.72,.3],dark:.1,act:[{t:0,pose:'idle',back:true},{t:.45,tilt:-7}]}],sfx:[{t:.18,n:'pop'}]});
  s=prom;
  add({id:'promised',start:s,set:'pool',cam:[{t:0,pos:[-1.55,1.2,3.5],at:[-1.35,.98,.4],fov:40},{pos:[-1.5,1.2,3.25],at:[-1.32,1.0,.4],fov:40}],dof:2,
    actors:[{id:'you',pos:[-1.85,.45],act:[{t:0,pose:'idle',face:'smug',yaw:.4,hR:[13,-34],gR:'fist'},{t:.22,pose:'pointUp',face:'smug',yaw:.45,hR:[34,-64]}]},{id:'june',pos:[-.8,.5],act:[{t:0,pose:'clasp',face:'sweet',yaw:-.5},{t:.5,pose:'cheer',face:'happy',grin:.8,lift:4,yaw:-.3}]}],over:[{type:'flash',t:0,d:.2,a:.6}],sfx:[{t:0,n:'whoosh',g:.7},{t:.24,n:'ding',g:.8}]});
  s=jump;const j=W(8,'jumped')-s-.04,hit=1.46;
  add({id:'high board',start:s,set:'pool',shake:[{t:hit,a:.05,d:.45}],cam:[{t:0,pos:[3.0,1.0,2.3],at:[1.0,4.72,-2.6],fov:36},{t:j+.32,pos:[3.0,1.02,2.3],at:[1.75,4.95,-2.6],fov:38},{t:hit,pos:[2.95,1.14,2.4],at:[2.42,.9,-2.4],fov:46,ease:'in'},{pos:[2.92,1.14,2.35],at:[2.46,1.0,-2.4],fov:46}],
    props:[{type:'splash',pos:[2.55,-.1,-2.6],args:[hit],tick:1}],
    actors:[{id:'june',pos:[.55,-2.6],y:4.22,noBlob:true,move:[{t:0,pos:[1.7,-2.6],pop:j,ease:'lin'},{t:j,pos:[2.55,-2.6],pop:.5,ease:'lin'}],act:[{t:0,pose:'walk',face:'happy',grin:1,yaw:.4,pace:22,holdArms:1,hL:[-30,-62],hR:[30,-62],gL:'open',gR:'open'},{t:j-.02,pose:'cheer',face:'happy',grin:1.1,gL:'open',gR:'open',feet:'crouch',drop:0,jump:.62,yaw:.1,pop:.3,ease:'out'},{t:j+.31,jump:-6,pop:hit-j-.2,ease:'in',hL:[-9,-30],hR:[9,-30],gL:'fist',gR:'fist',drop:8},{t:hit+.46,pose:'cheer',face:'happy',grin:1.1,jump:-4.86,yaw:.25,gL:'open',gR:'open',drop:0,pop:.24}]},
      {id:'you',pos:[3.62,.34],act:[{t:0,pose:'idle',face:'smug',yaw:-.5,look:[-.6,-1.4]},{t:j+.35,face:'scared',look:[0,-1]},{t:hit+.24,face:'closed',yaw:-.1,hL:[-24,-44],hR:[24,-44],gL:'open',gR:'open',sweat:1,pop:.12},{t:hit+.7,face:'flat',yaw:0,look:[0,0]}]}],
    over:[{type:'drops',t:hit+.2}],sfx:[{t:0,n:'step'},{t:.14,n:'step'},{t:j,n:'boing',g:1},{t:j+.42,n:'whoosh',g:1.1},{t:hit,n:'splash',g:1.3},{t:hit+.24,n:'splash',g:.5}]});
  return S;
}
