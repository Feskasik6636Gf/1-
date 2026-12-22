// Places and props this story needs and the kit does not have. Same look: matte paint, soft grain, dark corners, contact shadows.
import * as T from 'three';
import {S,P,box,cyl,ball,plane,mesh,mat,glow,at,grp,blob,tex} from '/studio/sets.js';
import {rng,shade,hash,INK} from '/studio/util.js';
const add={transparent:true,blending:T.AdditiveBlending,depthWrite:false};
const flat=[-Math.PI/2,0,0];
const soft=(c0,c1)=>tex(256,256,g=>{const r=g.createRadialGradient(128,128,4,128,128,126);r.addColorStop(0,c0);r.addColorStop(.35,c1);r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,256,256);});
const fog=(root,col,near,far)=>{root.addEventListener('added',()=>{root.parent.fog=new T.Fog(col,near,far);});return root;};
const rail=(x0,x1,y,z,c)=>box(x1-x0,.07,.07,c,[(x0+x1)/2,y,z],{r:.02});
const grainy=(g,W,H,a,n=6000)=>{const r=rng(3);for(let i=0;i<n;i++){g.fillStyle=r()<.5?`rgba(255,255,255,${a*r()})`:`rgba(40,10,60,${a*r()})`;g.fillRect(r()*W,r()*H,1+r()*3,1+r()*3);}};
const metro=(c,line)=>tex(512,512,(g,W,H)=>{const r=rng(4);g.fillStyle=line;g.fillRect(0,0,W,H);for(let y=0,j=0;y<H;y+=32,j++)for(let x=-(j%2)*32;x<W;x+=64){g.fillStyle=shade(c,(r()-.55)*.14);g.fillRect(x+1.5,y+1.5,61,29);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x+4,y+4,56,4);}});
const water=(c,l,w=1024,h=1024,n=150)=>tex(w,h,(g,W,H)=>{g.fillStyle=c;g.fillRect(0,0,W,H);const r=rng(5);g.lineCap='round';for(let i=0;i<n;i++){const x=r()*W,y=r()*H,q=30+r()*110;g.strokeStyle=r()<.6?l:shade(c,-.18);g.globalAlpha=.25+r()*.4;g.lineWidth=2+r()*4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+q/2,y-7+r()*14,x+q,y);g.stroke();}g.globalAlpha=1;});
const facade=(w,h,c,win,seed=2)=>tex(w*60,h*60,(g,W,H)=>{const r=rng(seed);g.fillStyle=c;g.fillRect(0,0,W,H);for(let y=26;y<H-30;y+=58)for(let x=20;x<W-30;x+=48){g.fillStyle=r()<.3?'#ffd98a':win;g.fillRect(x,y,24,34);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x,y,24,5);}grainy(g,W,H,.06);});

export const props={
  // split-flap departure board; tick(t) counts the days up
  board:(from=1,to=1000,t0=.35,t1=1.5)=>{const c=document.createElement('canvas');c.width=1120;c.height=420;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
    const flap=(x,w,s,col,j=0)=>{g.fillStyle='#34325c';g.beginPath();g.roundRect(x,70,w,280,22);g.fill();g.fillStyle='#403e6e';g.beginPath();g.roundRect(x,70,w,138,[22,22,0,0]);g.fill();g.fillStyle=col;g.font='800 210px Poppins';g.textAlign='center';g.textBaseline='middle';g.save();g.translate(x+w/2,220);g.scale(1,1-j);g.fillText(s,0,4,w-24);g.restore();g.fillStyle='#15132a';g.fillRect(x,205,w,8);};
    const draw=(n,j)=>{g.fillStyle='#1b1930';g.fillRect(0,0,1120,420);flap(28,400,'DAY','#ffc24a');String(n).padStart(4,'0').split('').forEach((s,i)=>flap(452+i*160,148,s,'#fff3d2',i===3?j:i===2?j*.6:0));t.needsUpdate=true;};
    draw(from,0);const o=grp(box(2.36,.96,.16,'#4a3350',[0,0,0],{r:.05}),plane(2.2,.825,glow(t),[0,0,.085],{recv:false}),...[-1,1].map(s=>cyl(.022,.022,2.4,'#4a3350',[s*.9,1.65,0],{cast:false})));
    let last=-1;o.userData.tick=q=>{const u=Math.min(1,Math.max(0,(q-t0)/(t1-t0))),n=Math.round(from+(to-from)*u*u*(3-2*u)),f=Math.floor(q*25);if(f===last)return;last=f;draw(n,u>0&&u<1?.55*(f%2):0);};return o;},
  dummy:(beats=[])=>{const o=grp(box(1.06,.32,.5,mat(tex(512,256,(g,W,H)=>{g.fillStyle='#dcb67c';g.fillRect(0,0,W,H);grainy(g,W,H,.16,9000);g.strokeStyle='#9a6b3e';g.lineWidth=7;g.setLineDash([22,16]);g.beginPath();g.moveTo(0,128);g.lineTo(W,128);g.stroke();g.setLineDash([]);g.fillStyle='#e2574a';g.fillRect(120,40,86,86);g.strokeStyle='#7d2b2b';g.lineWidth=5;g.strokeRect(120,40,86,86);})),[0,.18,0],{r:.15}),...[-1,1].map(s=>mesh(new T.CapsuleGeometry(.075,.34,6,14),'#cfa669',[-.3,.12,s*.36],{rot:[0,0,Math.PI/2-.2*s]})),...[-.16,.16].map(z=>mesh(new T.CapsuleGeometry(.085,.42,6,14),'#cfa669',[.76,.11,z],{rot:[0,0,Math.PI/2]})),blob(2.2,1.1,0,0,.55));
    o.userData.tick=q=>{const k=Math.max(0,...beats.map(b=>q>=b&&q<b+.2?Math.sin((q-b)/.2*Math.PI):0));o.children[0].scale.set(1+k*.05,1-k*.3,1+k*.08);};return o;},
  dummyHead:(tp=1.6)=>{const f=tex(256,256,g=>{g.lineCap='round';g.strokeStyle=INK;g.lineWidth=17;for(const x of[78,178]){g.beginPath();g.moveTo(x-20,88);g.lineTo(x+20,128);g.moveTo(x+20,88);g.lineTo(x-20,128);g.stroke();}g.lineWidth=13;g.beginPath();g.moveTo(92,186);g.quadraticCurveTo(128,164,164,186);g.stroke();});
    const h=grp(ball(.25,'#e6c48e',[0,0,0]),plane(.4,.4,mat(f,{transparent:true,depthWrite:false}),[0,.0,.258])),sh=blob(.62,.42,0,0,.55),o=grp(h,sh);
    o.userData.tick=q=>{const u=Math.max(0,q-tp);let x=-.76,y=.26,r=0;if(u>0){const f=.52,k=Math.min(1,u/f);x-=.72*k+Math.max(0,u-f)*.5;y=.25+4*.82*k*(1-k);if(u>f){const b=(u-f)/.26;if(b<1)y+=4*.13*b*(1-b);}r=u*7.4;}h.position.set(x,y,0);h.rotation.z=r;sh.position.set(x,.012,0);sh.scale.setScalar(1/(1+Math.max(0,y-.25)));};o.userData.tick(0);return o;},
  // pickup, nose to +x, floor at y 0. broken: the far headlight is out
  truck:(wet=0)=>{const Y0='#ffbf1f',Y=wet?mat('#ffb21c',{emissive:'#7a4300'}):Y0,D=shade(Y0,-.16),K='#3b3454',o=grp();
    o.add(box(4.9,.52,1.86,Y,[0,.78,0],{r:.09}),box(1.42,.44,1.78,Y,[1.7,1.2,0],{r:.13}),box(1.3,.03,1.2,D,[1.7,1.43,0],{r:.01}),box(4.94,.09,1.9,'#fff0c8',[0,.72,0],{r:.02}));
    o.add(box(.1,.36,1.22,K,[2.43,1.08,0],{r:.03}),...[-.12,0,.12].map(y=>box(.05,.035,1.14,'#d7dae8',[2.49,1.08+y,0],{r:.01})),box(.17,.2,2,'#d7dae8',[2.5,.6,0],{r:.06}),box(.17,.2,2,'#d7dae8',[-2.5,.6,0],{r:.06}));
    for(const z of[-.76,.76]){o.add(cyl(.2,.2,.08,'#d7dae8',[2.45,1.1,z],{rot:[0,0,Math.PI/2]}));const lit=z>0;o.add(cyl(.155,.155,.1,lit?glow('#fff3b8'):mat('#4c4768'),[2.47,1.1,z],{rot:[0,0,Math.PI/2],cast:false}));}
    for(const x of[-1.5,1.52])for(const z of[-.86,.86])o.add(cyl(.45,.45,.3,'#2d2844',[x,.45,z],{rot:[Math.PI/2,0,0]}),cyl(.23,.23,.32,'#d7dae8',[x,.45,z],{rot:[Math.PI/2,0,0]}),cyl(.08,.08,.34,'#8a87a6',[x,.45,z],{rot:[Math.PI/2,0,0]}));
    for(const s of[-1,1]){o.add(box(1.78,.26,.09,Y,[.16,1.13,s*.87],{r:.03}),box(.1,.92,.1,Y,[-.68,1.62,s*.84],{r:.03}),box(.1,.98,.1,Y,[.98,1.6,s*.82],{r:.03,rot:[0,0,.16]}),box(1.72,.1,.1,Y,[.12,2.04,s*.84],{r:.03}),box(1.76,.4,.09,Y,[-1.58,1.18,s*.88],{r:.03}),box(.26,.05,.05,'#d7dae8',[-.32,1.12,s*.93]),box(.05,.5,.03,D,[-.68,.86,s*.925],{cast:false}));}
    o.add(box(1.86,.13,1.86,Y,[.12,2.1,0],{r:.06}),box(.09,.42,1.7,Y,[-2.43,1.18,0],{r:.03}),box(.08,.42,1.66,Y,[-.68,1.2,0],{r:.02}),box(.12,.66,1.4,'#7b4a3c',[-.55,1.5,0],{r:.05}),box(1.7,.05,1.6,'#4a3a4e',[-1.55,1.05,0]),box(1.6,.32,.06,'#6b4148',[.16,1.2,.79],{r:.02}),box(1.6,.32,.06,'#6b4148',[.16,1.2,-.79],{r:.02}));
    o.add(mesh(new T.TorusGeometry(.2,.028,10,30),'#2d2844',[.78,1.42,.3],{rot:[0,Math.PI/2,0]}),...[-.7,.7].map(z=>box(.05,.16,.2,glow('#ff5a4a'),[-2.5,1.02,z],{r:.02,cast:false})),plane(.62,.18,mat(S.text('812 AB',.62,.18,'#fff8e4',INK,'800 40px Poppins')),[-2.605,.62,0],{rot:[0,-Math.PI/2,0]}));
    const glass=tex(1536,840,(g,W0,H0)=>{g.scale(3,3);const W=W0/3,H=H0/3;g.fillStyle='rgba(190,245,255,.1)';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(60,0);g.lineTo(150,0);g.lineTo(40,H);g.lineTo(-50,H);g.fill();g.beginPath();g.moveTo(180,0);g.lineTo(210,0);g.lineTo(100,H);g.lineTo(70,H);g.fill();
      g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=2.2;g.lineCap=g.lineJoin='round';const r=rng(6),cx=462,cy=62;for(let i=0;i<9;i++){let a=i*.7+r()*.3,x=cx,y=cy;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){a+=(r()-.5)*.8;x+=Math.cos(a)*24;y+=Math.sin(a)*20;g.lineTo(x,y);}g.stroke();}});
    const gl=plane(1.58,.8,glow(glass,{transparent:true,depthWrite:false}),[.14,1.62,.9],{recv:false});gl.renderOrder=30;o.add(gl);return o;},
  beam:()=>{const g=new T.ConeGeometry(1.5,7,36,1,true);g.translate(0,-3.5,0);const t=tex(8,256,(q)=>{const l=q.createLinearGradient(0,0,0,256);l.addColorStop(0,'rgba(255,236,160,.34)');l.addColorStop(.45,'rgba(255,232,150,.1)');l.addColorStop(1,'rgba(255,240,170,0)');q.fillStyle=l;q.fillRect(0,0,8,256);});return grp(mesh(g,glow(t,{...add,side:2,fog:false}),[0,0,0],{rot:[0,0,Math.PI/2],cast:false,recv:false}));},
  bubbles:(n=46,w=5,h=6,seed=3,s=1)=>{const o=grp(),r=rng(seed),m=new T.MeshBasicMaterial({color:'#e6fffb',transparent:true,opacity:.62,depthWrite:false}),hi=glow('#ffffff');const L=[];for(let i=0;i<n;i++){const q=(.018+r()*r()*.085)*s,b=grp(mesh(new T.SphereGeometry(q,14,10),m,[0,0,0],{cast:false,recv:false}),mesh(new T.SphereGeometry(q*.28,8,6),hi,[-q*.35,q*.4,q*.8],{cast:false,recv:false}));L.push([b,(r()-.5)*w,r()*h,(r()-.5)*2.4,.5+r()*.9,r()*6]);o.add(b);}
    o.userData.tick=t=>{for(const[b,x,y,z,v,p]of L)b.position.set(x+Math.sin(t*2.4+p)*.07,(y+t*v)%h,z);};o.userData.tick(0);return o;},
  foam:()=>grp(...[[2.5,.8],[1.7,.95],[1,1]].map(([r,a],i)=>plane(r*2,r*1.7,glow(soft('rgba(255,255,255,.95)','rgba(225,245,255,.55)'),{transparent:true,opacity:a,depthWrite:false}),[0,.02+i*.02,0],{rot:flat,recv:false}))),
  jar:()=>{const o=grp(),r=rng(9);o.add(mesh(new T.CylinderGeometry(.15,.15,.36,30,1,true),glow('#ffeab8',{transparent:true,opacity:.3,side:2,depthWrite:false}),[0,.2,0],{cast:false,recv:false}),cyl(.155,.155,.02,'#aebfe6',[0,.01,0]),mesh(new T.TorusGeometry(.15,.014,8,36),glow('#e9f3ff'),[0,.38,0],{rot:[Math.PI/2,0,0],cast:false}));
    for(let i=0;i<120;i++){const a=r()*6.3,q=Math.sqrt(r())*.112,s=new T.Shape();for(let k=0;k<4;k++){const b=k*1.57+r()*.7,z=.026+r()*.026;s.lineTo(Math.cos(b)*z,Math.sin(b)*z);}o.add(mesh(new T.ShapeGeometry(s),glow(['#fff3b4','#ffd95e','#ffc02e','#fffbe6'][i%4],{side:2}),[Math.cos(a)*q,.035+i*.0024,Math.sin(a)*q],{rot:[r()*3,r()*3,r()*3],cast:false,recv:false}));}
    const h=plane(1.05,1.05,glow(soft('rgba(255,214,110,.75)','rgba(255,180,60,.26)'),{...add}),[0,.2,-.17],{recv:false});const L=new T.PointLight('#ffc860',4.2,3,1.5);L.position.set(-.1,.45,.3);o.add(h,L);
    const lab=plane(.2,.11,mat(S.text('DREAMS',.8,.44,'#fff4dc',INK,'800 46px Poppins')),[0,.16,.158],{recv:false});o.add(lab);return o;},
  headlights:()=>{const m=glow(tex(256,256,g=>{const r=g.createRadialGradient(128,128,4,128,128,126);r.addColorStop(0,'rgba(255,252,226,1)');r.addColorStop(.42,'rgba(255,238,160,1)');r.addColorStop(.52,'rgba(255,206,84,.62)');r.addColorStop(1,'rgba(255,176,40,0)');g.fillStyle=r;g.fillRect(0,0,256,256);}),{transparent:true,depthWrite:false}),L=new T.PointLight('#ffc255',0,7,1.3),a=plane(1,1,m,[0,0,0],{recv:false}),b=plane(1,1,m,[0,0,.004],{recv:false}),o=grp(a,b,L);L.position.set(0,.1,1.1);
    o.userData.tick=t=>{const u=Math.min(1,Math.max(0,t/1.6)),k=.5+u*u*.95,x=.62+u*u*.3;a.scale.setScalar(k);b.scale.setScalar(k);a.position.x=-x;b.position.x=x;L.intensity=1.5+u*u*8;};o.userData.tick(0);return o;},
  splash:(t0=1.55,seed=4)=>{const o=grp(),r=rng(seed),m=glow('#eefcff'),m2=glow('#a9e8fb'),L=[];for(let i=0;i<90;i++){const s=.03+r()*r()*.13,b=mesh(new T.SphereGeometry(s,10,8),i%3?m:m2,[0,-9,0],{cast:false,recv:false}),a=r()*6.283,v=.5+r()*1.7;L.push([b,Math.cos(a)*v+.42,3.2+r()*3.9,Math.sin(a)*v+.75,r()*.09]);o.add(b);}
    for(let i=0;i<34;i++){const s=.1+r()*.17,b=mesh(new T.SphereGeometry(s,16,12),i%4?m:m2,[0,-9,0],{cast:false,recv:false}),a=r()*6.283,k=i/34;L.push([b,Math.cos(a)*(.25+k*.75),1.6+(1-k)*4.4,Math.sin(a)*(.25+k*.75),r()*.06]);o.add(b);} // the thick middle of the splash
    const ring=mesh(new T.RingGeometry(.8,1,44),glow('#ffffff',{transparent:true,opacity:.8}),[0,-9,0],{rot:flat,cast:false,recv:false}),ring2=ring.clone();ring2.material=ring.material.clone();o.add(ring,ring2);
    o.userData.tick=t=>{const q=t-t0;for(const[b,x,y,z,d]of L){const u=q-d;if(u<0){b.position.y=-9;continue;}b.position.set(x*u,y*u-4.9*u*u,z*u);b.scale.set(1,1+Math.min(1.1,Math.abs(y-9.8*u)*.14),1);}
      [[ring,0],[ring2,.22]].forEach(([g,d])=>{const u=q-d;if(u<0)g.position.y=-9;else{g.position.y=.02;g.scale.setScalar(.4+u*2.5);g.material.opacity=Math.max(0,.8-u*.9);}});};o.userData.tick(0);return o;},
  puddle:(w=1,d=.4)=>{const c=mesh(new T.CircleGeometry(.5,40),glow('#bfe0f2',{transparent:true,opacity:.7,depthWrite:false}),[0,.013,0],{rot:flat,cast:false,recv:false});c.scale.set(w,d,1);return grp(c);},
  suitcase:(c='#b8652f',w=.7,h=.46)=>grp(box(w,h,.24,c,[0,h/2,0],{r:.05}),...[-1,1].map(s=>box(.06,h+.012,.252,shade(c,-.3),[s*w*.28,h/2,0],{r:.01})),box(.18,.05,.05,shade(c,-.35),[0,h+.03,0],{r:.02})),
  ring:()=>grp(mesh(new T.TorusGeometry(.26,.085,14,40),'#fff4e2',[0,0,0]),...[0,1,2,3].map(i=>{const m=mesh(new T.TorusGeometry(.26,.09,14,12,.5),'#ef4a35',[0,0,0]);m.rotation.z=i*Math.PI/2+.5;return m;}))
};

export const sets={
  // old railway station under every city: tiled vault, a waiting night train, shafts of light from the street above
  station:()=>{const g=grp(),W=13,R=3.35;const tl=metro('#f0dfb6','#c9a87c');tl.wrapS=tl.wrapT=T.RepeatWrapping;tl.repeat.set(5.5,6.5);
    const v=mesh(new T.CylinderGeometry(R,R,W,56,1,true,0,Math.PI),mat(tl,{side:T.BackSide}),[0,1,-.25],{rot:[0,0,Math.PI/2],cast:false});g.add(v);
    for(let i=-2;i<=2;i++){g.add(mesh(new T.TorusGeometry(R-.03,.1,8,48,Math.PI),'#2f7a68',[i*2.6,1,-.25],{rot:[0,Math.PI/2,0],cast:false}));}
    g.add(plane(W,4.8,mat(S.checker(W,4.8,'#b65f3f','#efdcb6',66)),[0,0,.9],{rot:flat}),box(W,.6,.2,'#d9c7a2',[0,-.302,-1.55],{r:0}),plane(W,.2,mat('#ffc433'),[0,.008,-1.26],{rot:flat}),plane(W,3,mat('#2c2540'),[0,-.62,-3],{rot:flat}));
    const C='#3f86c9';g.add(box(11,2.5,.7,C,[0,1.12,-2.2],{r:.14}),box(11.04,.13,.74,'#fff0cc',[0,.78,-2.2],{r:.02}),box(11.04,.1,.74,'#fff0cc',[0,2.14,-2.2],{r:.02}),box(11,.2,.6,shade(C,-.28),[0,2.42,-2.2],{r:.08}));
    for(let i=0;i<6;i++){const x=-4.9+i*1.95;if(i%3===1){g.add(box(1,2,.06,shade(C,-.14),[x,1.02,-1.84],{r:.03,cast:false}),plane(.34,.62,glow('#ffdf96'),[x-.23,1.5,-1.805],{recv:false}),plane(.34,.62,glow('#ffdf96'),[x+.23,1.5,-1.805],{recv:false}),box(.025,1.9,.02,'#1f3f70',[x,1,-1.8],{cast:false}));}
      else g.add(box(1.36,.92,.05,'#fff0cc',[x,1.5,-1.85],{r:.04,cast:false}),plane(1.24,.8,glow(tex(310,200,(q,w,h)=>{const l=q.createLinearGradient(0,0,0,h);l.addColorStop(0,'#fff0b8');l.addColorStop(1,'#ffc55e');q.fillStyle=l;q.fillRect(0,0,w,h);q.fillStyle='#c2604a';for(let k=0;k<3;k++){q.beginPath();q.roundRect(18+k*98,118,78,100,18);q.fill();}q.fillStyle='rgba(120,60,60,.22)';q.fillRect(0,0,w,26);})),[x,1.5,-1.82],{recv:false}));}
    for(const x of[-3.9,-1.3,1.3,3.9])g.add(cyl(.018,.018,1,'#4a3350',[x,3.85,.1],{cast:false}),ball(.19,glow('#fff2c4'),[x,3.3,.1],{cast:false}),cyl(.2,.1,.08,'#d8a63f',[x,3.48,.1],{cast:false}));
    g.add(at(P.bench('#c07a3c'),-3.1,0,-.75),at(props.suitcase('#b8522f',.8,.5),3,0,-.7,-.2),at(props.suitcase('#3a8f86',.62,.4),3.02,.5,-.72,.15),at(props.suitcase('#e0a531',.5,.6),3.62,0,-.45,-.5),blob(1.7,1,3.2,-.6,.55));
    const rg=props.ring();rg.position.set(-2.35,.36,-.62);rg.rotation.x=-.12;g.add(rg);
    return{root:g,sun:{dir:[.55,.85,.62],holes:[[-1.6,1.4,-1.84,1.2,1.9],[.95,0,.55,1.5,1.5],[2.4,1.5,-1.84,1.1,1.8],[-2.6,0,.6,1.1,1.3]]}};},
  // the spare room in the Lost and Found where you sleep
  bunk:()=>{const g=grp(),w=5.6,d=4.6,h=2.9;const wl=(a)=>mat(S.wall(a,h,{top:'#5a78b8',low:'#2f4c93',ink:'#8fb0ea',pat:'stripe',rail:1.05}));
    g.add(plane(w,d+2,mat(S.planks(w,d+2,'#8a5a44')),[0,0,.8],{rot:flat}),plane(w,h,wl(w),[0,h/2,-2]),plane(d+2,h,wl(d+2),[-w/2,h/2,.8],{rot:[0,Math.PI/2,0]}),plane(d+2,h,wl(d+2),[w/2,h/2,.8],{rot:[0,-Math.PI/2,0]}),plane(w,d+2,mat('#44528c'),[0,h,.8],{rot:[Math.PI/2,0,0]}));
    for(const y of[.06,1.05])g.add(box(w,y<.1?.12:.05,.035,'#d9d3ea',[0,y,-1.985],{cast:false}));
    g.add(box(1.72,1.12,.1,'#a5623a',[-.2,.56,-1.86],{r:.12}),box(1.5,.08,.13,shade('#a5623a',.15),[-.2,1.1,-1.86],{r:.04}),box(1.56,.34,2.5,'#7c4630',[-.2,.2,-.62]),box(1.48,.2,2.4,'#f3ecf7',[-.2,.44,-.62],{r:.08}),box(.98,.42,.2,'#ffffff',[-.2,.74,-1.68],{r:.1,rot:[-.22,0,0]}),box(1.6,.26,1.75,'#2f9a92',[-.2,.57,-.32],{r:.12}),box(1.62,.1,.26,'#fff1d6',[-.2,.68,-1.12],{r:.05}),blob(2.6,3.4,-.2,-.5,.6));
    g.add(at(P.table(.56,.5,.6,'#b9783f'),.96,0,-1.05),at(P.shelf(1.05,2.1,'#8f6a86',6,5),2.05,0,-1.78),at(P.window(1,1.1,'#2c2f80'),-1.95,1.72,-1.97),at(props.suitcase('#b8522f',.8,.5),-1.95,0,-1.5,.1),at(props.suitcase('#3a8f86',.62,.4),-1.95,.5,-1.5,-.12),at(P.vase('#5fae9c'),2.05,2.12,-1.8));
    return{root:g,sun:{dir:[.6,.7,.8],holes:[[.6,1.5,-2,1,1.3],[-1.5,0,.6,1,1.2]]}};},
  // the river, seen from below the surface
  river:()=>{const g=grp();const bg=plane(90,46,new T.MeshBasicMaterial({map:tex(64,512,(q,w,h)=>{const l=q.createLinearGradient(0,0,0,h);l.addColorStop(0,'#c8fff0');l.addColorStop(.3,'#4cc9c6');l.addColorStop(.6,'#1b7f9c');l.addColorStop(1,'#0c3a63');q.fillStyle=l;q.fillRect(0,0,w,h);}),fog:false}),[0,1.5,-24],{recv:false});g.add(bg);
    const r=rng(12);for(let i=0;i<8;i++){const t=tex(32,256,(q)=>{const l=q.createLinearGradient(0,0,0,256);l.addColorStop(0,'rgba(220,255,240,.5)');l.addColorStop(1,'rgba(220,255,240,0)');q.fillStyle=l;q.fillRect(6,0,20,256);});const s=plane(.7+r()*1.7,17,glow(t,{...add,fog:false}),[-9+i*2.6+r(),4.5,-5-r()*7],{rot:[0,0,-.32],recv:false});g.add(s);}
    g.add(plane(70,40,mat(S.rough(20,12,'#4f9a8c')),[0,-1.9,-8],{rot:flat}));for(let i=0;i<20;i++)g.add(ball(.3+r()*.8,shade('#4a7f92',(r()-.5)*.3),[-12+r()*24,-1.85,-3-r()*9],{s:[1.2,.62,1]}));
    for(let i=0;i<30;i++){const x=-11+r()*22,z=-2.4-r()*7,hh=.8+r()*2.1;for(let k=0;k<3;k++)g.add(mesh(new T.ConeGeometry(.1,hh,6),shade('#2f9a62',(r()-.5)*.35),[x+(k-1)*.17,-1.9+hh/2,z],{rot:[0,0,(k-1)*.17+.08]}));}
    fog(g,'#2a93a6',7,34);return{root:g,sky:['#8fe8dd','#1b6d8c'],sun:{dir:[-.35,.9,.55]},out:true};},
  // the bridge by the crossing: broken railing, grey rain
  bridge:()=>{const g=grp(),r=rng(8),I='#2c6a72';
    g.add(plane(26,9,mat(S.rough(26,9,'#68708c')),[0,0,4.1],{rot:flat}),plane(26,1.8,mat(S.paving(26,1.8,'#b9bfcc')),[0,.06,-1.3],{rot:flat}),box(26,.13,.14,'#dfe3ea',[0,.03,-.38],{r:.02}),box(26,.85,.34,mat(S.brick(26,.85,'#8b90a8','#a9afc2')),[0,-.38,-2.32],{r:0}),box(26,.12,.5,'#d3d8e2',[0,.05,-2.28],{r:.02}),plane(26,11,mat('#5a607c'),[0,-.8,3.2],{rot:[Math.PI/2,0,0]}),box(60,3.2,.5,mat(S.brick(34,3.2,'#767c98','#949bb2')),[0,-2.2,-1.95],{r:0}));
    for(let i=-2;i<=2;i++){const c=mesh(new T.CircleGeometry(1.25,36,0,Math.PI),mat('#2c2b4c'),[1+i*4.6,-3.6,-2.22],{rot:[0,Math.PI,0],cast:false}),q=mesh(new T.TorusGeometry(1.3,.12,8,36,Math.PI),'#c3c9d6',[1+i*4.6,-3.6,-2.24],{cast:false});c.scale.y=q.scale.y=1.35;g.add(c,q);}
    for(let i=0;i<4;i++)g.add(plane(.9,.12,mat('#f4f1e2'),[-5+i*3,.008,2.6],{rot:flat}));
    for(let x=-9;x<=10;x+=.42){if(x>.32&&x<2.35)continue;const big=Math.abs((x*100)%126)<42;g.add(box(big?.1:.04,big?1.14:.92,big?.1:.04,I,[x,big?.62:.55,-2.02],{r:.01}));if(big)g.add(ball(.075,'#e0ab3e',[x,1.23,-2.02]));}
    for(const y of[.98,.22])g.add(rail(-9.2,.36,y,-2.02,I),rail(2.32,10.2,y,-2.02,I));
    g.add(box(.62,.07,.07,I,[.6,.8,-2.2],{rot:[0,.7,-.75]}),box(.5,.07,.07,I,[2.1,.84,-2.24],{rot:[0,-.8,.65]}),box(.05,.8,.05,I,[.5,.3,-2.18],{rot:[-.5,0,-.5]}),box(.05,.7,.05,I,[2.2,.3,-2.18],{rot:[-.6,0,.4]}),box(.9,.06,.06,I,[1.0,.1,-1.2],{rot:[0,.5,0]}));
    for(const s of[-1,1])g.add(plane(.16,3.6,glow('#2b2742',{transparent:true,opacity:.55,depthWrite:false}),[1.25+s*.55,.075,-.3],{rot:[-Math.PI/2,0,.1],recv:false}));
    g.add(plane(90,60,mat(water('#4f86a6','#a9cfe0')),[0,-3.6,-32.4],{rot:flat}));
    for(let i=0;i<14;i++){const w=2.6+r()*2.6,h=3+r()*7;g.add(box(w,h,2,mat(facade(w,h,['#8b9cc0','#9aa7c6','#7f90b6','#a7a4c4'][i%4],'#5f739e',i+2)),[-25+i*3.8,h/2-3.4,-33-r()*4],{r:0,cast:false}));}
    for(let i=0;i<9;i++){const w=3.4+r()*1.6,h=5+r()*5;g.add(box(w,h,2,mat(facade(w,h,['#a07f90','#8b8fb4','#b08a7c','#7f8fae'][i%4],'#56648f',i+30)),[-18+i*4.6,h/2,12+r()*2],{r:0,cast:false}));}
    for(const x of[-3.3,4.7]){g.add(cyl(.05,.08,3.1,'#2f3f5e',[x,1.55,-1.75]),cyl(.12,.14,.2,'#2f3f5e',[x,.12,-1.75]),ball(.2,glow('#ffe9ac'),[x,3.2,-1.75],{cast:false}),cyl(.23,.12,.09,'#2f3f5e',[x,3.38,-1.75]),plane(1.7,1.7,glow(soft('rgba(255,226,140,.6)','rgba(255,205,110,.18)'),add),[x,3.2,-1.7],{recv:false}));}
    return{root:g,sky:['#5d749c','#c3cfdf'],sun:{dir:[-.5,.85,.6]},out:true};},
  // the pavement outside the city pool, the last afternoon
  avenue:()=>{const g=grp(),r=rng(5);
    g.add(plane(30,4.6,mat(S.paving(30,4.6,'#f0cf9c')),[0,0,-.9],{rot:flat}),box(30,.16,.16,'#fff0d8',[0,-.04,1.44],{r:.03}),plane(30,7,mat(S.rough(30,7,'#8d7f98')),[0,-.1,4.95],{rot:flat}));for(let i=0;i<8;i++)g.add(plane(1.3,.14,mat('#fff3d8'),[-11+i*3.2,-.092,3.9],{rot:flat}));
    const wave=tex(1600,160,(q,W,H)=>{q.fillStyle='#fff1d6';q.fillRect(0,0,W,H);['#1f8fc4','#35b7cf','#1b6fae'].forEach((c,j)=>{q.strokeStyle=c;q.lineWidth=22;q.beginPath();for(let x=-20;x<=W+20;x+=10)q.lineTo(x,36+j*44+Math.sin(x/38)*13);q.stroke();});grainy(q,W,H,.08);});
    g.add(box(9.6,3.7,.5,'#f7dfae',[-2.8,1.85,-3.5],{r:0}),box(9.7,.18,.7,'#fff4e0',[-2.8,3.74,-3.45]),plane(9.6,.86,mat(wave),[-2.8,.46,-3.24]),box(9.62,.06,.06,'#fff4e0',[-2.8,.92,-3.22],{cast:false}));
    g.add(box(3.8,.86,.12,'#1f7fb8',[-2.6,3.0,-3.2],{r:.05}),plane(3.66,.74,mat(S.text('CITY POOL',3.66,.74,'#1f7fb8','#ffffff','800 134px Poppins')),[-2.6,3.0,-3.13]),box(1.86,2.2,.1,'#fff4e0',[-2.6,1.1,-3.22]),...[-1,1].map(s=>plane(.8,1.98,glow('#9fdcec'),[-2.6+s*.43,1.06,-3.16],{recv:false})),box(.04,.5,.05,'#e0ab3e',[-2.68,1.1,-3.12]),box(.04,.5,.05,'#e0ab3e',[-2.52,1.1,-3.12]),box(2.3,.07,.95,'#ef5f45',[-2.6,2.34,-2.8],{r:.02}));
    for(const x of[-6.4,-5,-.4,1])g.add(mesh(new T.CylinderGeometry(.46,.46,.1,40),'#fff4e0',[x,1.95,-3.24],{rot:[Math.PI/2,0,0],cast:false}),mesh(new T.CircleGeometry(.37,40),glow('#8fd3ea'),[x,1.95,-3.18],{cast:false,recv:false}));
    for(let x=2.2;x<13;x+=.3)g.add(box(.05,1.7,.05,'#2f8f86',[x,.85,-3.1]));g.add(rail(2.1,13,1.62,-3.1,'#2f8f86'),rail(2.1,13,.3,-3.1,'#2f8f86'));
    g.add(at(tower(5.4),5.0,0,-7.2,0,.92));
    g.add(at(P.tree(1.25),8.2,0,-4.6),at(P.tree(1.1,'#5fae3a',6),-8.6,0,-2.4),at(P.bench('#d28a45'),3.6,0,-2.2),at(P.bush('#4aa63c'),1.7,0,-2.5),at(P.bush('#4aa63c'),-7.0,0,-2.5));
    for(const[x,z,w,d]of[[-1.4,.9,1.5,.42],[2.6,.5,1.1,.34],[-4.6,.4,1.2,.34]]){const p=props.puddle(w,d);p.position.set(x,0,z);g.add(p);}
    g.add(cyl(.05,.07,3.2,'#4a3a5e',[5.9,1.6,-.95]),box(.9,.06,.06,'#4a3a5e',[5.5,3.16,-.95]),ball(.15,glow('#fff1c0'),[5.1,3.05,-.95],{cast:false}));
    return{root:g,sky:['#4aa0dc','#ffe3b6'],sun:{dir:[-.62,.68,.62]},out:true};},
  // the pool with the very high board
  pool:()=>{const g=grp(),r=rng(7);const lanes=water('#36b9dd','#c9f5ff',1200,600,120);
    const dk=(w,d,x,z)=>plane(w,d,mat(S.checker(w,d,'#f3d9ad','#fff1d8',46)),[x,0,z],{rot:flat});g.add(dk(9,16,-3.9,-1),dk(12,7,6.6,3.5),dk(12,6,6.6,-8.2));
    g.add(plane(12,5.2,mat(lanes),[6.6,-.16,-2.6],{rot:flat,recv:true}));for(const z of[-1.35,-3.9])for(let i=0;i<26;i++)g.add(ball(.075,i%4<2?'#ff5a4a':'#ffffff',[1.1+i*.44,-.1,z],{cast:false}));
    g.add(box(12,.2,.2,'#2f8fd0',[6.6,-.05,.0],{r:.04}),box(.2,.2,5.4,'#2f8fd0',[.6,-.05,-2.6],{r:.04}),box(12,.2,.2,'#2f8fd0',[6.6,-.05,-5.2],{r:.04}));
    g.add(at(tower(4.2),0,0,-2.6));
    g.add(box(26,3,.4,'#f7c98a',[1,1.5,-9.4],{r:0}),plane(26,.9,mat(tex(1600,60,(q,W,H)=>{for(let i=0;i<40;i++){q.fillStyle=i%2?'#1f8fc4':'#fff1d6';q.fillRect(i*40,0,40,H);}})),[1,.6,-9.18]),box(26.4,.16,.7,'#ef5f45',[1,3.05,-9.3]));
    for(let i=0;i<30;i++){const x=-7+i*.56,s=new T.Shape();s.moveTo(-.17,0);s.lineTo(.17,0);s.lineTo(0,-.36);g.add(mesh(new T.ShapeGeometry(s),mat(['#ef4f7a','#ffc433','#1fb0bd','#ffffff'][i%4],{side:2}),[x,3.3-Math.sin((i%10)/10*Math.PI)*.34,-6.4],{cast:false}));}
    for(const x of[-5,2,9])g.add(at(P.tree(1.7,'#4aa63c',x+9),x,0,-11));
    const lg=(c)=>grp(box(.62,.07,1.5,c,[0,.3,0],{r:.03}),box(.62,.07,.72,c,[0,.52,-.92],{r:.03,rot:[.75,0,0]}),...[-.5,.5].map(z=>box(.56,.28,.05,'#fff4e0',[0,.14,z])),blob(1.1,2.2,0,-.1,.5));g.add(at(lg('#ef5f45'),-2.4,0,-.6,.25),at(lg('#ffc433'),-3.5,0,-.7,.18));
    const um=grp(cyl(.03,.03,2.2,'#fff4e0',[0,1.1,0]),mesh(new T.ConeGeometry(1.15,.5,10),'#1fb0bd',[0,2.3,0]));g.add(at(um,-3,0,-1.3));
    return{root:g,sky:['#2f9be0','#cdeefb'],sun:{dir:[-.45,.8,.7]},out:true};}
};
// diving tower, board at height h, sticking out to +x
function tower(h){const o=grp(),B='#f2f4fa',C='#ef5f45';for(const z of[-.42,.42]){o.add(cyl(.075,.09,h,B,[-.55,h/2,z]),cyl(.075,.09,h,B,[.3,h/2,z]));}
  for(let y=.35;y<h;y+=.36)o.add(cyl(.028,.028,.84,'#8a93ad',[-.55,y,0],{rot:[Math.PI/2,0,0]}));for(let y=.9;y<h;y+=1.2)o.add(box(.86,.05,.05,'#c9cede',[-.12,y,.42],{rot:[0,0,.35]}),box(.86,.05,.05,'#c9cede',[-.12,y,-.42],{rot:[0,0,-.35]}));
  o.add(box(1.25,.1,1.04,C,[-.12,h-.06,0],{r:.02}),box(1.9,.07,.5,'#2f8fd0',[1.0,h-.02,0],{r:.02}),box(1.9,.02,.44,'#fff4e0',[1.0,h+.02,0],{r:.005}));
  for(const z of[-.48,.48])o.add(rail(-.7,.5,h+.62,z,C),cyl(.028,.028,.66,C,[-.68,h+.3,z]),cyl(.028,.028,.66,C,[.48,h+.3,z]));
  o.add(box(1.02,.42,.06,'#1f7fb8',[-.12,h-.5,.5],{r:.03}),plane(.96,.36,mat(S.text('HIGH BOARD',.96*2,.72,'#1f7fb8','#fff','800 70px Poppins')),[-.12,h-.5,.535]),blob(1.9,1.8,-.1,0,.5));return o;}
