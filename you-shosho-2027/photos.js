(()=>{const W=360,H=440,R=Math.random,cache={};
const FX=['غبار نجوم','دوامة','مطر','انفجار','موجة','قلوب','حروف','تنقيط ذهبي','ستارة','من قلب'];
let Q=[],img,box,fx=0,t0=0;
function start(i,e){fx=e;const load=cache[i]||(cache[i]=new Promise(r=>{const m=new Image;m.onload=()=>r(m);m.src=PHOTOS[i][1]}));
 load.then(m=>{img=m;const s=Math.min(W/m.width,H/m.height),w=m.width*s|0,h=m.height*s|0;box=[(W-w)/2,(H-h)/2,w,h];
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(m,0,0,w,h);const D=x.getImageData(0,0,w,h).data;Q=[];
 for(let y=0;y<h;y+=3)for(let X=0;X<w;X+=3){const k=(y*w+X)*4,u=X/w,v=y/h,a=R()*6.283;let sx=R()*W,sy=R()*H,d=R()*.8;
  if(e==1){sx=W/2+Math.cos(a)*260;sy=H/2+Math.sin(a)*260;d=Math.hypot(u-.5,v-.5)}if(e==2){sx=box[0]+X;sy=-20;d=R()+(1-v)}if(e==3){sx=W/2;sy=H/2;d=0}
  if(e==4){sx=box[0]+X;sy=box[1]+y+90*Math.sin(u*9);d=u}if(e==8){sx=box[0]+(u<.5?-w:2*w);sy=box[1]+y;d=v*.6}if(e==9){const q=R()*6.283;sx=W/2+Math.sin(q)**3*120;sy=H/2-(13*Math.cos(q)-5*Math.cos(2*q)-2*Math.cos(3*q))*8;d=R()*1.2}
  Q.push({x:box[0]+X,y:box[1]+y,sx,sy,d,c:`rgb(${D[k]},${D[k+1]},${D[k+2]})`,l:(D[k]+D[k+1]+D[k+2])/765,ox:0,oy:0})}
 t0=performance.now()})}
function draw(g,now,touch){const t=(now-t0)/1000;if(!img)return;g.textAlign='left';g.font=fx==5?'8px serif':'7px monospace';
 const reveal=Math.min(1,Math.max(0,(t-4)/2));
 for(const p of Q){let a=Math.min(1,Math.max(0,(t-p.d)/1.6));a=a*a*(3-2*a);let x=p.sx+(p.x-p.sx)*a,y=p.sy+(p.y-p.sy)*a;
  if(fx==1){const r=(1-a)*4,cx=x-W/2,cy=y-H/2;x=W/2+cx*Math.cos(r)-cy*Math.sin(r);y=H/2+cx*Math.sin(r)+cy*Math.cos(r)}
  if(touch){const ex=x-touch[0],ey=y-touch[1],d=Math.hypot(ex,ey)||1;if(d<55){p.ox+=ex/d*(55-d)*.2;p.oy+=ey/d*(55-d)*.2}}p.ox*=.9;p.oy*=.9;x+=p.ox;y+=p.oy;
  g.fillStyle=fx==7?`hsl(42,90%,${15+p.l*75}%)`:p.c;
  if(fx==5)g.fillText('♥',x,y+5);else if(fx==6)g.fillText('شوحم♥'[(p.x+p.y)%5|0],x,y+5);else if(fx==7){g.beginPath();g.arc(x,y,1+p.l*2,0,7);g.fill()}else g.fillRect(x,y,3.15,3.15)}
 if(reveal&&fx<5&&!touch){g.globalAlpha=reveal;g.drawImage(img,...box);g.globalAlpha=1}}
window.PHOTO={FX,start,draw}})();
