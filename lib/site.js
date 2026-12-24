// Page behaviour: scroll scenes, creator wall, calculators, creator search and brief form.
// Runs once in the browser after the markup has mounted (see components/SiteScript.jsx).
export function initSite() {
  if (document.getElementById('ring').childElementCount) return; // already running on this markup

const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t);
const L=['navi','envy','supermoney','denver','indusind','jeevansathi','noise','philips','acko'],LN=['Navi','Envy French','super.money','Denver','IndusInd General Insurance','Jeevansathi','Noise','Philips','ACKO'];
const R=['walk','baddie','layer','court','paper','party','store','smell','denver2'],C=['#DCE8FF','#FFC9A8','#E3DAFF','#FFF3C4','#D6F2C2','#FFD6E4','#fff','#C9E9FF','#EDE6FF'];
/* curved wall */
const ring=$('ring'),wall=$('wall');
ring.innerHTML=R.map((r,i)=>`<div class="t r"><img src="/img/${r}.jpg" alt="Creator reel" draggable="false"></div><div class="t l" style="background:${C[i]}"><img src="/img/b-${L[i]}.png" alt="${LN[i]}" draggable="false"></div>`).join('');
const T=[...ring.children],ST=13,ALL=T.length*ST;let rad,off=4,vel=0,drag=null,open=calm?1:0,t0=0,wallOn=true;
const size=()=>{const w=innerWidth<760?150:Math.min(230,innerWidth*.155);wall.style.setProperty('--cw',w+'px');wall.style.setProperty('--ch',w*1.5+'px');rad=(w+12)/(ST*Math.PI/180)};size();
const place=()=>T.forEach((e,i)=>{let a=((i*ST+off)%ALL+ALL)%ALL;if(a>ALL/2)a-=ALL;const o=ez(cl(open*1.7-Math.abs(a)/90));e.style.visibility=Math.abs(a)>58||o<=0?'hidden':'';e.style.transform=`translateZ(${rad}px) rotateY(${-a*o}deg) translateZ(${-rad}px) scale(${.15+.85*o})`});
wall.onpointerdown=e=>{drag=e.clientX;vel=0};addEventListener('pointermove',e=>{if(drag===null)return;const d=(e.clientX-drag)*.07;off+=d;vel=d;drag=e.clientX});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>drag=null);
place();if(!calm)$('top').classList.add('go');
/* each number acts out its meaning: draw(scene, progress 0 to 1) */
const sc=[...document.querySelectorAll('.sc')],big=sc.map(e=>e.querySelector('.big')),vz=sc.map(e=>e.querySelector('.vz')),pip=[...$('sp5').children],lerp=(a,b,t)=>a+(b-a)*t,set=(e,v)=>{if(e.textContent!==v)e.textContent=v};
vz[0].innerHTML=['store','smell','court','paper','sm1','baddie','navi1','layer','denver2'].map(r=>`<img src="/img/${r}.jpg" alt="">`).join('');
vz[1].innerHTML=[...Array(11)].map((_,i)=>`<div class="pg"><i>${i+1}</i></div>`).join('');
vz[4].insertAdjacentHTML('beforeend','<div class="pl"></div>'.repeat(20));
const im=[...vz[0].children],pg=[...vz[1].children],pl=[...vz[4].querySelectorAll('.pl')],PX=[-30,30,-12,24,-28,8,-20,26,0],PY=[-14,-16,-18,10,14,-8,16,14,0],PR=[-14,12,-5,9,-10,4,-7,13,-2];
const draw=[
 q=>{const n=Math.round(1700*(1-(1-q)**3)/10)*10;set(big[0],n.toLocaleString('en-IN')+(q>=1?'+':''));im.forEach((e,i)=>{const t=1-(1-cl((q-i*.085)/.3))**3;e.style.opacity=cl(t*3);e.style.transform=`translate(${lerp(i%2?120:-120,PX[i],t)}cqw,${lerp(90,PY[i],t)}cqw) rotate(${lerp(PR[i]*6,PR[i],t)}deg)`})},
 q=>{let left=11;pg.forEach((e,i)=>{const X=(i%4-1.5)*24+(i>7?12:0),Y=(Math.floor(i/4)-1)*29,t=i>3?cl((q-(10-i)*.085)/.24):0,s=i<4?ez(cl((q-.72)/.24)):0;if(t>.25)left--;e.style.opacity=1-cl((t-.55)/.45);e.style.zIndex=t>0?3:1;e.style.transform=`translate(${X+t*(i%2?22:-20)}cqw,${Y+29*s+t*t*85}cqw) rotate(${t*(i%2?70:-60)}deg) rotateX(${t*50}deg)`;if(i===3)e.classList.toggle('lv',q>.92)});set(big[1],left+' days')},
 q=>{const c=cl(q/.55),f=cl((q-.52)/.48),g=1-(1-f)**2;$('sci').setAttribute('transform',`translate(430 ${lerp(470,235,ez(c))}) translate(0 ${-150*ez(cl((q-.55)/.3))})`);$('sci').style.opacity=1-cl((q-.62)/.2);const a=c<1?Math.abs(Math.sin(c*Math.PI*4))*15+3:3;$('bl1').setAttribute('transform',`rotate(${-a})`);$('bl2').setAttribute('transform',`rotate(${a})`);$('slc').setAttribute('transform',`translate(${g*26} ${g*92}) rotate(${g*17} 470 260)`);set($('tg1'),q>.55?'You pay':'First quote');set($('tg2'),Math.round(100-16*g)+'%');set(big[2],Math.round(16*g)+'%')},
 q=>{const t=1-(1-cl(q/.8))**3,f=ez(cl((q-.25)/.7));$('cn1').style.transform=`perspective(1200px) rotateY(${(1-t)*1080}deg) scale(${lerp(.55,1,t)})`;$('cn1').style.setProperty('--f',56*f+'%');set(big[3],'₹'+(.56*f).toFixed(2))},
 q=>{const w=cl(q/.3),b=cl((q-.26)/.12);$('cn2').style.transform=`rotate(${Math.sin(w*30)*5*w}deg) scale(${(1+.12*w)*(1-ez(b))})`;pl.forEach((e,i)=>{const t=1-(1-cl((q-.28-i*.012)/.4))**3,x=(i%5-2)*18.5,y=(Math.floor(i/5)-1.5)*24;e.style.opacity=cl(t*6);e.style.transform=`translate(${x*t+Math.sin(i*2.4)*26*Math.sin(t*Math.PI)}cqw,${y*t+Math.cos(i*2.4)*26*Math.sin(t*Math.PI)}cqw) rotate(${(1-t)*(i%2?240:-240)}deg) scale(${.2+.8*t})`});set(big[4],'₹'+lerp(1,.05,ez(cl((q-.22)/.5))).toFixed(2))}];
const nums=()=>{const r=$('num').getBoundingClientRect(),raw=-r.top/(r.height-innerHeight)*5,on=Math.max(0,Math.min(4,Math.floor(raw)));sc.forEach((e,i)=>{const q=raw-i,o=i===on?Math.min(i?cl(q/.1):1,i<4?cl((1-q)/.1):1):0;e.style.visibility=o>0?'visible':'hidden';e.style.opacity=o;if(o>0){e.style.transform=`translateY(${(1-o)*(q<.5?36:-36)}px)`;draw[i](i?cl((q-.06)/.62):cl((q+.3)/.85))}});pip.forEach((e,i)=>e.classList.toggle('on',i===on))};
if(calm)draw.forEach(d=>d(1));
/* the mess that becomes a campaign */
const M=[['Where’s the creator list?',16,16,-4],['Which sheet is final?',76,12,3],['Rates went up again',46,34,-2],['Can we change the brief?',82,46,-3],['final_final_v7.xlsx',17,56,4],['Any update on the draft?',58,66,2],['Who’s following up?',30,86,-3],['Did the reel go live?',80,86,3]],mc=['#fff','#9EC0FF','#FF7A59','#D6F2C2'];
$('st').insertAdjacentHTML('beforeend',M.map((m,i)=>`<div class="m" style="--l:${m[1]}%;--t:${m[2]}%;background:${mc[i%4]};transform:rotate(${m[3]}deg)">${m[0]}</div>`).join(''));
if(innerWidth<760)M.forEach((m,i)=>{m[1]=i%2?66:34;m[2]=4+i*13;const e=document.querySelectorAll('.m')[i].style;e.setProperty('--l',m[1]+'%');e.setProperty('--t',m[2]+'%')});
const ms=[...document.querySelectorAll('.m')],js=[...document.querySelectorAll('#job li')],os=[...document.querySelectorAll('.o1')];
const scene=(p,t)=>{const w=$('st').clientWidth,h=$('st').clientHeight,nar=w<760;ms.forEach((e,i)=>{const q=ez(cl((p-.12-i*.018)/.2)),m=M[i];e.style.transform=`translate(${(50-m[1])/100*w*q+Math.sin(t/900+i*2)*6*(1-q)}px,${(50-m[2])/100*h*q+Math.cos(t/1100+i)*7*(1-q)}px) rotate(${m[3]+q*30}deg) scale(${1-q})`});
 const s=ez(cl((p-.3)/.12));$('ha').style.opacity=1-ez(cl((p-.24)/.08));$('hb').style.opacity=ez(cl((p-.34)/.08));const j=$('job');j.style.opacity=s;j.style.transform=`scale(${.6+.4*s})`;js.forEach((e,i)=>e.classList.toggle('ok',p>.44+i*.05));
 const X=nar?[-.36,.36,-.4,.4]:[-.42,.42,-.265,.265],Y=nar?[-.3,-.26,.42,.44]:[.05,.05,-.04,-.04];os.forEach((e,i)=>{const q=ez(cl((p-.72-i*.035)/.13));e.style.opacity=q;e.style.left='50%';e.style.zIndex=nar?-1:i<2?-2:-1;e.style.transform=`translate(-50%,-50%) translate(${X[i]*w*q}px,${Y[i]*h*q}px) rotate(${(i%2?7:-7)*q}deg) scale(${.4+(i<2?.55:.75)*q})`})};
if(calm){$('num').classList.add('still');$('approach').classList.add('still')}
const prog=e=>{const r=e.getBoundingClientRect();return{p:cl(-r.top/(r.height-innerHeight)),v:r.top<innerHeight&&r.bottom>0}};
const bar=()=>$('bar').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`;
const tick=t=>{t0||=t;if(open<1)open=cl((t-t0-1050)/1100);if(scrollY<innerHeight*1.2){if(drag===null){off-=.022*cl((open-.9)*10);off+=vel;vel*=.94}place()}
 if(prog($('num')).v)nums();if(prog($('os')).v)osRun();const a=prog($('approach'));if(a.v)scene(a.p,t);bar();requestAnimationFrame(tick)};
if(calm){addEventListener('scroll',bar,{passive:true});wall.addEventListener('pointermove',place)}else requestAnimationFrame(tick)
addEventListener('resize',()=>{size();place()});
/* logos */
const lg=L.map((l,i)=>`<img src="/img/b-${l}.png" alt="${LN[i]}">`).join('');$('lr').innerHTML=lg+lg.replace(/alt="[^"]*"/g,'alt=""');
/* speed */
const B=[['Creator approvals',7,2,'7 days','2 days'],['Scripting',2,.25,'2 days','6 hours'],['Editing',2,1,'2 days','1 day']];
$('bars').innerHTML=B.map(b=>`<div class="rw"><div><b>${b[0]}</b><b></b></div><span></span></div>`).join('');
const speed=now=>{[...$('bars').children].forEach((e,i)=>{e.children[1].style.width=B[i][now?2:1]/7*100+'%';e.children[0].children[1].textContent=B[i][now?4:3]});$('tot').textContent=now?'4 days':'11 days';$('was').setAttribute('aria-pressed',!now);$('now').setAttribute('aria-pressed',!!now)};
speed(1);$('was').onclick=()=>speed(0);$('now').onclick=()=>speed(1);
if(!calm){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();speed(0);setTimeout(()=>speed(1),1100)}},{threshold:.5});io.observe($('bars'))}
/* savings */
const lk=v=>v>=100?(v/100).toFixed(2).replace(/\.?0+$/,'')+' crore':v.toFixed(1).replace(/\.0$/,'')+' lakh';
const calc=()=>{const v=+$('amt').value;$('q').textContent='₹'+lk(v);$('pay').textContent='₹'+lk(v*.84);$('sav').textContent='₹'+lk(v*.16);$('vw').textContent=lk(v*.84/.56)};$('amt').oninput=calc;calc();
/* CampnAI OS: one sample campaign runs through the four tools */
const SP=[['Brief Board','A messy message becomes a clear brief.','Brief in'],['Creator Search','The brief becomes a shortlist that fits.','Shortlist'],['Live Tracking','Follow every reel from draft to live, with the link.','Live, day 4'],['Campaign Analytics','See what you paid for, what worked and what to repeat.','Results, day 30']];
$('stp').innerHTML=SP.map(x=>`<button type="button"><b>${x[0]}</b><span><em>${x[1]}</em></span></button>`).join('');
const sb=[...$('stp').children],ps=[...document.querySelectorAll('.ps')],nt=[...document.querySelectorAll('.st')],MSG='Hi! New perfume launching, 5 lakh max. College crowd, Delhi and Mumbai. Can we go live quickly?',QT='Fragrance creators in Delhi and Mumbai';
const NI=['Fragrance','Tech','Food','Finance','Fashion'],CT=['Delhi','Pune','Mumbai','Jaipur'],OK=[0,3,5,8,11,13,16,18];
$('cts').innerHTML=[...Array(20)].map((_,i)=>{const o=OK.includes(i);return`<div class="ct"><u style="--h:${['#9EC0FF','#FFC9A8','#D6F2C2','#FFD6E4','#FFE38A'][i%5]}"></u>${o?'Fragrance':NI[1+i%4]}<br>${o?(OK.indexOf(i)%2?'Mumbai':'Delhi'):CT[i%4]}</div>`}).join('');
$('kb').innerHTML=[1,2,3,4,5,6].map((n,i)=>`<div class="ln" style="top:${(i+.5)/6*100}%"></div>`).join('')+[1,2,3,4,5,6].map((n,i)=>`<div class="kc" style="--h:${['#9EC0FF','#FFE38A','#D6F2C2','#FFD6E4','#CDC3FF','#FFD9BF'][i]}"><div><b>Reel ${n}</b><span></span></div></div>`).join('');
const ca=[...$('cts').children],kc=[...document.querySelectorAll('.kc')],KO=[1,3,0,5,2,4];
const AC=t=>(1-Math.exp(-3.4*t**1.5))/(1-Math.exp(-3.4)),BR=[['Unboxing',.36,3],['Date night',.5,1],['Hostel room review',1,0],['Office routine',.44,2]],pts=[...Array(61)].map((_,i)=>`${i*10} ${(150*(1-AC(i/60)*.83)).toFixed(1)}`).join('L');
$('al').setAttribute('d','M'+pts);$('af').setAttribute('d','M'+pts+'L600 150L0 150Z');$('abr').innerHTML=BR.map(b=>`<div class="br">${b[0]}<u></u></div>`).join('');const br=[...$('abr').children];
const od=[
 q=>{set($('mg'),MSG.slice(0,Math.round(MSG.length*cl(q/.42))));const w=ps[0].clientWidth,h=ps[0].clientHeight,g=innerWidth<=860?16:22;nt.forEach((e,i)=>{const t=1-(1-cl((q-.42-i*.09)/.28))**3,nw=e.offsetWidth,nh=e.offsetHeight,x=i%2?w-g-nw:g,y=h-g-nh-(i<2?nh+14:0);e.style.left=e.style.top=0;e.style.opacity=cl(t*3);e.style.transform=`translate(${lerp(g+90,x,t)}px,${lerp(40,y,t)}px) rotate(${lerp(i%2?26:-26,[-1.5,1.2,1,-1][i],t)}deg) scale(${lerp(.3,1,t)})`})},
 q=>{set($('qt'),QT.slice(0,Math.round(QT.length*cl(q/.35))));const W=$('cts').clientWidth,H=$('cts').clientHeight,nar=W<460,c1=nar?4:5,r1=nar?5:4,c2=nar?2:4,r2=nar?4:2,gone=cl((q-.38)/.22),m=ez(cl((q-.6)/.3));ca.forEach((e,i)=>{const k=OK.indexOf(i),a=[(i%c1)*W/c1,Math.floor(i/c1)*H/r1,W/c1-7,H/r1-7];if(k<0){const t=cl(gone*1.8-(i%7)*.12);e.style.opacity=1-t;e.style.width=a[2]+'px';e.style.height=a[3]+'px';e.style.transform=`translate(${a[0]}px,${a[1]+t*40}px) scale(${1-t*.5})`;return}
  const b=[(k%c2)*W/c2,Math.floor(k/c2)*H/r2,W/c2-9,H/r2-9],v=a.map((n,x)=>lerp(n,b[x],m));e.style.width=v[2]+'px';e.style.height=v[3]+'px';e.style.transform=`translate(${v[0]}px,${v[1]}px)`;e.classList.toggle('ok',q>.42)});set($('cf'),q>.85?'8 creators shortlisted':q>.38?'Checking who fits the brief':'Searching the database')},
 q=>{let n=0;const W=$('kb').clientWidth,H=$('kb').clientHeight,c=(W+10)/3,h=H/6;kc.forEach((e,i)=>{const d=KO[i]*.075,a=ez(cl((q-.02-d)/.17)),l=ez(cl((q-.38-d)/.17)),x=a+l,live=l>.6;if(live)n++;e.style.width=c-10+'px';e.style.height=h-8+'px';const lift=Math.sin(Math.PI*(a<1?a:l));e.style.transform=`translate(${x*c}px,${i*h+4}px) rotate(${lift*4}deg) scale(${1+lift*.06})`;e.style.zIndex=lift>.02?2:1;e.classList.toggle('lv',live);set(e.querySelector('span'),live?'View post':a>.6?'Approved':'In review')});set($('pf'),n+' of 6 reels live')},
 q=>{const t=ez(cl(q/.55)),v=7.14*AC(t);set($('a1'),v.toFixed(1)+' lakh');set($('a2'),'₹'+Math.min(4,4/Math.max(v,.01)).toFixed(2));$('acr').setAttribute('width',600*t);$('adt').style.left=t*100+'%';$('adt').style.top=(1-AC(t)*.83)*100+'%';
  const g=ez(cl((q-.3)/.25)),o=ez(cl((q-.55)/.17));br.forEach((e,i)=>{const b=BR[i];e.style.transform=`translateY(${lerp(i,b[2],o)*$('abr').clientHeight/4}px)`;e.style.opacity=cl(q*5);e.lastElementChild.style.transform=`scaleX(${g*b[1]})`;e.classList.toggle('top',b[2]===0&&q>.62)});
  const n=cl((q-.76)/.16),k=1-(1-n)**3;$('ins').style.opacity=cl(n*3);$('ins').style.transform=`translateY(${(1-k)*50}px) rotate(${(1-k)*12-1.5}deg) scale(${.7+.3*k})`}];
const osRun=()=>{const r=$('os').getBoundingClientRect(),raw=-r.top/(r.height-innerHeight)*4,on=Math.max(0,Math.min(3,Math.floor(raw)));ps.forEach((e,i)=>{const q=raw-i,o=i===on?Math.min(i?cl(q/.08):1,i<3?cl((1-q)/.08):1):0;e.style.visibility=o>0?'visible':'hidden';e.style.opacity=o;if(o>0)od[i](i?cl((q-.05)/.68):cl((q+.2)/.9));sb[i].classList.toggle('on',i===on);sb[i].style.setProperty('--q',cl(q))});{const d=cl((raw-2.05)/.68);set($('clk'),on===2&&d<.85?'Day '+(1+Math.floor(d/.85*3)):SP[on][2])}$('clk').classList.toggle('lv',on===2&&raw>2.6)};
sb.forEach((b,i)=>b.onclick=()=>{if(calm)return;const e=$('os');scrollTo({top:e.offsetTop+(i+.02)/4*(e.offsetHeight-innerHeight),behavior:'smooth'})});
if(calm){$('os').classList.add('still');od.forEach(d=>d(1))}
/* creator search */
const P=[['Fragrance reviewer','Delhi','84K','fragrance perfume scent beauty'],['Perfume collector','Mumbai','61K','fragrance scent beauty'],['College fragrance picks','Delhi','38K','fragrance perfume student'],['Tech and gadgets','Bengaluru','210K','technology phone'],['Budget phones','Delhi','118K','tech gadgets technology'],['Street food','Mumbai','132K','foodie snacks'],['Home cooking','Jaipur','96K','food recipe'],['Café hopping','Gurgaon','54K','food coffee delhi ncr'],['Everyday finance','Pune','67K','money upi fintech'],['Money for beginners','Mumbai','143K','finance upi fintech'],['College fashion','Delhi','45K','style outfit student'],['Men’s grooming','Mumbai','158K','beauty skincare men fragrance']];
const PC=['#9EC0FF','#FFC9A8','#D6F2C2','#E3DAFF','#FFD6E4','#FFE38A'],skip=/^(a|an|the|in|for|and|or|with|from|who|need|i|we|me|of|creators?|influencers?|people|some|find|on|near)$/;
const hits=()=>{const w=$('find').value.toLowerCase().split(/[^a-z]+/).filter(x=>x.length>1&&!skip.test(x)).map(x=>x.length>4?x.replace(/s$/,''):x),sr=P.map(p=>{const h=p.join(' ').toLowerCase();return[p,w.filter(x=>h.includes(x)).length]}),mx=Math.max(...sr.map(x=>x[1])),h=(w.length?mx?sr.filter(x=>x[1]===mx):[]:sr).slice(0,4);
 $('hit').innerHTML=h.map(([p],i)=>`<div class="hc" style="--h:${PC[P.indexOf(p)%6]};--i:${i}"><i>${p[2]}</i><div><b>${p[0]}</b>${p[1]}</div></div>`).join('')||'<p>That one isn’t in this small sample, but we can look for you.</p>'};
$('sug').innerHTML=['Fragrance in Delhi','Food in Mumbai','Tech','Finance'].map(x=>`<button type="button">${x}</button>`).join('');[...$('sug').children].forEach(b=>b.onclick=()=>{$('find').value=b.textContent;hits()});
$('find').oninput=hits;hits();$('real').onclick=()=>{const v=$('find').value.trim();if(v&&!$('launch').value){$('launch').value='Creators we need: '+v;$('launch').dispatchEvent(new Event('input',{bubbles:true}))}};
/* brief */
$('bud').innerHTML=['Under ₹2 lakh','₹2–5 lakh','₹5–15 lakh','Over ₹15 lakh','Still deciding'].map((b,i)=>`<label><input type="radio" name="budget" id="bud${i}" value="${b}"${i===4?' checked':''}><span>${b}</span></label>`).join('');
$('bf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),x=`Hi CampnAI,\n\nBrand: ${f.get('brand')}\nLaunch: ${f.get('launch')}\nBudget: ${f.get('budget')}\n\nPlease send us a creator plan.`;$('brief').value=x;$('ml').href=`mailto:info@campnai.com?subject=${encodeURIComponent('Campaign brief: '+f.get('brand'))}&body=${encodeURIComponent(x)}`;e.target.hidden=true;e.target.style.display='none';$('done').hidden=false;$('done').focus()};
$('ed').onclick=()=>{$('done').hidden=true;$('bf').hidden=false;$('bf').style.display='';$('brand').focus()};
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText($('brief').value);$('cp').textContent='Copied'}catch{$('brief').select();$('cp').textContent='Selected, now copy'}setTimeout(()=>$('cp').textContent='Copy brief',2000)};
}
