(()=>{const d=document,el=(t,p,x)=>{const e=d.createElement(t);if(x)e.textContent=x;p.append(e);return e};
const soft='-webkit-mask-image:radial-gradient(closest-side,#000 62%,transparent);mask-image:radial-gradient(closest-side,#000 62%,transparent);mix-blend-mode:screen';
el('style',d.head,`
body{background:linear-gradient(180deg,#0b0a3a 0%,#1c1668 38%,#2a1d78 55%,#0d0a3c 72%,#08052a 100%)!important}
#bg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}#bg i{position:absolute;width:2px;height:2px;border-radius:50%;background:#dcd6ff;box-shadow:0 0 6px #b9adff;animation:tw 3s infinite alternate}@keyframes tw{to{opacity:.15}}
#bg .lotus{position:absolute;right:-22%;bottom:12%;width:78%;max-width:460px;${soft};opacity:.85}
#bg .koi{position:absolute;left:-60%;top:9%;width:52%;max-width:340px;${soft};animation:swim 26s ease-in-out infinite}
@keyframes swim{0%{transform:translate(0,0) rotate(4deg)}50%{transform:translate(250%,40px) rotate(-6deg)}100%{transform:translate(0,0) rotate(4deg)}}
#bg .water{position:absolute;left:0;bottom:0;width:100%;height:22%;object-fit:cover;opacity:.55;-webkit-mask-image:linear-gradient(transparent,#000 50%);mask-image:linear-gradient(transparent,#000 50%)}
header{margin:8px 10px 0;border:1px solid rgba(196,178,255,.18);border-radius:14px;background:rgba(40,34,120,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
h1{font-family:"Inter Tight",Tajawal;font-size:34px;letter-spacing:-.02em;padding-top:8px}h1 i{font-style:italic}
main{margin:6px 10px;border-radius:18px;border:1px solid rgba(205,190,255,.22);background:linear-gradient(180deg,rgba(80,62,190,.2),rgba(40,26,110,.12));box-shadow:inset 0 1px 0 #ffffff1f,0 24px 60px #08031e66;overflow:hidden}
main::before{content:"";position:absolute;left:15%;right:15%;top:0;height:1px;background:linear-gradient(90deg,transparent,#dcc8ff,transparent)}
button{border-color:rgba(230,226,255,.28);background:rgba(255,255,255,.05)}button.on{background:#6f78ff;box-shadow:0 8px 26px rgba(90,96,255,.45)}
#music{position:fixed;inset:auto 10px 10px;max-height:78dvh;overflow:auto;z-index:9;border-radius:18px;border:1px solid rgba(205,190,255,.3);background:rgba(16,12,58,.97);padding:14px;display:flex;flex-direction:column;gap:8px;box-shadow:0 16px 50px #05021dcc}#music[hidden]{display:none}
#music .music-head{display:flex;align-items:center;justify-content:space-between;gap:8px}#music .music-head strong{font:700 16px Tajawal,sans-serif}#music .music-close{padding:7px 11px}
#music .music-now{font:500 13px Tajawal,sans-serif;color:#d9d4ff;min-height:22px}
#music .music-player{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#08051f;flex:none}
#music .song-list{display:grid;grid-template-columns:1fr 1fr;gap:7px}#music .song-list button{font:500 12px Tajawal,sans-serif;text-align:right;padding:9px 10px;white-space:normal;min-height:42px}#music .song-list button.active{background:#6f78ff;border-color:#a9adff}
@media(max-width:380px){#music .song-list{grid-template-columns:1fr}}
`);
const bg=el('div',d.body);bg.id='bg';for(let i=0;i<50;i++){const s=el('i',bg);s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*60}%;animation-delay:${-Math.random()*3}s`}
for(const n of['water','lotus','koi']){const m=el('img',bg);m.src=ART[n];m.alt='';m.className=n}
const SONGS=[
['عمرو دياب — تملي معاك','EgmXTmj62ic'],['عمرو دياب — وماله','amy2fttDCb8'],['عمرو دياب — نور العين','KLJA-srM_yM'],['عمرو دياب — قصاد عيني','FirJe3W2Lf8'],['عمرو دياب — العالم الله','g9oI38Rq8U0'],['عمرو دياب — معاك قلبي','hy4qC7CTQTg'],['عمرو دياب — يا أنا يا لأ','qDzDFSItK_0'],
['إليسا — أجمل إحساس','OT2K4KZArDM'],['إليسا — بدي دوب','bYtK3AfXBOI'],['إليسا — عبالي حبيبي','KfpxIDjhEFQ'],['إليسا — أسعد وحدة','PIdGPEoaqpo'],['إليسا — عيشالك','2EhC-tMcXUo'],
['وائل كفوري — لو حبنا غلطة','hedls7Tavbg'],['حسين الجسمي — بحبك وحشتيني','dailymotion:x6qr7nu'],['فضل شاكر — يا غايب','qSil6ttEg30'],['ماجد المهندس — تناديك','HMHnPZta3CQ'],['ناصيف زيتون — بربك','EpAUoR3-1Ag'],
['Stephen Sanchez — Until I Found You','GxldQ9eX2wo'],['Ed Sheeran — Perfect','2Vv-BfVoq4g'],['Lady Gaga & Bruno Mars — Die With A Smile','kPa7bsKwL-c'],['John Legend — All of Me','450p7goxZqg'],['Christina Perri — A Thousand Years','rtOvBOTyX00'],['Elvis Presley — Can’t Help Falling in Love','VqLU4wPzDVg'],['Taylor Swift — Lover','-BjZmE2gtdo'],['JVKE — Golden Hour','PEM0Vs8jf1w'],['New West — Those Eyes','B3eAMGXFw1o'],['Adele — Make You Feel My Love','0put0_a--Ng'],['Arctic Monkeys — I Wanna Be Yours','0mm0bpZQ-uE'],['Bruno Mars — Just the Way You Are','LjhCEhWiKXk'],['Daniel Caesar — Best Part','vBy7FaapGRo']
];
const box=el('div',d.body);box.id='music';box.hidden=true;
const head=el('div',box);head.className='music-head';el('strong',head,'أغاني إلنا ❤️');const close=el('button',head,'✕');close.className='music-close';close.onclick=()=>{box.hidden=true;const f=holder.querySelector('iframe');if(f)f.src='about:blank'};
const now=el('div',box,'اختاري أغنية يا شوشتي، وبتشتغل هون بالموقع');now.className='music-now';const holder=el('div',box);const list=el('div',box);list.className='song-list';
SONGS.forEach(([name,id])=>{const b=el('button',list,'♪ '+name);b.type='button';b.onclick=()=>{[...list.children].forEach(x=>x.classList.remove('active'));b.classList.add('active');now.textContent='شغّال الحين: '+name;holder.textContent='';const f=el('iframe',holder);f.className='music-player';f.title=name;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';if(id.startsWith('dailymotion:'))f.src='https://www.dailymotion.com/embed/video/'+id.split(':')[1]+'?autoplay=1';else f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0'} });
d.getElementById('snd').textContent='♫';d.getElementById('snd').setAttribute('aria-label','افتح مشغل الأغاني');d.getElementById('snd').onclick=()=>{box.hidden=!box.hidden};
})();
