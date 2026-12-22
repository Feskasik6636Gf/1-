// What the cast wears and holds on top of the standard puppets: Death's hat and long coat, June's goggles, the scythe.
// Units are the puppet's own: a grown-up is 100 tall, feet at 0, up is negative.
import {INK,shade,clamp} from '/studio/util.js';
import {Studio} from '/studio/studio.js';
const R=21;
const ink=(g,fill,lw=1.56)=>{g.lineJoin='round';g.lineCap='round';g.strokeStyle=INK;g.lineWidth=lw;g.stroke();if(fill){g.fillStyle=fill;g.fill();}};
const cap=(g,x0,y0,x1,y1,w,fill)=>{g.lineCap='round';for(const[c,k]of[[INK,w+1.2],[fill,w]]){g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.strokeStyle=c;g.lineWidth=k;g.stroke();}};
// run fn in the head's own space, moving exactly with the head: x = yaw, fx = middle of the face, cs = how much the face is turned
function head(g,q,p,seed,fn){const yaw=clamp(p.yaw||0,-1,1),br=Math.sin(q.t*2.3+seed)*.5;g.save();g.translate(yaw*2.4+(p.headX||0),q.shY-20.5+(p.headY||0)+br*.5);g.rotate(((p.tilt||0)+Math.sin(q.t*1.3+seed*2)*.9)*Math.PI/180);fn(yaw,yaw*R*.62,1-Math.abs(yaw)*.32);g.restore();}
const unlean=(g,q,p)=>{g.translate(0,q.hipY);g.rotate(-(p.lean||0)*Math.PI/180);g.translate(0,-q.hipY);};

export function scythe(g,x,y,o={}){const{rot=0,up=62,down=44,dir=1,blade=1,skin='#fffaf4',grip=true,glint=0}=o;g.save();g.translate(x,y);g.rotate(rot);
  const shaft=()=>{g.beginPath();g.moveTo(-dir*1.5,down);g.quadraticCurveTo(dir*2.6,(down-up)/2,0,-up);};g.lineCap='round';
  shaft();g.strokeStyle=INK;g.lineWidth=5.2;g.stroke();shaft();g.strokeStyle='#7c4a28';g.lineWidth=3.6;g.stroke();g.save();g.translate(.5,0);shaft();g.strokeStyle='#b97a45';g.lineWidth=1.5;g.stroke();g.restore();
  g.save();g.translate(0,-up+3);g.scale(dir*blade,blade);
  const b=()=>{g.beginPath();g.moveTo(-3,0);g.bezierCurveTo(6,-12,25,-12,34,9);g.bezierCurveTo(24,-1.5,12,-.5,-1,7);g.closePath();};
  b();ink(g,'#c3cde6');g.save();b();g.clip();g.beginPath();g.moveTo(-3,9);g.bezierCurveTo(12,1.5,24,.5,35,11);g.strokeStyle='#ffffff';g.lineWidth=4.4;g.stroke();g.beginPath();g.moveTo(0,-1.5);g.bezierCurveTo(8,-10,22,-10,30,2);g.strokeStyle='rgba(43,9,106,.22)';g.lineWidth=2.2;g.stroke();g.restore();
  g.beginPath();g.roundRect(-3.4,-2.4,6.8,9.6,2);ink(g,'#d8a63f',1.3);
  if(glint>0){g.save();g.translate(24,-3.5);g.rotate(.4);g.scale(glint,glint);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?1.7:11;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();g.restore();}
  g.restore();
  g.beginPath();g.roundRect(-2.6,-.0+15,5.2,3.4,1.4);ink(g,'#5a3420',1);
  if(grip)for(const i of[-3.6,-1.2,1.2,3.6])cap(g,-2.3,i,2.6,i+.2,2.5,skin);
  g.restore();}

export const GEAR={
  death(g,q,p){const c='#2f2b4d',lo=shade(c,-.35),x=(p.yaw||0)*6,h=q.hipY,sw=Math.sin(q.t*1.7)*.8;
    g.save();unlean(g,q,p);
    g.beginPath();g.moveTo(-15.4,h);g.lineTo(15.4,h);g.quadraticCurveTo(17.5,h+12,19+sw,-7);g.quadraticCurveTo(11,-3.6,x*.7+2.2+sw,-5.4);g.lineTo(x*.8,-11);g.lineTo(x*.7-2.2+sw,-5.4);g.quadraticCurveTo(-11,-3.6,-19+sw,-7);g.quadraticCurveTo(-17.5,h+12,-15.4,h);g.closePath();ink(g,c);
    g.save();g.clip();let l=g.createLinearGradient(-19,0,19,0);l.addColorStop(0,'rgba(18,4,52,.55)');l.addColorStop(.45,'rgba(18,4,52,0)');l.addColorStop(1,'rgba(180,190,255,.16)');g.fillStyle=l;g.fillRect(-24,h-2,48,40);
    g.strokeStyle=lo;g.lineWidth=1;for(const s of[-9.5,8.5]){g.beginPath();g.moveTo(x*.5+s*.8,h+4);g.quadraticCurveTo(x*.5+s,h+14,x*.4+s*1.25+sw,0);g.stroke();}
    if(!p.back){g.strokeStyle=INK;g.lineWidth=1.1;g.beginPath();g.moveTo(x,h);g.lineTo(x*.8,-9);g.stroke();}g.restore();
    g.beginPath();g.roundRect(-15.8,h-3.2,31.6,4.8,1.6);ink(g,'#6b4128',1.2);
    if(!p.back){g.beginPath();g.roundRect(x-3.4,h-4,6.8,6.4,1.6);ink(g,'#e0ab3e',1.2);
      g.save();g.translate(x*.6+10.4,h+1.4);g.rotate(Math.sin(q.t*2.1)*.09-.03);g.strokeStyle='#e0ab3e';g.lineWidth=1.1;g.beginPath();g.moveTo(0,-2);g.lineTo(0,3);g.stroke(); // the little brass hourglass
      g.beginPath();g.moveTo(-2.8,4);g.lineTo(2.8,4);g.quadraticCurveTo(2.8,8,.7,9.6);g.quadraticCurveTo(2.8,11.2,2.8,15.2);g.lineTo(-2.8,15.2);g.quadraticCurveTo(-2.8,11.2,-.7,9.6);g.quadraticCurveTo(-2.8,8,-2.8,4);g.closePath();ink(g,'#d9f2ff',1.1);
      g.fillStyle='#3f8dff';g.beginPath();g.arc(0,9.6,1,0,7);g.fill();for(const y of[3,14.8]){g.beginPath();g.roundRect(-4,y,8,2.2,.9);ink(g,'#e0ab3e',1);}g.restore();}
    g.restore();
    head(g,q,p,3,(yaw,fx,cs)=>{const k=yaw*3;
      if(!p.back){const B='#c6cce2',lx=fx-13.5*cs,rx=fx+13.5*cs;g.beginPath();g.moveTo(-R-.4,-2);g.quadraticCurveTo(-R-1.5,9,-17.5,14.5);g.quadraticCurveTo(-15.5,20,-10,20.5);g.quadraticCurveTo(-6.5+k*.3,25.5,k*.6,27.5);g.quadraticCurveTo(6.5+k*.3,25.5,10,20.5);g.quadraticCurveTo(15.5,20,17.5,14.5);g.quadraticCurveTo(R+1.5,9,R+.4,-2);
        g.quadraticCurveTo(Math.min(rx+3,R-1),2,Math.min(rx,R-3),8.5);g.quadraticCurveTo(fx+8.5*cs,18.4,fx,18.2);g.quadraticCurveTo(fx-8.5*cs,18.4,Math.max(lx,-R+3),8.5);g.quadraticCurveTo(Math.max(lx-3,-R+1),2,-R-.4,-2);g.closePath();ink(g,B,1.5);
        g.save();g.clip();const l=g.createLinearGradient(-R,0,R,0);l.addColorStop(0,'rgba(60,20,120,.34)');l.addColorStop(.5,'rgba(60,20,120,0)');g.fillStyle=l;g.fillRect(-30,-6,60,40);g.strokeStyle='rgba(84,80,150,.5)';g.lineWidth=.9;for(const[a,b,c,d]of[[-9,20,-6,24.5],[0,20,k*.6,26],[9,20,6,24.5],[-17,8,-14.5,15],[17,8,14.5,15]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c)/2+1,(b+d)/2,c,d);g.stroke();}g.restore();}
      // wide ferryman's hat
      g.save();g.rotate(-.035);g.beginPath();g.moveTo(-17.5+k,-15);g.bezierCurveTo(-18+k,-26,-15.5+k,-34,-10+k,-35);g.quadraticCurveTo(k,-31.6,10+k,-35);g.bezierCurveTo(15.5+k,-34,18+k,-26,17.5+k,-15);g.closePath();ink(g,c);
      g.save();g.clip();let l=g.createLinearGradient(-18,0,18,0);l.addColorStop(0,'rgba(18,4,52,.5)');l.addColorStop(.5,'rgba(18,4,52,0)');l.addColorStop(1,'rgba(180,190,255,.2)');g.fillStyle=l;g.fillRect(-24,-40,50,30);g.fillStyle='#6f86c9';g.fillRect(-24,-21.4,50,5);g.fillStyle=INK;g.fillRect(-24,-22,50,.9);g.restore();
      g.beginPath();g.ellipse(k*.6,-14.6,33,4.3,0,0,7);ink(g,shade(c,.05));g.beginPath();g.ellipse(k*.6,-15.7,28,2.3,0,3.4,6.0);g.strokeStyle='rgba(190,200,255,.3)';g.lineWidth=1;g.stroke();g.restore();});
    const y=q.shY; // upturned collar
    if(p.back){g.beginPath();g.moveTo(-16,y+7);g.quadraticCurveTo(-19,y-2,-15.5,y-8);g.quadraticCurveTo(0,y-3,15.5,y-8);g.quadraticCurveTo(19,y-2,16,y+7);g.quadraticCurveTo(0,y+11,-16,y+7);g.closePath();ink(g,shade(c,.07));}
    else for(const s of[-1,1]){g.beginPath();g.moveTo(x*.7+s*2.4,y+12);g.quadraticCurveTo(x*.4+s*6,y+3,s*13.6+x*.5,y-7.5);g.quadraticCurveTo(s*18+x*.25,y-4.5,s*17,y+5.5);g.quadraticCurveTo(s*11,y+7.5,x*.7+s*2.4,y+12);g.closePath();ink(g,shade(c,.09));}
  },
  june(g,q,p){const x=(p.yaw||0)*6.4,y=q.shY;
    if(!p.back){const busy=[p.hL,p.hR].some(h=>h&&Math.abs(h[0]-x)<10&&h[1]>-50&&h[1]<-32);
      if(!busy){g.font='800 13px Poppins';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=1.8;g.strokeText('8',x,y+15);g.fillStyle='#fff';g.fillText('8',x,y+15);}
      for(const s of[-1,1]){const w=Math.sin(q.t*2+s)*.5;g.beginPath();g.moveTo(x*.5+s*5,y+1);g.lineTo(x*.5+s*11.6,y);g.lineTo(x*.6+s*12.2+w,y+15);g.lineTo(x*.6+s*6+w,y+15.6);g.closePath();ink(g,'#fff6e2',1.3);g.save();g.clip();g.fillStyle='#ff8a3c';for(const d of[4,10])g.fillRect(-24,y+d,48,2.8);g.restore();}
      if(p.hold$)p.hold$(g,q,p);}
    else{g.beginPath();g.moveTo(-14,y+5);g.quadraticCurveTo(0,y-5,14,y+5);g.lineTo(12,y+15);g.quadraticCurveTo(0,y+18,-12,y+15);g.closePath();ink(g,'#fff6e2',1.3);g.save();g.clip();g.fillStyle='#ff8a3c';g.fillRect(-24,y+5,48,3);g.fillRect(-24,y+11,48,3);g.restore();}
    head(g,q,p,7,(yaw,fx,cs)=>{
      g.save();g.beginPath();g.arc(0,0,R+.2,0,7);g.clip();g.beginPath();g.moveTo(-R-2,-7);g.quadraticCurveTo(fx,-19.5,R+2,-7);g.strokeStyle=INK;g.lineWidth=4.4;g.stroke();g.strokeStyle='#ff4f7d';g.lineWidth=2.9;g.stroke();g.restore();
      if(!p.back){for(const s of[-1,1]){g.beginPath();g.ellipse(fx+s*6.5*cs,-13.4,6.1*cs,4.5,s*.1,0,7);ink(g,'#ff4f7d',1.4);g.beginPath();g.ellipse(fx+s*6.5*cs,-13.4,4.2*cs,2.9,s*.1,0,7);g.fillStyle='#8fe6ff';g.fill();g.beginPath();g.ellipse(fx+s*6.5*cs-1.2,-14.3,1.5*cs,.8,-.4,0,7);g.fillStyle='#fff';g.fill();}
        if(p.grin>.02){const k=p.grin,w=8.4,h=9.6;g.save();g.translate(fx,10.2);g.scale(cs*k,k);const m=()=>{g.beginPath();g.moveTo(-w,-2.4);g.quadraticCurveTo(0,-.6,w,-2.4);g.quadraticCurveTo(w*.9,h,0,h);g.quadraticCurveTo(-w*.9,h,-w,-2.4);g.closePath();};
          m();ink(g,'#4a0d3c',1.7);g.save();m();g.clip();g.fillStyle='#ff7d95';g.beginPath();g.ellipse(0,h+.4,5.6,4.2,0,0,7);g.fill();g.fillRect(-w,-3,w*2,2.6); // gums, then teeth with the two front ones missing
          g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=.55;for(const[a,b]of[[-w-1,-5.7],[-5.7,-3.1],[3.1,5.7],[5.7,w+1]]){g.beginPath();g.roundRect(a,-1.6,b-a,3.9,1);g.fill();g.stroke();}g.restore();g.restore();}}
    });
  },
  you(g,q,p){if(p.alive||p.back||p.feet!=='stand')return;const n=1-Math.abs(p.yaw||0)*.2,fx=6*n,d=p.yaw?Math.sign(p.yaw):1,x=fx+(d>0?-4.5:-7.5); // Death still has the other shoe
    g.save();unlean(g,q,p);g.beginPath();g.roundRect(fx-5.4,-11.5,10.8,8,2.5);ink(g,'#fff4de',1.3);g.beginPath();g.roundRect(x,-6.6,12,6.6,3.3);ink(g,'#fff4de',1.3);g.save();g.clip();g.fillStyle='#38a69b';g.fillRect(d>0?x+8.4:x-1,-8,4.6,10);g.restore();g.fillStyle='#38a69b';g.fillRect(fx-4.7,-10.4,9.4,1.7);g.fillRect(fx-4.7,-7.6,9.4,1.5);g.restore();},
  driver(g,q,p){const x=(p.yaw||0)*4;g.beginPath();g.moveTo(-10+x,q.shY+1);g.lineTo(9+x,q.hipY+2);g.strokeStyle=INK;g.lineWidth=4.8;g.stroke();g.strokeStyle='#5d5a78';g.lineWidth=3.3;g.stroke();}
};
// hang the gear, and anything in `hold`, on every actor of every shot
export function dress(shots,dur){shots.forEach((sh,i)=>{const len=(shots[i+1]?.start??dur)-sh.start;
    if(Array.isArray(sh.cam))for(const[k,c]of sh.cam.entries())if(k&&c.t===undefined)c.t=len; // the kit reads a missing time as 0, so say it
    for(const a of sh.actors||[]){const gear=GEAR[a.id],hold=a.hold;if(!gear&&!hold)continue;
    const alive=['avenue','pool'].includes(sh.set)?1:0,act=(a.act||[{t:0}]).map((k,j)=>j?k:{...k,alive});const start=sh.start;
    a.act=act.map(k=>({...k,prop:(g,q)=>{const p=Studio.prototype.pose.call({s:{}},{act},q.t-start,q.t);g.save();gear&&gear(g,q,p);g.restore();g.save();hold&&hold(g,q,p);g.restore();}}));}
    for(const p of sh.props||[])if(p.tick)p.motion=(o,t)=>o.userData.tick(t-(p.t0||0));});return shots;}
