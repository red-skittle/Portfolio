const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const cursor=document.getElementById('cursor');window.addEventListener('mousemove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
// Smooth, restrained magnetic response on project cards
if(matchMedia('(hover:hover)').matches){document.querySelectorAll('.project,.coding-card').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)/r.width;const y=(e.clientY-r.top-r.height/2)/r.height;card.style.transform=`translateY(-5px) rotateX(${-y*1.5}deg) rotateY(${x*1.5}deg)`});card.addEventListener('mouseleave',()=>card.style.transform='')})}

// Full-page pointer response: ambient canvas, spotlight, magnetic UI and layered depth.
(()=>{
 const fine=matchMedia('(pointer:fine)').matches;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!fine||reduced)return;
 const root=document.documentElement, cursor=document.getElementById('cursor'), ring=document.getElementById('cursor-ring');
 const canvas=document.getElementById('pointer-field'),ctx=canvas.getContext('2d');
 let w=0,h=0,dpr=1,tx=innerWidth*.5,ty=innerHeight*.4,mx=tx,my=ty,rx=tx,ry=ty,scrollY=window.scrollY;
 const points=[]; const count=Math.min(78,Math.max(34,Math.floor(innerWidth/19)));
 function resize(){dpr=Math.min(devicePixelRatio||1,1.7);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);points.length=0;for(let i=0;i<count;i++)points.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.4+.4})}
 resize();addEventListener('resize',resize,{passive:true});
 addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;root.style.setProperty('--mx',tx+'px');root.style.setProperty('--my',ty+'px');},{passive:true});
 addEventListener('scroll',()=>{scrollY=window.scrollY},{passive:true});
 const hoverables=document.querySelectorAll('a,button,.project,.experiment-row,.skills span,.tag,.contact-panel,.orb,.brand,.profile-avatar');
 hoverables.forEach(el=>{el.addEventListener('mouseenter',()=>document.body.classList.add('is-hovering'));el.addEventListener('mouseleave',()=>document.body.classList.remove('is-hovering'))});
 // Magnetic response on small interface elements; cards get subtle 3D tilt.
 document.querySelectorAll('.navlinks a,.brand,.contact-link,.footer a,.skills span,.tag,.arrow,.coding-card,.profile-location a').forEach(el=>{
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;el.style.transform=`translate(${x*7}px,${y*6}px)`});
  el.addEventListener('mouseleave',()=>el.style.transform='');
 });
 document.querySelectorAll('.project,.coding-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) translateY(-5px) rotateX(${-y*5}deg) rotateY(${x*5}deg)`;const art=card.querySelector('.project-art');if(art)art.style.transform=`translate(${x*-15}px,${y*-13}px) scale(1.035)`});
  card.addEventListener('mouseleave',()=>{card.style.transform='';const art=card.querySelector('.project-art');if(art)art.style.transform=''});
 });
 document.querySelectorAll('.experiment-row').forEach(row=>{row.addEventListener('mousemove',e=>{const r=row.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5;row.style.transform=`translateX(${x*12}px)`});row.addEventListener('mouseleave',()=>row.style.transform='')});
 document.querySelectorAll('.contact-panel').forEach(panel=>{panel.addEventListener('mousemove',e=>{const r=panel.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;panel.style.transform=`perspective(1200px) rotateX(${-y*1.5}deg) rotateY(${x*1.5}deg)`});panel.addEventListener('mouseleave',()=>panel.style.transform='')});
 // Pointer-following ambient orb.
 const orb=document.querySelector('.orb');
 function frame(){mx+=(tx-mx)*.16;my+=(ty-my)*.16;rx+=(tx-rx)*.12;ry+=(ty-ry)*.12;
  cursor.style.left=mx+'px';cursor.style.top=my+'px';ring.style.left=rx+'px';ring.style.top=ry+'px';
  if(orb){const r=orb.parentElement.getBoundingClientRect();orb.style.translate=`${(mx-w*.5)*.025}px ${(my-h*.4)*.025}px`;orb.style.filter=`blur(${1+Math.abs(mx-tx)*.002}px) brightness(${1+Math.min(Math.abs(mx-w*.5)/w,.16)})`}
  ctx.clearRect(0,0,w,h);
  for(const p of points){p.x+=p.vx+(mx-p.x)*.000035;p.y+=p.vy+(my-p.y)*.000035;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy),near=Math.max(0,1-d/210);ctx.beginPath();ctx.arc(p.x,p.y,p.r+near*1.8,0,Math.PI*2);ctx.fillStyle=`rgba(199,255,74,${.16+near*.58})`;ctx.fill();if(d<210){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my);ctx.strokeStyle=`rgba(199,255,74,${near*.16})`;ctx.lineWidth=.7;ctx.stroke()}}
  for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){const a=points[i],b=points[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<105){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(199,255,74,${(1-d/105)*.09})`;ctx.lineWidth=.5;ctx.stroke()}}
  requestAnimationFrame(frame)
 }
 frame();
 // Elements subtly respond to pointer position even when not hovered.
 document.querySelectorAll('.hero-top,.hero-bottom,.section-head,.about-grid').forEach((el,i)=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--px',x);el.style.setProperty('--py',y);el.style.transform=`translate3d(${x*4}px,${y*3}px,0)`});el.addEventListener('mouseleave',()=>el.style.transform='')});
})();

// Live competitive-programming stats (LeetCode & Codeforces) with verified fallbacks.
(async()=>{
 const lcHandle='L2b',cfHandle='lakshyajha210606';
 const setText=(id,val)=>{const el=document.getElementById(id);if(el&&val!==undefined&&val!==null)el.textContent=val};
 try{
  const res=await fetch(`https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(lcHandle)}`);
  if(!res.ok)throw new Error(`HTTP ${res.status}`);
  const d=await res.json();
  if(typeof d.totalSolved==='number'){
   setText('lc-solved',d.totalSolved.toLocaleString());
   setText('lc-rating',typeof d.contestRating==='number'?Math.round(d.contestRating).toLocaleString():'—');
   if(typeof d.ranking==='number'&&d.ranking>0){
    const rankStr=d.ranking>5000000?'~5M':d.ranking>=100000?`#${Math.round(d.ranking/1000)}K`:`#${d.ranking.toLocaleString()}`;
    setText('lc-rank',rankStr);
   }
   const parts=[`EASY ${d.easySolved??0}`,`MED ${d.mediumSolved??0}`,`HARD ${d.hardSolved??0}`];
   const activeDays=d.submissionCalendar?Object.keys(d.submissionCalendar).length:0;
   if(activeDays)parts.push(`${activeDays} ACTIVE DAYS`);
   setText('lc-foot',`LIVE · ${parts.join(' · ')}`);
  }
 }catch{
  setText('lc-foot','VERIFIED SNAPSHOT · EASY 10 · MED 3 · HARD 1');
 }

 try{
  const [infoRes,ratingRes,statusRes]=await Promise.all([
   fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(cfHandle)}`),
   fetch(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(cfHandle)}`),
   fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(cfHandle)}`)
  ]);
  if(!infoRes.ok||!ratingRes.ok||!statusRes.ok)throw new Error('Codeforces API error');
  const [infoData,ratingData,statusData]=await Promise.all([infoRes.json(),ratingRes.json(),statusRes.json()]);
  if(infoData.status==='OK'&&infoData.result?.[0]){
   const u=infoData.result[0];
   setText('cf-rating',typeof u.rating==='number'?u.rating:'—');
   setText('cf-max',typeof u.maxRating==='number'?u.maxRating:'—');
   const contests=ratingData.status==='OK'&&Array.isArray(ratingData.result)?ratingData.result.length:0;
   setText('cf-contests',contests);
   const solved=new Set();
   if(statusData.status==='OK'&&Array.isArray(statusData.result)){
    for(const s of statusData.result){
     if(s.verdict==='OK'&&s.problem)solved.add(`${s.problem.contestId||''}-${s.problem.index||s.problem.name||''}`);
    }
   }
   const rankLabel=u.rank?u.rank.toUpperCase():'UNRATED';
   setText('cf-foot',`LIVE · ${rankLabel} · ${solved.size} PROBLEMS SOLVED`);
  }
 }catch{
  setText('cf-foot','VERIFIED SNAPSHOT · UNRATED · 5 PROBLEMS SOLVED');
 }
})();
