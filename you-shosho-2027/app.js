(()=>{const D=DATA,$=i=>document.getElementById(i),c=$('c'),g=c.getContext('2d'),R=Math.random,T=Math.PI*2;
let S={keys:[],n:0};try{S={...S,...JSON.parse(localStorage.ys||'{}')}}catch(e){}
const save=()=>{try{localStorage.ys=JSON.stringify(S)}catch(e){}$('keys').textContent=S.keys.length+'/8 🗝️'};
const say=t=>$('msg').textContent=t??D.messages[S.n++%D.messages.length];
const W=360,H=440,N=5200,P=Array.from({length:N},()=>({x:W/2,y:H/2,tx:W/2,ty:H/2,vx:0,vy:0,c:'#fff',z:.55+R()*R()*1.1}));
let mode='dots',color='#8d94ff',touch=null,ascii=null,taps=0,world=-1,timer=[];
const off=document.createElement('canvas');off.width=W;off.height=H;const o=off.getContext('2d',{willReadFrequently:true});
function raster(txt){o.clearRect(0,0,W,H);o.textAlign='center';o.textBaseline='middle';o.fillStyle='#fff';
 const em=[...new Intl.Segmenter().segment(txt)].map(s=>s.segment).filter(s=>/\p{Extended_Pictographic}/u.test(s));
 if(em.length){o.font='210px serif';o.fillText(em[0],W/2,H/2);o.font='90px serif';em.slice(1).forEach((e,i)=>o.fillText(e,60+i*240,H-65))}
 else{let z=130;do o.font=`bold ${z--}px Tajawal,sans-serif`;while(o.measureText(txt).width>W-20);o.fillText(txt,W/2,H/2)}
 return o.getImageData(0,0,W,H).data}
function aim(pts){pts.sort(()=>R()-.5);P.forEach((p,i)=>{const q=pts[i%pts.length]||[R()*W,R()*H,color];p.tx=q[0]+(i>=pts.length?R()*3:0);p.ty=q[1];p.c=q[2]})}
function shape(txt,tint){mode='dots';const d=raster(txt),pts=[];for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){const k=(y*W+x)*4;if(d[k+3]>100){const l=(d[k]+d[k+1]+d[k+2])/765;pts.push([x,y,tint&&R()<.55?tint:`rgb(${d[k]|31},${d[k+1]|31},${d[k+2]|31})`])}}aim(pts)}
function math(n){mode='dots';aim(Array.from({length:N},(_,i)=>{const u=i/N*T,f=[
 ()=>{const r=u*24;return[Math.cos(u*9)*r,Math.sin(u*9)*r]},()=>[(100+45*Math.cos(3*u))*Math.cos(2*u),(100+45*Math.cos(3*u))*Math.sin(2*u)],
 ()=>[160*Math.cos(5*u)*Math.cos(u),160*Math.cos(5*u)*Math.sin(u)],()=>{const d=1+Math.sin(u)**2,j=(i%9)*4;return[(160-j)*Math.cos(u)/d,(160-j)*Math.sin(u)*Math.cos(u)/d]},
 ()=>[(i/N-.5)*340,Math.sin(u*4+(i%7)*.5)*70],()=>[150*Math.sin(3*u+(i%5)/9),150*Math.sin(4*u)],
 ()=>[95*(Math.sin(2.2*u*7)-Math.cos(1.7*u*11)),95*(Math.sin(1.3*u*7)-Math.cos(2.1*u*11))],()=>{const r=130+(i%40)-20+18*Math.sin(u*12);return[r*Math.cos(u),r*Math.sin(u)*.6]},
 ()=>{const r=7*Math.exp(u*.5);return[r*Math.cos(u*6),r*Math.sin(u*6)]},()=>[150*Math.sin(5*u)*Math.cos(u/2),150*Math.cos(3*u)]][n-1]();return[W/2+f[0],H/2+f[1],i%6?'#fff':'#8d94ff']}))}
function toAscii(data,w,h,col){mode='ascii';const cols=62,rows=76,L='.:-=+*حمشو#%@';ascii={col,cells:[]};for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=(i+.5)/cols*w|0,y=(j+.5)/rows*h|0,k=(y*w+x)*4;if(data[k+3]<60)continue;const l=(data[k]*.3+data[k+1]*.6+data[k+2]*.1)/255;ascii.cells.push([i*W/cols,j*H/rows,L[Math.min(L.length-1,l*L.length|0)],.35+l*.65])}}
function photo(){$('file').click()}
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image;im.onload=()=>{o.clearRect(0,0,W,H);const s=Math.max(W/im.width,H/im.height);o.drawImage(im,(W-im.width*s)/2,(H-im.height*s)/2,im.width*s,im.height*s);toAscii(o.getImageData(0,0,W,H).data,W,H,color);say('صورتنا، مكتوبة حرف حرف ♡');URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f)};
const btns=(el,list,fn)=>{el.textContent='';list.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x;el.append(b);b.onclick=()=>{[...el.children].forEach(q=>q.className='');b.className='on';fn(i)}})};
const title=(a,b='')=>{$('title').innerHTML=a+(b?` <i>${b}</i>`:'')};
const reset=()=>{timer.forEach(clearTimeout);timer=[];$('more').textContent='';world=-1;taps=0};
function openWorld(i){reset();world=i;const[n,e,k]=D.worlds[i].split('|');title(n);color='#8d94ff';shape(e);say(S.keys.includes(i)?'يا شوشتي هالمفتاح صار من كنوزك 🗝️':'المسي الشكل خمس مرات يا قلبي، يمكن يخبيلك مفتاح '+k)}
const views=[
 ()=>{title('عالمنا','2027');btns($('sub'),D.worlds.map(w=>w.split('|')[0]),openWorld);openWorld(0)},
 ()=>{title('أفكار','الفيديوهات');btns($('sub'),D.videos.map(v=>v[0]),v=>{const[n,col,list]=D.videos[v],items=list.split(',');btns($('more'),[],0);$('more').textContent='';title(n);color=col;
   const show=i=>{const s=items[i],m=s.match(/ (\d+)$/),name=s.replace(/ [^ء-ي A-Za-z]+$/u,'');v==6&&m?math(+m[1]):v==0&&/\p{Extended_Pictographic}/u.test(s)?toAscii(raster(s),W,H,col):shape(s.match(/\p{Extended_Pictographic}.*$/u)?.[0]||name,col);say(name)};
   btns($('sub2'),items.map(s=>s.replace(/ \d+$/,'')),show);if(v==0){const b=document.createElement('button');b.textContent='📷 صورتنا';b.onclick=photo;$('more').append(b)}show(0)});
  $('sub').children[0].click()},
 ()=>{title('خمسين رسمة','ascii');const l=D.ascii.split(',');btns($('sub'),l,i=>{const[...p]=l[i].split(' '),s=p.pop();color=['#8d94ff','#ff8fd8','#7cf0bd','#ffd27a'][i%4];toAscii(raster(s),W,H,color);say()});$('sub').children[0].click()},
 ()=>{title('بوابة','الأشهر');btns($('sub'),D.months,i=>{color=`hsl(${i*30},90%,70%)`;math(i%10+1);P.forEach((p,j)=>j%3&&(p.c=color));say(D.months[i]+': '+D.messages[i%D.messages.length])});$('sub').children[0].click()},
 ()=>{title('رسالة','مخبيها إلك');$('sub').textContent='';const open=new Date>=new Date(2027,11,31);color='#ffd27a';shape(open?'💌':'🔒');say(open?D.finale:'هاي رسالتي إلك مخبيها لآخر يوم بالسنة يا شوشتي، خليها مفاجأة لوقتها ❤️')},
 ()=>{title('كنزنا','2027');$('sub').textContent='';if(S.keys.length<8){shape('🔒');return say('لسه ضايل '+(8-S.keys.length)+' مفاتيح يا شوشتي، كملي اكتشاف عالمنا ❤️')}color='#ffd27a';shape('🎁');say('يااا قلبي، وصلتي للكنز! استني المفاجأة 🥹❤️');['✨','❤️','YOU & SHOSHO','2027'].forEach((s,i)=>timer.push(setTimeout(()=>{shape(s,i%2?'#ff8fd8':'#ffd27a');if(i>1){$('msg').textContent=D.finale}},2000+i*3000)))}];
views[7]=(()=>{title('ألبومنا','الحي');let cur=0,f=0;const show=()=>{mode='photo';PHOTO.start(cur,f);say(PHOTOS[cur][0])};
 btns($('sub'),PHOTOS.map((p,i)=>'📷 '+(i+1)),i=>{cur=i;show()});
 PHOTO.FX.forEach(n=>{const b=document.createElement('button');b.textContent=n;$('more').append(b);b.onclick=()=>{f=PHOTO.FX.indexOf(n);show()}});$('sub').children[0].click()});
const sub2=document.createElement('nav');sub2.id='sub2';$('tabs').before(sub2);
function go(i){reset();sub2.textContent='';sub2.hidden=i!=1;[...$('tabs').children].forEach((b,j)=>b.className=i==j?'on':'');views[i]()}
function intro(){reset();['nav#sub','nav#tabs'].forEach(q=>document.querySelector(q).textContent='');sub2.hidden=true;title('TWO HEARTS','ONE UNIVERSE');say('');aim([[W/2,H/2,'#fff']]);
 const at=(ms,f)=>timer.push(setTimeout(f,ms));
 at(1200,()=>aim(Array.from({length:N},()=>[R()*W,R()*H,'#cdb8ff'])));
 at(3800,()=>{aim(Array.from({length:N},(_,i)=>{const s=i%9;if(!s){const u=R();return[70+u*220,330-u*220-Math.sin(u*3.14)*50,'#ffd27a']}const a=R()*T,r=R()*R()*45;return[(s%2?70:290)+Math.cos(a)*r,(s%2?330:110)+Math.sin(a)*r,s%2?'#8d94ff':'#ff8fd8']}));say('من حمودي لشوشو… مهما بعدتنا المسافات، قلبي معك ❤️')});
 at(7000,()=>{shape('2027','#ffd27a');say('')});
 at(9800,()=>{shape('❤️');say('يا شوشتي، سنة جديدة وانتي لسه أحلى أقداري ❤️')});
 const b=document.createElement('button');b.textContent='يلا نبدأ حكايتنا ❤️';b.className='on';b.onclick=()=>{reset();btns($('tabs'),['العوالم','الفيديوهات','ASCII','الأشهر','الرسالة','الكنز','المقدمة','صورنا'],i=>i==6?intro():go(i));$('tabs').lastChild.style.order=-1;go(7)};$('more').append(b)}
c.onpointerdown=c.onpointermove=e=>{if(e.type=='pointermove'&&!e.buttons)return;const r=c.getBoundingClientRect(),s=Math.min(r.width/W,r.height/H);touch=[(e.clientX-r.left-(r.width-W*s)/2)/s,(e.clientY-r.top-(r.height-H*s)/2)/s];
 if(e.type=='pointerdown'&&world>=0){say();if(++taps==5&&!S.keys.includes(world)){S.keys.push(world);save();say('يا سلام عليكي! لقيتي مفتاح '+D.worlds[world].split('|')[2]+' 🗝️❤️');shape('🗝️','#ffd27a')}}};
c.onpointerup=c.onpointercancel=()=>touch=null;
const SP=new Map,glow=c=>{let s=SP.get(c);if(!s){s=document.createElement('canvas');s.width=s.height=32;const x=s.getContext('2d'),r=x.createRadialGradient(16,16,0,16,16,16);x.fillStyle=c;x.fillRect(0,0,32,32);r.addColorStop(0,'#fff');r.addColorStop(.18,'#fff');r.addColorStop(.45,'rgba(255,255,255,.28)');r.addColorStop(1,'rgba(255,255,255,0)');x.globalCompositeOperation='destination-in';x.fillStyle=r;x.fillRect(0,0,32,32);if(SP.size>900)SP.clear();SP.set(c,s)}return s};
function loop(t){const r=Math.min(devicePixelRatio,2),w=c.clientWidth*r|0,h=c.clientHeight*r|0;if(c.width!=w||c.height!=h){c.width=w;c.height=h}
 g.setTransform(1,0,0,1,0,0);g.textAlign='start';g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle=mode=='dots'?'rgba(0,0,0,.42)':'#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';const s=Math.min(w/W,h/H);g.setTransform(s,0,0,s,(w-W*s)/2,(h-H*s)/2);
 if(mode=='photo')PHOTO.draw(g,t,touch);else if(mode=='ascii'){g.font='bold 7px "Fira Code",monospace';g.shadowColor=ascii.col;g.shadowBlur=7;g.fillStyle=ascii.col;for(const[x,y,ch,a]of ascii.cells){let dx=0,dy=0;if(touch){const ex=x-touch[0],ey=y-touch[1],d=Math.hypot(ex,ey)||1;if(d<50){dx=ex/d*(50-d)*.5;dy=ey/d*(50-d)*.5}}g.globalAlpha=a*(.85+.15*Math.sin(t/400+x+y));g.fillText(ch,x+dx,y+dy+9)}g.globalAlpha=1;g.shadowBlur=0}
 else for(let i=0;i<N;i++){const p=P[i];p.vx+=(p.tx+Math.sin(t/700+i)*1.5-p.x)*.012;p.vy+=(p.ty+Math.cos(t/900+i)*1.5-p.y)*.012;if(touch){const ex=p.x-touch[0],ey=p.y-touch[1],d=ex*ex+ey*ey;if(d<3600&&d){const f=(3600-d)/3600*2.5/Math.sqrt(d);p.vx+=ex*f;p.vy+=ey*f}}p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy;const rr=p.z*(4.6+1.6*Math.sin(t/300+i));g.globalCompositeOperation='lighter';g.globalAlpha=.62;g.drawImage(glow(p.c),p.x-rr/2,p.y-rr/2,rr,rr)}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';requestAnimationFrame(loop)}
save();intro();requestAnimationFrame(loop)})();
