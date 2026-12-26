{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const L=s=>s.trim().split('\n').filter(Boolean).map(l=>l.split('|'));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const fold=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘'“”ʿʾ-]/g,'');
const TUR={K:['Kavram','Kavramlar'],G:['Görüş','Görüşler'],A:['Argüman','Argümanlar'],I:['İtiraz','İtirazlar'],P:['Problem','Problemler'],F:['Filozof/Felsefeci','Filozoflar ve felsefeciler'],Q:['Açık soru','Açık sorular']};
// [giden yönde ad, gelen yönde ad, süzgeç adı]
const REL={sv:['Savunur, geliştirir','Savunan','Savunma'],ds:['Destekler','Destekleyen','Destek'],it:['İtiraz eder','İtiraz eden','İtiraz'],yn:['Cevap verir','Cevap veren','Cevap'],vr:['Dayanır','Buna dayanan','Dayanak'],tr:['Altında yer alır','Alt türü','Tür'],il:['İlişkilidir','İlişkili','İlişki'],el:['Ele alır','Bunu soran','Soru']};
const ALAN=L(ALANLAR).map(([k,slug,ad,kisa,acik,sep,url])=>({k,slug,ad,kisa,acik,sep,url}));
const KAY=L(KAYITLAR).map(([id,t,a,ad,org,oz,ac,src,on])=>({id,t,a,ad,org,oz,ac,src:src?src.split(','):[],on:on?on.split(';;'):[],e:[]}));
const YP=Object.fromEntries(L(YAPI).map(([k,t])=>[k,t.split('//')])),SD=Object.fromEntries(L(SADE)),BC={};
L(BICIM).forEach(([k,f,e,o,a])=>(BC[k]??=[]).push({f,e,o:o.split('//'),a}));
KAY.forEach(r=>{if(!r.on.length&&YP[r.id])r.on=YP[r.id]});
L(TURKCE).forEach(t=>t[7].split(',').forEach(m=>KAY.find(r=>r.id==m)?.src.push(t[0])));
// Filozofların hayatı ve eserleri
const DNM=L(window.DONEM||'').map(([ad,l])=>({ad,l:l.split(',')})),HY=Object.fromEntries(L(window.HAYAT||'').map(([id,h,e,kad,url])=>[id,{h:h.split('//'),e:e.split(';;').map(x=>x.split('~')),kad,url}]));
const eserAd=([a,y])=>`<i>${esc(a)}</i>${y?` (${esc(y)})`:''}`;
const hyHtml=id=>{const x=HY[id];return x?`<h2>Hayatı</h2>${x.h.map(p=>`<p style="margin-top:10px">${esc(p)}</p>`).join('')}${x.url?`<p class="mut" style="margin-top:10px">Daha fazlası: <a href="${esc(x.url)}">${esc(x.kad)}</a></p>`:''}<h2>Başlıca eserleri</h2>${x.e.map(e=>`<div class="src">${eserAd(e)}<br>${esc(e[2])}</div>`).join('')}`:''};
const YB={A:'Argümanın yapısı',I:'İtirazın yapısı',P:'Problemin yapısı',G:'Görüşün argümanı',K:'Kavram bir argümanda'};
const prem=(o,c='')=>`<ol class="prem ${c}">${o.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>`;
const simTab=s=>`<table class="sim"><tbody>${s.map(([k,f,a])=>`<tr><th scope="row">${esc(k)}</th><td class="fm" translate="no">${esc(f)}</td><td>${esc(a)}</td></tr>`).join('')}</tbody></table>`;
const SOZL=[['□','zorunlu olarak'],['◇','mümkündür ki'],['∀','her'],['∃','en az bir'],['→','ise'],['↔','ancak ve ancak'],['∧','ve'],['¬','değil']];
const simHtml=id=>{const s=SIMGE[id];if(!s)return'';const t=JSON.stringify(s);return`<h2>Sembollerle</h2><p>${esc(s.ac)}</p><p class="lej">${SOZL.filter(([k])=>t.includes(k)).map(([k,a])=>`<span><b>${k}</b> ${a}</span>`).join('')}</p>${simTab(s.sat)}${s.son?`<h3 class="alt">${esc(s.son[0])}</h3>${s.son[1].length?simTab(s.son[1]):''}<p style="margin-top:10px">${esc(s.son[2])}</p>`:''}`};
const bicHtml=id=>BC[id]?`<h2>Farklı filozoflarda</h2><p class="mut">Öncüller, filozofların akıl yürütmesinin sadeleştirilmiş ifadesidir, alıntı değildir.</p>${BC[id].map((b,i)=>`<details class="bic"${i?'':' open'}><summary><b>${esc(b.f)}</b><span>${esc(b.e)}</span></summary>${prem(b.o,'kc')}<p class="ack">${esc(b.a)}</p></details>`).join('')}`:'';
const TR=L(TURKCE).map(([id,y,e,yil,n,url,tan,m,konu])=>({id,y,e,yil,n,url,tan,m:m.split(','),konu}));
const SRC=[...L(KAYNAKLAR+'\n'+EKKAYNAK.trim()).map(([id,y,e,yil,n])=>({id,y,e,yil,n,url:BAG[id]||(n.match(/(?:plato\.stanford\.edu|islamansiklopedisi\.org\.tr|iep\.utm\.edu|doi\.org)\/[^\s,)]+/)||[''])[0].replace(/^(?=.)/,'https://')})),...TR],ROTA=L(ROTALAR).map(([id,ad,s,ad2])=>({id,ad,s,st:ad2.split(';;').map(x=>{const i=x.indexOf(':');return[x.slice(0,i),x.slice(i+1).trim()]})}));
const R=Object.fromEntries(KAY.map(r=>[r.id,r])),AL=Object.fromEntries(ALAN.map(a=>[a.k,a])),SR=Object.fromEntries(SRC.map(s=>[s.id,s]));
const EDG=L(ILISKILER).map(([h,w])=>{const[a,k,b]=h.split('>');const e={a,k,b,w};R[a].e.push(e);R[b].e.push(e);return e});
// Uzun maddeler: [kaynak:yer] işaretleri metin içi atıfa çevrilir
const ATR=/\[([a-z0-9-]+)(?::([^\]]+))?\]/g;
const soy=s=>{if(/^Stanford/.test(s.y))return'SEP';if(/^Internet/.test(s.y))return'IEP';const k=s.y.replace(/\s*\(ed\.\)/g,'');if(/ ve diğerleri| - /.test(k))return k.split(',')[0]+' ve diğerleri';return k.split(' ve ').map(x=>x.split(',')[0].trim()).join(' ve ')};
const atifK=(id,yer)=>{const s=SR[id];if(!s)return'';const t=s.e.replace(/\s*\([^)]*\)/g,'').split(' ve Monadoloji')[0],sy=soy(s);
  let a=/^\d{4}$/.test(s.yil)?`${esc(sy)} ${s.yil}`:/EP$/.test(sy)?`${sy}, “${esc(s.e)}”`:`${esc(sy)}, <i>${esc(id=='leibniz-ilke'?'Monadoloji':t)}</i>`;
  if(yer)a+=', '+esc(id=='leibniz-ilke'?yer.replace('Monadoloji ',''):id=='descartes'?'Meditasyon '+yer:/^[IVX–]+$/.test(yer)?'böl. '+yer:/^\d+–\d+$/.test(yer)?'s. '+yer:yer);
  return`<a class="at" href="#" data-s="${id}" title="${esc(s.e)}">${a}</a>`};
const UZ=Object.fromEntries(Object.entries(UZUN).map(([id,t])=>[id,t.trim().split(/^## /m).filter(Boolean).map(b=>{const i=b.indexOf('\n');return[b.slice(0,i).trim(),b.slice(i+1).trim().split('\n').filter(Boolean)]})]));
Object.entries(UZUN).forEach(([id,t])=>{for(const m of t.matchAll(ATR))if(SR[m[1]]&&!R[id].src.includes(m[1]))R[id].src.push(m[1])});
const uzP=p=>esc(p).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(?:\s*\[[a-z0-9-]+(?::[^\]]+)?\])+/g,g=>' ('+[...g.matchAll(ATR)].map(m=>atifK(m[1],m[2])).join(' ve ')+')');
const uzHtml=id=>`<div class="uz"><ul class="ic">${UZ[id].map(([b],i)=>`<li><button data-b="${i}">${esc(b)}</button></li>`).join('')}</ul>${UZ[id].map(([b,p],i)=>`<h2 id="b${i}" tabindex="-1">${esc(b)}</h2>${p.map(x=>`<p>${uzP(x)}</p>`).join('')}`).join('')}</div>`;
const kelime=id=>UZUN[id].replace(ATR,'').split(/\s+/).length;
const TER=L(TERIMLER).map(([ad,dg,en,id,url])=>({ad,dg,en,id,url}));
KAY.forEach(r=>r.f=fold([r.ad,r.org,...TER.filter(t=>t.id==r.id).map(t=>t.ad+' '+t.dg+' '+t.en)].join(' ')));KAY.forEach(r=>r.g=r.f+' '+fold(r.oz+' '+r.ac+' '+r.on.join(' ')+' '+(BC[r.id]||[]).map(b=>b.f+' '+b.e).join(' ')+' '+(UZUN[r.id]||'').replace(ATR,'')+' '+(HY[r.id]?HY[r.id].h.join(' ')+' '+HY[r.id].e.map(e=>e[0]).join(' '):'')));
const MT=Object.fromEntries(L(METIN).map(m=>[m[0],m]));
const DN=new Set([...DENET.trim().split(/\s+/),...TR.filter(t=>t.yil!='—').map(t=>t.id)]);
const cmp=(a,b)=>a.ad.localeCompare(b.ad,'tr'),lk=r=>`<a href="#m-${r.id}">${esc(r.ad)}</a>`;
const main=$('#main'),HOME=main.innerHTML;
// Görünümler arasında ve yeniden yüklemede korunan durum
const S=Object.assign({q:'',t:'',a:'',mz:'ince-ayar',w:{'ince-ayar':1,'tecrube-kaniti':1,'kanitsal-kotuluk':-1,gizlilik:-1},pr:50,sq:'',sd:'',tq:''},(()=>{try{return JSON.parse(sessionStorage.getItem('oturum'))}catch{}})()||{});
addEventListener('pagehide',()=>{try{sessionStorage.setItem('oturum',JSON.stringify(S))}catch{}});
const TEK=['filozoflar','iki-yon','turkce','kaynaklar','terimler','kopruler','cizelge','konular','kunye'],SAYFA=window.SAYFA||'';
const yol=k=>k=='ana'?'./':/^m-/.test(k)&&R[k.slice(2)]?k.slice(2)+'.html':/^konu-/.test(k)&&ALAN.some(a=>'konu-'+a.slug==k)||TEK.includes(k)?k+'.html':(SAYFA?'./#':'#')+k;
const bagla=()=>document.querySelectorAll('a[href^="#"]:not(.at)').forEach(a=>{const e=a.getAttribute('href'),y=yol(e.slice(1));if(y!=e)a.setAttribute('href',y)});
const opts=(v,all)=>(all?`<option value="">${all}</option>`:'')+ALAN.map(a=>`<optgroup label="${esc(a.ad)}">${KAY.filter(r=>r.a==a.k).sort(cmp).map(r=>`<option value="${r.id}"${r.id==v?' selected':''}>${esc(r.ad)}</option>`).join('')}</optgroup>`).join('');
const card=r=>`<article class="it"><div class="ty"><b>${TUR[r.t][0]}</b>${r.t=='F'?'':' · '+esc(AL[r.a].kisa)}${UZ[r.id]?' · <span class="uzn">Çekirdek madde</span>':''}</div><h3>${lk(r)}</h3><p>${esc(r.oz)}</p></article>`;
const head=(h,p)=>`<h1 tabindex="-1">${h}</h1>${p?`<p class="lead mut" style="margin-top:12px">${p}</p>`:''}`;
const dn=s=>DN.has(s.id)?' <span class="dn">✓ Künye karşılaştırıldı</span>':'';
const yilm=s=>s.yil&&s.yil!='—'?` (${esc(s.yil)})`:'';
const bagl=s=>{const q=encodeURIComponent((s.e+' '+s.y.split(/[,;(]| ve /)[0]).slice(0,120));if(!s.url)return s.tan!==undefined?`<a href="https://scholar.google.com.tr/scholar?q=${q}">Google Akademik’te ara</a>`:/Ansiklopedi|Encyclopedia/.test(s.y)?'':`<a href="https://philpapers.org/s/${encodeURIComponent(s.e.slice(0,90))}">PhilPapers’ta ara</a>`;
const u=s.url,ev=new URL(u).hostname.replace(/^www\./,''),t=/ndpr\.nd|muse\.jhu|BLIROA|jat-ojs/.test(u)?'Eser hakkında değerlendirme':/\/etiket\/|\?s=|\/profiles\/|\/s\/|citations|occasionalism\.com|mesned|b02222a4|librarycatalog/.test(u)?'Künyenin geçtiği sayfa':'Kaynağa git';return`<a href="${esc(u)}">${t}</a> <span class="mut">(${esc(ev)})</span>`};
const kaynak=s=>`<div class="src">${esc(s.y)}, <i>${esc(s.e)}</i>${yilm(s)}. <span class="mut">${esc(s.n)}${s.n&&!/\.$/.test(s.n)?'.':''}</span>${dn(s)}${s.tan?`<br>${esc(s.tan)}`:''}<br>${bagl(s)}</div>`;

const cekirdek=()=>`<p class="fas">${Object.keys(UZ).map(i=>lk(R[i])).join(' &nbsp;·&nbsp; ')}</p>`;
let ringObs;
function ana(){
  const sor=KAY.filter(r=>r.t=='Q'),d=new Date(),gun=sor[Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5))%sor.length];
  main.innerHTML=HOME+`<section class="band"><div id="mz"></div></section>
<section class="band"><div class="feat"><div><h3><a href="#filozoflar">Filozoflar</a></h3><p>Platon’dan Plantinga ve Swinburne’e: hayatları, eserleri ve tartışmalardaki yerleri.</p></div><div><h3><a href="#ag">Bağ ağı</a></h3><p>Bir maddeyi ortaya koyun, onu kimin savunduğunu ve kimin itiraz ettiğini diyagramda görün.</p></div><div><h3><a href="#terazi">Argüman terazisi</a></h3><p>Her argümana kendi ağırlığınızı verin, toplamın yargınızı nereye taşıdığını görün.</p></div><div><h3><a href="#kopruler">Köprüler</a></h3><p>Farklı gelenekler ve düşünürler aynı soruda nerede buluşur, nerede ayrılır?</p></div><div><h3><a href="#cizelge">Eşzamanlı çizelge</a></h3><p>Hangi düşünür kiminle aynı çağda yaşadı? Yüzyılları yan yana okuyun.</p></div></div></section><section class="band soft"><h2>Çekirdek maddeler</h2><p style="margin-top:10px">Temel tartışmaları tarihçesi, itirazları, bugünkü durumu ve metin içi kaynaklarıyla anlatan ayrıntılı maddeler.</p>${cekirdek()}</section>
<section class="band"><h2>Aynı masada iki yön</h2>${ikiHtml(6)}<p style="margin-top:22px"><a class="btn" href="#iki-yon">Bütün argümanlar</a></p></section>
<section class="band soft"><p class="mut">Günün açık sorusu</p><p class="soz"><a href="#m-${gun.id}">${esc(gun.ad)}</a></p><p style="margin-top:12px">${esc(gun.oz)}</p></section>
<section class="band"><h2>Türkçe literatür</h2><p style="margin-top:10px">Caner Taslaman, Nazif Muhtaroğlu, Mehmet Sait Reçber, Cafer Sadık Yaran ve başka felsefecilerin çalışmaları ile Öncül Analitik Felsefe Dergisi’ndeki metinler: ${TR.length} eser, tanıtımları ve bağlantılarıyla.</p><p style="margin-top:16px"><a class="btn" href="#turkce">Türkçe kaynaklara git</a></p></section>
<section class="band soft"><h2>Konular</h2><p class="fas">${ALAN.map(a=>`<a href="#konu-${a.slug}">${esc(a.ad)}</a> <small>${KAY.filter(r=>r.a==a.k).length}</small>`).join(' &nbsp;·&nbsp; ')}</p></section>`;
  mzTable($('#mz'),'ince-ayar',1);
  $('#hs').onsubmit=e=>{e.preventDefault();S.q=$('#hq').value;S.t=S.a='';location.hash='maddeler'};
  ring();
}
function ring(){
  const svg=$('#ring');let cur='kanitsal-kotuluk',lastW=0;
  const draw=()=>{
    const W=svg.clientWidth;if(!W)return;lastW=W;
    const big=W>520,pad=big?106:8,rad=Math.min(W/2-pad,300),H=rad*2+(big?70:20),cx=W/2,cy=H/2,pos={};
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';
    const seg=2*Math.PI/ALAN.length,P=(a,r)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r];let o='';
    ALAN.forEach((al,i)=>{
      const m=-Math.PI/2+i*seg,list=KAY.filter(r=>r.a==al.k),rows=3,n=Math.ceil(list.length/rows);
      list.forEach((r,j)=>{const c=Math.floor(j/rows),w=n>1?(c/(n-1)-.5):0;pos[r.id]=P(m+w*seg*.76,rad-9-(j%rows)*rad*.075)});
      const[a,b]=P(m-seg*.45,rad+3),[c,d]=P(m+seg*.45,rad+3),on=R[cur].a==al.k;
      o+=`<path d="M${a} ${b}A${rad+3} ${rad+3} 0 0 1 ${c} ${d}" stroke="${on?'#5fd6d0':'#ffffff66'}" stroke-width="${on?5:2}"/>`;
      if(big){const[x,y]=P(m,rad+15),cs=Math.cos(m);o+=`<a href="#konu-${al.slug}"><text x="${x}" y="${y+5+Math.sin(m)*5}" text-anchor="${Math.abs(cs)<.2?'middle':cs>0?'start':'end'}">${esc(al.kisa)}</text></a>`}
    });
    const curve=e=>{const[x,y]=pos[e.a],[u,v]=pos[e.b];return`M${x} ${y}Q${cx+((x+u)/2-cx)*.35} ${cy+((y+v)/2-cy)*.35} ${u} ${v}`};
    o+=`<path d="${EDG.map(curve).join('')}" stroke="#a9b9ff" stroke-opacity=".26"/>`;
    const act=R[cur].e,nb=new Set(act.flatMap(e=>[e.a,e.b]));
    o+=act.map(e=>`<path d="${curve(e)}" stroke="${e.k=='it'?'#ff9d90':'#5fd6d0'}" stroke-width="2.5"/>`).join('');
    KAY.forEach(r=>{const[x,y]=pos[r.id],c=r.id==cur;o+=`<circle cx="${x}" cy="${y}" r="${c?8:nb.has(r.id)?5.5:big?4:3}" fill="${c?'#fff':nb.has(r.id)?'#5fd6d0':'#c3ceff'}"/>`});
    const cr=rad*.4,words=R[cur].ad.split(' '),ln=[''];words.forEach(w=>{const l=ln.length-1;if((ln[l]+' '+w).length>16&&ln[l])ln.push(w);else ln[l]=(ln[l]+' '+w).trim()});
    const fs=Math.max(ln.length>4?13:15,Math.min(24,rad*.088)*Math.min(1,4/ln.length));
    o+=`<a href="#m-${cur}"><circle cx="${cx}" cy="${cy}" r="${cr}" fill="#fff"/>${ln.map((l,i)=>`<text x="${cx}" y="${cy+(i-ln.length/2+.35)*fs*1.1}" text-anchor="middle" style="fill:#141a3a;font:700 ${fs}px Alegreya,serif">${esc(l)}</text>`).join('')}<text x="${cx}" y="${cy+(ln.length/2+.55)*fs*1.1+4}" text-anchor="middle" style="fill:#2340b8;font-size:15px">Maddeyi aç</text></a>`;
    svg.innerHTML=o;svg._p={pos,cx,cy,cr,W};
  };
  const pick=ev=>{const g=svg._p;if(!g)return;const b=svg.getBoundingClientRect(),x=ev.clientX-b.left,y=ev.clientY-b.top;if(Math.hypot(x-g.cx,y-g.cy)<g.cr+6)return;let m=24,id;for(const k in g.pos){const d=Math.hypot(g.pos[k][0]-x,g.pos[k][1]-y);if(d<m){m=d;id=k}}return id};
  svg.onpointermove=e=>{if(e.pointerType!='mouse')return;const id=pick(e);svg.style.cursor=id?'pointer':'';if(id&&id!=cur){cur=id;draw()}};
  svg.onclick=e=>{const id=pick(e);if(!id)return;if(id!=cur){cur=id;draw()}else if(e.pointerType=='mouse')location.hash='m-'+id};
  ringObs?.disconnect();ringObs=new ResizeObserver(()=>{if(svg.clientWidth!=lastW)draw()});ringObs.observe(svg);draw();
}
const alanGrid=()=>`<div class="grid">${ALAN.map(a=>`<article class="it"><h3><a href="#konu-${a.slug}">${esc(a.ad)}</a></h3><p>${esc(a.acik)}</p><p><small>${KAY.filter(r=>r.a==a.k).length} madde</small></p></article>`).join('')}</div>`;
function konular(){main.innerHTML=`<section class="band">${head('Konular','Her madde bir konuya yerleşir. Bağları ise konular arasında dolaşır.')}${alanGrid()}</section>`}
const filKart=r=>`<article class="it"><div class="ty">${esc(r.org)}</div><h3>${lk(r)}</h3><p>${esc(r.oz)}</p>${HY[r.id]?`<p><small>${HY[r.id].e.slice(0,2).map(eserAd).join(', ')}</small></p>`:''}</article>`;
function filozoflar(){
  main.innerHTML=`<section class="band">${head('Filozoflar','Din felsefesine yön veren düşünürler: kısa hayat hikâyeleri, başlıca eserleri ve tartışmalardaki yerleri.')}<p style="margin-top:14px">${DNM.reduce((s,d)=>s+d.l.length,0)} düşünürün her birinin sayfasında hayatı ve başlıca eserleri anlatılır. Kimin kiminle aynı çağda yaşadığını <a href="#cizelge">eşzamanlı çizelgede</a> görebilirsiniz.</p><div class="fil"><label>Ara<input id="fq" type="search" value="${esc(S.fq||'')}" placeholder="Ad, eser ya da görüş"></label><label>Dönem ve gelenek<select id="fd"><option value="">Hepsi</option>${DNM.map((d,i)=>`<option value="${i}">${esc(d.ad)}</option>`).join('')}</select></label></div><p id="fc" class="mut" role="status"></p><div id="fl"></div></section>`;
  const q=$('#fq'),d=$('#fd');d.value=S.fd||'';
  const go=()=>{S.fq=q.value;S.fd=d.value;const w=fold(S.fq).split(/\s+/).filter(Boolean);let n=0;
    const o=DNM.map((x,i)=>{if(S.fd!==''&&S.fd!=i)return'';const l=x.l.map(k=>R[k]).filter(r=>r&&w.every(t=>r.g.includes(t)));n+=l.length;return l.length?`<h2 style="margin-top:36px">${esc(x.ad)}</h2><div class="grid">${l.map(filKart).join('')}</div>`:''}).join('');
    $('#fc').textContent=n+' düşünür';$('#fl').innerHTML=o||'<p>Eşleşen düşünür yok. Daha kısa bir kelime deneyin ya da süzgeçleri kaldırın.</p>'};
  q.oninput=d.onchange=go;go();
}
function konu(s){
  const a=ALAN.find(x=>x.slug==s);if(!a)return yok();const l=KAY.filter(r=>r.a==a.k);
  main.innerHTML=`<section class="band">${head(esc(a.ad),esc(a.acik))}<p style="margin-top:14px">Daha derin okuma: <a href="https://plato.stanford.edu/entries/${a.url}/">Stanford Encyclopedia of Philosophy, “${esc(a.sep)}”</a> (İngilizce)</p></section>`+
  ['Q','P','K','G','A','I','F'].map(t=>[t,l.filter(r=>r.t==t)]).filter(x=>x[1].length).map(([t,x],i)=>`<section class="band${i%2?'':' soft'}"><h2>${TUR[t][1]}</h2><div class="grid">${x.map(card).join('')}</div></section>`).join('');
}
function maddeler(){
  main.innerHTML=`<section class="band">${head('Maddeler')}<details class="onc" style="margin-top:12px"><summary>${Object.keys(UZ).length} çekirdek maddeyi göster</summary>${cekirdek()}</details><div class="fil"><label>Ara<input id="q" type="search" value="${esc(S.q)}" placeholder="Ad, özgün terim ya da açıklama"></label><label>Tür<select id="t"><option value="">Hepsi</option>${Object.keys(TUR).map(t=>`<option value="${t}">${TUR[t][1]}</option>`).join('')}</select></label><label>Konu<select id="a"><option value="">Hepsi</option>${ALAN.map(a=>`<option value="${a.k}">${esc(a.ad)}</option>`).join('')}</select></label></div><p id="cnt" class="mut" role="status"></p><div id="list" class="grid"></div></section>`;
  const q=$('#q'),t=$('#t'),a=$('#a');t.value=S.t;a.value=S.a;
  const go=()=>{S.q=q.value;S.t=t.value;S.a=a.value;const w=fold(S.q).split(/\s+/).filter(Boolean);
    const l=KAY.filter(r=>(!S.t||r.t==S.t)&&(!S.a||r.a==S.a)&&w.every(x=>r.g.includes(x)||x.startsWith('delil')&&r.g.includes('arguman'))).sort((x,y)=>w.length?(w.every(k=>y.f.includes(k))-w.every(k=>x.f.includes(k)))||cmp(x,y):cmp(x,y));
    $('#cnt').textContent=l.length+' madde';$('#list').innerHTML=l.map(card).join('')||'<p>Eşleşen madde yok. Daha kısa bir kelime deneyin ya da süzgeçleri kaldırın.</p>'};
  q.oninput=t.onchange=a.onchange=go;go();
}
function madde(id){
  const r=R[id];if(!r)return yok();const al=AL[r.a],out=r.e.filter(e=>e.a==id),inn=r.e.filter(e=>e.b==id);
  const rel=(e,o)=>{const x=R[o?e.b:e.a];return`<div class="rel k-${e.k}"><span class="tag">${REL[e.k][o?0:1]}:</span> ${lk(x)}<p>${esc(e.w)}</p></div>`};
  const u=UZ[id],srk=[['Kaynaklar',r.src.filter(s=>!SR[s].m)],['Türkçe okuma',r.src.filter(s=>SR[s].m)]].map(([b,l])=>l.length?`<h2>${b}</h2>${l.map(s=>`<div data-k="${s}">${kaynak(SR[s])}</div>`).join('')}`:'').join(''),
  bic=bicHtml(id),sim=simHtml(id),met=MT[id]?`<h2>Metin denetimi</h2><p><span class="dn" style="white-space:normal">${MT[id][1]=='t'?'✓ Başlıca iddialar karşılaştırıldı':'Kısmen karşılaştırıldı'}:</span> <a href="${esc(MT[id][3])}">${esc(MT[id][2])}</a></p><p class="mut">${esc(MT[id][4])}</p>`:'',
  kat=(k,ad,alt,ic)=>ic?`<details class="kat" data-kat="${k}"${S.kat?.includes(k)?' open':''}><summary>${ad}<small>${alt}</small></summary>${ic}</details>`:'',
  grup=(b,l,o,ilk)=>{if(!l.length)return'';const x=l.map(e=>rel(e,o));return`<h2${ilk?' style="margin-top:0"':''}>${b}</h2>${x.slice(0,6).join('')}${x.length>6?`<details class="onc"><summary>${x.length-6} bağ daha</summary>${x.slice(6).join('')}</details>`:''}`};
  main.innerHTML=`<section class="band rec"><div><div class="ty"><b>${TUR[r.t][0]}</b>${r.t=='F'?'':` · <a href="#konu-${al.slug}">${esc(al.ad)}</a>`}${u?' · <span class="uzn">Çekirdek madde</span>':''}</div>
<h1 tabindex="-1" style="margin-top:8px">${esc(r.ad)}</h1>${r.t=='Q'?'':`<p class="mut">${esc(r.org)}</p>`}${u?`<p class="imza">Hazırlayan: <b>Musa Yanık</b> · Son güncelleme: ${TARIH}${GOZDEN[id]?` · Okuyup onaylayan: <b>${esc(GOZDEN[id])}</b>`:''}</p>`:''}<p class="lead" style="margin-top:16px">${esc(r.oz)}</p>
${SD[id]?`<div class="sade"><h2>Basitçe</h2><p>${esc(SD[id])}</p></div>`:''}<p style="margin-top:18px">${esc(r.ac)}</p>${hyHtml(id)}${r.on.length?`<h2>${YB[r.t]||'Argümanın yapısı'}</h2>${prem(r.on)}`:''}
<div class="row">${TARTISMA[id]?`<a class="btn main" href="#tartisma-${id}">Bu argümanı tartış</a>`:''}<a class="btn" href="#ag-${id}">Bağlarını gör</a><a class="btn" href="#atif-${id}">Bu maddeyi kaynak göster</a></div>
${u?kat('u','Ayrıntılı madde',`${u.map(x=>x[0]).slice(0,3).join(', ')} ve devamı. Yaklaşık ${Math.round(kelime(id)/160)} dakikalık okuma.`,uzHtml(id)):''}
${kat('b','Farklı filozoflarda',(BC[id]||[]).map(b=>esc(b.f)).join(', '),bic.replace(/<h2>.*?<\/h2>/,''))}${kat('s','Sembollerle','Her satırın Türkçe okunuşuyla birlikte.',sim.replace(/<h2>.*?<\/h2>/,''))}
${srk}${met}</div>
<div>${grup('Yöneldiği maddeler',out,1,1)}${grup('Ona yönelen maddeler',inn,0,!out.length)}</div></section>`;
  $$('.kat',main).forEach(d=>d.addEventListener('toggle',()=>{const s=new Set(S.kat||[]);d.open?s.add(d.dataset.kat):s.delete(d.dataset.kat);S.kat=[...s]}));
  main.onclick=e=>{const a=e.target.closest('a.at'),b=e.target.closest('[data-b]');if(b){const h=$('#b'+b.dataset.b,main);h.scrollIntoView();h.focus({preventScroll:true})}if(a){e.preventDefault();$$('.vur',main).forEach(x=>x.classList.remove('vur'));const s=$(`[data-k="${a.dataset.s}"] .src`,main);if(s){s.classList.add('vur');s.scrollIntoView({block:'center'});$('a',s)?.focus({preventScroll:true})}}};
}
const SITE=location.origin+location.pathname.replace(/[^\/]*$/,'');
const ATIF=(ad,hash)=>{const d=new Date(),g=d.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}),u=SITE?SITE+(hash?yol(hash.slice(1)):''):'[sitenin adresi]',D='Din Felsefesi Rehberi',n=ad?(/[?!]$/.test(ad)?'':'.'):'';return[
['İSNAD, kaynakça',`Yanık, Musa (haz.). ${ad?`“${ad}”. `:''}${D}. Erişim ${g}. ${u}`],
['İSNAD, dipnot',`Musa Yanık (haz.), ${ad?`“${ad}”, `:''}${D} (Erişim ${g}).`],
['APA 7, kaynakça',`Yanık, M. (Haz.). (2026). ${ad?ad+n+' ':''}${D}. ${g} tarihinde ${u} adresinden erişildi.`],
['APA 7, metin içi','(Yanık, 2026)'],
['Chicago, kaynakça',`Yanık, Musa, haz. ${ad?`“${ad}${n}” `:''}${D}. Erişim ${g}. ${u}.`],
['MLA 9, kaynakça',`${ad?`“${ad}${n}” `:''}${D}, hazırlayan Musa Yanık, 2026, ${u}. Erişim ${g}.`]]};
function atif(id){const r=id&&R[id];if(id&&!r)return yok();const A=ATIF(r?r.ad:'',r?'#m-'+id:'');
  main.innerHTML=`<section class="band rec"><div>${head('Kaynak gösterme','Bu siteden yararlanırken kaynak gösterilmesi gerekir. Bu, aynen alıntılar için de kendi cümlelerinizle aktardığınız bilgiler için de geçerlidir.')}
<h2>${r?`“${esc(r.ad)}” maddesi için`:'Sitenin bütünü için'}</h2>${r?'':'<p>Belirli bir maddeden yararlandıysanız o maddeyi kaynak gösterin: Madde sayfasındaki “Bu maddeyi kaynak göster” düğmesi bu örnekleri maddeye göre doldurur.</p>'}
${A.map(([t,s],i)=>`<div class="atf"><h3>${t}</h3><p>${esc(s).replace('Din Felsefesi Rehberi','<i>Din Felsefesi Rehberi</i>')}</p><button class="btn" data-c="${i}" aria-label="${t}: kopyala">Kopyala</button></div>`).join('')}
<p class="mut" style="margin-top:16px">Erişim tarihi bugüne göre yazılır. Kurumunuzun ya da derginizin yazım kılavuzu farklıysa ona uyun.${SITE?'':' [sitenin adresi] yerine sayfanın adresini yazın.'}</p>${r?`<a class="btn" style="margin-top:18px" href="#m-${id}">Maddeye dön</a>`:''}</div>
<div><h2 style="margin-top:0">Neye dikkat etmeli?</h2>
<div class="rel"><b>Aynen alıntı</b><p>Metni tırnak içine alın ve maddenin adını verin.</p></div>
<div class="rel"><b>Kendi cümlenizle aktarma</b><p>Tırnak gerekmez, kaynak yine gerekir.</p></div>
<div class="rel"><b>Bir düşünürün görüşü</b><p>Rehber ikincil kaynaktır. Görüşü asıl eserden okuyup o esere atıf yapın. Rehberden de yararlandıysanız onu ayrıca belirtin.</p></div>
<div class="rel"><b>Ders, sunum ve sosyal medya</b><p>“Musa Yanık, Din Felsefesi Rehberi” yazıp sitenin bağlantısını verin.</p></div>
<div class="rel"><b>Uzun alıntı ve yeniden yayım</b><p>Bir maddenin bütününü yayımlamadan önce izin isteyin: <a href="mailto:musayanik52@gmail.com">musayanik52@gmail.com</a></p></div></div></section>`;
  $$('[data-c]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(A[b.dataset.c][1]);b.textContent='Kopyalandı'}catch{b.textContent='Kopyalanamadı'}});
}
let netObs;
function ag(id){
  id=id||'imkan';const r=R[id];if(!r)return yok();let f='',sel=r.e[0];
  main.innerHTML=`<section class="band">${head('Bağ ağı','Bir madde seçin. Kimlerin ona yöneldiği solda, onun neye yöneldiği sağda görünür. Bağın gerekçesi altta açılır.')}
<label style="max-width:440px;margin-top:18px">Ortadaki madde<select id="mc">${opts(id)}</select></label><div class="row chips" id="chips"></div><div id="net"></div><div id="why" aria-live="polite"></div></section>`;
  $('#mc').onchange=e=>location.hash='ag-'+e.target.value;
  const net=$('#net'),ks=[...new Set(r.e.map(e=>e.k))];
  const lines=()=>{const svg=$('svg',net);if(!svg)return;const B=net.getBoundingClientRect(),c=$('.ctr',net).getBoundingClientRect(),nar=matchMedia('(max-width:640px)').matches;
    svg.innerHTML=$$('.n',net).map(b=>{const q=b.getBoundingClientRect(),inn=b.dataset.d=='i',y=q.top+q.height/2-B.top,on=b.getAttribute('aria-pressed')=='true';let d,ar;
      if(nar){const cy=(inn?c.top:c.bottom)-B.top,x=14;d=inn?`M${q.left-B.left} ${y}H${x}V${cy}`:`M${x} ${cy}V${y}H${q.left-B.left}`;ar=inn?[x,cy,90]:[q.left-B.left,y,0]}
      else{const x1=inn?q.right-B.left:c.right-B.left,x2=inn?c.left-B.left:q.left-B.left,cy=c.top+c.height/2-B.top,ya=inn?y:cy,yb=inn?cy:y,m=(x1+x2)/2;d=`M${x1} ${ya}C${m} ${ya} ${m} ${yb} ${x2} ${yb}`;ar=[x2,yb,0]}
      return`<g class="k-${b.dataset.k}" style="color:var(--c)"><path d="${d}" fill="none" stroke="currentColor" stroke-width="${on?3.5:1.6}"/><path transform="translate(${ar[0]} ${ar[1]}) rotate(${ar[2]})" d="M0 0l-10-5v10z" fill="currentColor"/></g>`}).join('')};
  const draw=()=>{const l=r.e.filter(e=>!f||e.k==f);if(!l.includes(sel))sel=l[0];
    $('#chips').innerHTML=`<button data-k="" aria-pressed="${!f}" style="--c:var(--blue)">Hepsi (${r.e.length})</button>`+ks.map(k=>`<button class="k-${k}" data-k="${k}" aria-pressed="${f==k}">${REL[k][2]} (${r.e.filter(e=>e.k==k).length})</button>`).join('');
    const nd=(e,o)=>`<button class="n k-${e.k}" data-k="${e.k}" data-d="${o?'o':'i'}" data-i="${r.e.indexOf(e)}" aria-pressed="${e==sel}">${esc(R[o?e.b:e.a].ad)}</button>`;
    net.innerHTML=`<svg aria-hidden="true"></svg><div class="col">${l.filter(e=>e.b==id).map(e=>nd(e,0)).join('')}</div><div class="ctr"><div>${TUR[r.t][0]}</div><h2>${esc(r.ad)}</h2><a href="#m-${id}">Maddeyi oku</a></div><div class="col">${l.filter(e=>e.a==id).map(e=>nd(e,1)).join('')}</div>`;
    lines();why()};
  const why=()=>{const e=sel,o=e.a==id,x=R[o?e.b:e.a],w=$('#why');w.className='k-'+e.k;w.innerHTML=`<p><b>${esc(R[e.a].ad)}</b> → <span class="tag">${REL[e.k][0].toLocaleLowerCase('tr')}</span> → <b>${esc(R[e.b].ad)}</b></p><p>${esc(e.w)}</p><p class="mut" style="margin-top:6px">${esc(x.oz)}</p><div class="row" style="margin-top:12px"><a class="btn main" href="#ag-${x.id}">Ortaya al</a><a class="btn" href="#m-${x.id}">Maddeyi oku</a></div>`};
  $('#chips').onclick=e=>{const b=e.target.closest('button');if(b){f=b.dataset.k;draw();$(`#chips [data-k="${f}"]`).focus()}};
  net.onclick=e=>{const b=e.target.closest('.n');if(!b)return;sel=r.e[b.dataset.i];$$('.n',net).forEach(x=>x.setAttribute('aria-pressed',x==b));lines();why()};
  draw();netObs?.disconnect();netObs=new ResizeObserver(lines);netObs.observe(net);
}
const HM={oncul:['Öncüle itiraz (men‘)',''],ornek:['Akıl yürütmeye itiraz (nakz)','Aynı yol yanlış sonuca götürür mü?'],karsi:['Karşı argüman (muâraza)','Zıt sonucu destekle']};
const MZ=Object.fromEntries(Object.entries(TARTISMA).map(([k,v])=>[k,L(v).map(([t,n,s,a,c,b])=>({t,n:+n,s,a,c,b}))]));
function mzTable(box,id,ev){
  let cur=null;const r=R[id],M=MZ[id],say={};
  const draw=()=>{const h=cur===null?null:M[cur],n=Object.keys(say).length,ik=Object.values(say).filter(x=>x>0).length;
    box.innerHTML=`${ev?`<h2>Argüman masada, sıra sizde</h2><p class="mut" style="margin:8px 0 18px">${esc(r.ad)}: İtiraz etmek istediğiniz öncülü ya da başka bir itiraz yolunu seçin.</p>`:''}
<div class="mz"><div><p class="rol">Savunulan: ${lk(r)}</p><ol class="prem">${r.on.map((p,i)=>{const k=M.findIndex(m=>m.n==i+1);return`<li${h&&h.n==i+1?' class="hit"':''}>${esc(p)}${k<0?'':`<button class="men" data-i="${k}" aria-pressed="${cur===k}" aria-label="${i+1}. öncüle itiraz et">İtiraz et</button>`}</li>`}).join('')}</ol>
<div class="row" style="margin-top:14px">${M.map((m,i)=>m.t=='oncul'?'':`<button data-i="${i}" aria-pressed="${cur===i}">${HM[m.t][0]}</button>`).join('')}</div></div>
<div aria-live="polite">${h?`<p class="rol">${h.n?h.n+'. öncüle itiraz (men‘)':HM[h.t][0]}</p>${ITIRAZ[id]?.[cur]?prem(ITIRAZ[id][cur].split('//'),'kc'):''}<p class="rol" style="margin-top:16px">Açıklaması</p><blockquote class="it1">${esc(h.s)}</blockquote><p class="dy">Dayanak: ${lk(R[h.a])}</p><p class="rol" style="margin-top:20px">Savunanın cevabı</p><blockquote class="cv">${esc(h.c)}</blockquote><p class="dy">Dayanak: ${lk(R[h.b])}</p>
<p style="margin-top:20px"><b>Cevap itirazı karşıladı mı?</b></p><div class="row" style="margin-top:8px"><button data-y="1" aria-pressed="${say[cur]>0}">Karşıladı</button><button data-y="-1" aria-pressed="${say[cur]<0}">Karşılamadı</button></div>`:`<p class="rol">Sıra sizde</p><p class="soz" style="font-size:26px">Hangi öncülü kabul etmiyorsunuz?</p><p class="mut" style="margin-top:10px">Bir öncüle karşı çıkabilir (men‘), aynı akıl yürütmenin başka bir durumda yanlış sonuç verdiğini gösterebilir (nakz) ya da zıt sonucu destekleyen bir argüman sunabilirsiniz (muâraza).</p>`}
${n?`<p class="son">${n} itirazı tartıştınız. ${ik} cevabı yeterli, ${n-ik} cevabı yetersiz buldunuz. ${n<M.length?`${M.length-n} itiraz daha var.`:n==ik?'Değerlendirmenize göre argüman bu itirazların hepsine dayandı.':ik==0?'Değerlendirmenize göre argüman bu itirazlar karşısında savunulamadı.':'Argüman ayakta, ama zayıf noktaları var. Şimdi yetersiz bulduğunuz cevabı kendiniz kurmayı deneyin.'}</p>`:''}${ev?'<p style="margin-top:18px"><a href="#tartisma">Bütün tartışmalar</a></p>':''}</div></div>`};
  box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.i)cur=+d.i;else say[cur]=+d.y;draw();box.querySelector(d.i?`[data-i="${d.i}"]`:`[data-y="${d.y}"]`)?.focus({preventScroll:true});if(d.i&&innerWidth<860)box.querySelector('[aria-live]').scrollIntoView({block:'start'})};draw();
}
const ikiHtml=n=>`<div class="iki">${[['lehte','Tanrı vardır'],['aleyhte','Tanrı yoktur']].map(([k,t])=>`<div class="${k}"><h3>${t}</h3><p class="mut">${YON[k].length} argüman</p><ul>${(n?[...YON[k]].filter(i=>MZ[i]).slice(0,n):YON[k]).map(i=>`<li>${lk(R[i])}${n?'':`<p>${esc(R[i].oz)}</p><details class="onc"><summary>Öncülleri gör</summary>${prem(R[i].on,'kc')}</details>${BC[i]?`<p class="mut">Filozoflar: ${BC[i].map(b=>esc(b.f)).join(', ')}</p>`:''}`}${!n&&MZ[i]?`<a class="tt" href="#tartisma-${i}">Tartış</a>`:''}</li>`).join('')}</ul></div>`).join('')}</div>`;
function ikiyon(){main.innerHTML=`<section class="band">${head('İki yön','Teizmin ve ateizmin argümanları yan yana, aynı açıklıkta ve aynı ciddiyetle. Argüman sayısının eşit olması, iki tarafın eşit güçte olduğu anlamına gelmez. Önemli olan öncüllerdir.')}${ikiHtml()}<p class="mut" style="margin-top:26px">Her argümanın itirazları kendi maddesinde bulunur. İki görüşün bütün olarak karşılaştırılması için <a href="#m-s-iki-gorus">Teizm ile natüralizm nasıl karşılaştırılır?</a> maddesine bakın.</p></section>`}
function tartisma(id){
  id=id||S.mz;if(!MZ[id])return yok();S.mz=id;
  main.innerHTML=`<section class="band">${head('Tartışma','Bir argüman seçin, zayıf bulduğunuz yere itiraz edin, savunanın cevabını değerlendirin.')}<label style="max-width:440px;margin:20px 0 26px">Tartışılan argüman<select id="ms">${[['Tanrı’nın varlığı lehine',k=>YON.lehte.includes(k)],['Tanrı’nın varlığı aleyhine',k=>YON.aleyhte.includes(k)],['Diğer',k=>!YON.lehte.includes(k)&&!YON.aleyhte.includes(k)]].map(([l,f])=>`<optgroup label="${l}">${Object.keys(MZ).filter(f).map(k=>`<option value="${k}"${k==id?' selected':''}>${esc(R[k].ad)}</option>`).join('')}</optgroup>`).join('')}</select></label><div id="mz"></div></section>`;
  $('#ms').onchange=e=>location.hash='tartisma-'+e.target.value;mzTable($('#mz'),id);
}
const TZ=L(TERAZI),LR={'-3':20,'-2':5,'-1':2,'0':1,'1':2,'2':5,'3':20},SOZ={'-3':'Teizmin aleyhine, çok güçlü','-2':'Teizmin aleyhine, belirgin','-1':'Teizmin aleyhine, hafif','0':'Bir şey değiştirmez','1':'Teizmin lehine, hafif','2':'Teizmin lehine, belirgin','3':'Teizmin lehine, çok güçlü'};
function terazi(){
  main.innerHTML=`<section class="band">${head('Argüman terazisi','Her olgu için tek soru: Teizm doğruysa mı daha beklenir, natüralizm doğruysa mı? Sürgüler örnek bir denge ile açılır. Kendi yargınızı siz koyun.')}
<div class="tz"><div><label>Başlangıç yargınız: teizm <output id="po"></output><input id="tz-p" type="range" min="1" max="99" value="${S.pr}"></label>${TZ.map(([id,t],i)=>`<div class="tr"><label for="tz-${i}">${esc(t)}</label><input id="tz-${i}" type="range" min="-3" max="3" step="1" value="${S.w[id]||0}" data-id="${id}"><div class="al"><output></output>${lk(R[id])}</div></div>`).join('')}<div class="row" style="margin-top:20px"><button id="tz-0">Hepsini sıfırla</button></div></div>
<div class="sonuc"><svg viewBox="0 0 320 210" role="img" aria-label="Terazi"><path d="M160 34V180M112 184H208" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><g id="kol"><path d="M40 40H280" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><g id="k1"><path d="M40 40L14 112M40 40L66 112" stroke="currentColor" stroke-width="1.6"/><path d="M8 112H72A32 22 0 0 1 8 112Z" fill="#5fd6d0"/></g><g id="k2"><path d="M280 40L254 112M280 40L306 112" stroke="currentColor" stroke-width="1.6"/><path d="M248 112H312A32 22 0 0 1 248 112Z" fill="#ff9d90"/></g></g><circle cx="160" cy="38" r="9" fill="currentColor"/><text x="40" y="206" text-anchor="middle">Teizm</text><text x="280" y="206" text-anchor="middle">Natüralizm</text></svg><p class="big" id="pp" aria-live="polite"></p><p id="pa"></p></div></div>
<h2 style="margin-top:40px">Teraziye ne kadar güvenmeli?</h2><p style="margin-top:10px">Hesap Bayes kuralına dayanır: hafif 2’ye 1, belirgin 5’e 1, çok güçlü 20’ye 1 sayılır. Bu oranlar ölçüm değil, kolaylık için seçilmiş değerlerdir. Olgular birbirinden bağımsız varsayılır. Oysa örneğin acı ile gizlilik birbirine bağlı olabilir. Sonuç Tanrı’nın var olma olasılığı değil, kendi yargılarınızın birbirine ne dayattığıdır. Yöntemin savunusu için <a href="#m-kumulatif">kümülatif argüman</a>, başlangıç yargısı tartışması için <a href="#m-dusuk-olasilik">düşük ön olasılık argümanı</a> maddesine bakın.</p></section>`;
  const go=()=>{S.pr=+$('#tz-p').value;$('#po').textContent='%'+S.pr;let o=S.pr/(100-S.pr),n=0,a=0;$$('[data-id]').forEach(x=>{const v=+x.value;S.w[x.dataset.id]=v;o*=v<0?1/LR[v]:LR[v];v>0?n++:v<0&&a++;x.parentNode.querySelector('output').textContent=SOZ[v]});
    const q=o/(1+o),y=q*100,t=y>99.9?'%99,9’un üstü':y<.1?'%0,1’in altı':'%'+(y>99||y<1?y.toFixed(1).replace('.',','):Math.round(y)),g=-(q-.5)*36;$('#pp').textContent=t;$('#pa').textContent=`Teizm ${t}, natüralizm ${100*(1-q)>99.9?'%99,9’un üstü':100*(1-q)<.1?'%0,1’in altı':'%'+(y>99||y<1?(100-y).toFixed(1).replace('.',','):100-Math.round(y))}. ${n} olguyu teizmin, ${a} olguyu natüralizmin lehine saydınız.`;
    $('#kol').setAttribute('transform',`rotate(${g} 160 40)`);$('#k1').setAttribute('transform',`rotate(${-g} 40 40)`);$('#k2').setAttribute('transform',`rotate(${-g} 280 40)`)};
  $$('input[type=range]',main).forEach(x=>x.oninput=go);$('#tz-0').onclick=()=>{$('#tz-p').value=50;$$('[data-id]').forEach(x=>x.value=0);go()};go();
}
const SECENEK=[[1,'Katılıyorum'],[-1,'Katılmıyorum'],[0,'Kararsızım']];
const gerHtml=(L,c)=>L.filter(x=>Object.entries(x[0]).every(([k,v])=>c[k]===v)).map(x=>`<div class="ger"><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p><p class="dy">Düşünmek için: ${x[3].map(k=>lk(R[k])).join(', ')}</p></div>`);
function ayna(id){
  if(!id){main.innerHTML=`<section class="band">${head('Tutarlılık aynası','Görüşlerinizin birbirini taşıyıp taşımadığını ve hangi yaklaşımlara yakın durduğunu sınayın. Testler sizi yargılamaz, doğru cevabı da söylemez.')}<p class="mut" style="margin-top:10px">Cevaplarınız saklanmaz ve hiçbir yere gönderilmez. Sayfadan ayrılınca silinir.</p>
<div class="one"><h2><a href="#ayna-tutarlilik">Genel tutarlılık testi</a></h2><p>Tanrı, özgürlük, delil, ahlak ve ölüm hakkında birlikte taşıdığınız görüşler birbirini zorluyor mu?</p><p class="mut">${AYNA.length} önerme, ${GERILIM.length} olası gerilim</p></div>
<h2 style="margin-top:34px">Yaklaşım testleri</h2><div class="grid">${TESTLER.map(t=>`<article class="it"><h3><a href="#ayna-${t.id}">${esc(t.ad)}</a></h3><p>${esc(t.soz)}</p><p><small>${Object.keys(t.on).length} önerme, ${t.yak.length} yaklaşım</small></p></article>`).join('')}</div></section>`;return}
  const T=TESTLER.find(t=>t.id==id);if(!T&&id!='tutarlilik')return yok();
  const on=T?Object.entries(T.on):AYNA,GL=T?T.ger:GERILIM,c={},ad=T?T.ad:'Genel tutarlılık testi',i=TESTLER.indexOf(T),son=TESTLER[i+1];
  main.innerHTML=`<section class="band"><p><a href="#ayna">Bütün testler</a></p>${head(esc(ad),T?esc(T.yon):'Önermelere katılıp katılmadığınızı işaretleyin. Test, birlikte taşıdığınız görüşler arasındaki gerilimleri gösterir.')}<p class="mut" style="margin-top:10px">Cevaplarınız saklanmaz ve hiçbir yere gönderilmez. Sayfadan ayrılınca silinir.</p><div class="ay"><div>${on.map(([k,t])=>`<fieldset><legend>${esc(t)}</legend><div class="row">${SECENEK.map(([v,l])=>`<button data-k="${k}" data-v="${v}" aria-pressed="false">${l}</button>`).join('')}</div></fieldset>`).join('')}<div class="row"><button class="btn" id="yb">Cevapları temizle</button>${son?`<a class="btn" href="#ayna-${son.id}">Sonraki test: ${esc(son.ad)}</a>`:''}</div></div><div class="yan" id="ys"></div></div></section>`;
  const neden=(w,s)=>Object.entries(w).filter(([k,v])=>c[k]&&Math.sign(c[k]*v)==s).map(([k])=>`<li>${esc(T.on[k])} <span class="mut">${c[k]>0?'(katılıyorsunuz)':'(katılmıyorsunuz)'}</span></li>`).join('');
  const yakin=()=>T.yak.map(([m,a,w,o])=>{const K=Object.entries(w),t=K.reduce((s,[,v])=>s+Math.abs(v),0),y=K.filter(([k])=>k in c),b=y.reduce((s,[,v])=>s+Math.abs(v),0);return{m,a,w,o:o||R[m].oz,cek:K.some(([k,v])=>v==2&&c[k]==1),ok:b*2>t,p:b?y.reduce((s,[k,v])=>s+c[k]*v,0)/b:0}}).filter(x=>x.ok).sort((a,b)=>b.p-a.p);
  const go=()=>{const n=Object.keys(c).length,bit=n==on.length,g=gerHtml(GL,c),yeter=n>=Math.ceil(on.length/2);let y='';
    if(T){const L=yeter?yakin():[],Y=L.filter(x=>x.p>=.5&&x.cek),O=L.filter(x=>x.p>0&&!Y.includes(x)),U=L.filter(x=>x.p<=0),satir=x=>`<li>${lk(R[x.m]).replace(/>[^<]*</,'>'+esc(x.a)+'<')}</li>`;
      y=!yeter?`<h2>Yakın durduğunuz yaklaşımlar</h2><p class="mut" style="margin-top:6px">Sonuç için en az ${Math.ceil(on.length/2)} önermeyi cevaplayın.</p>`
      :`<h2>${Y.length?'Yakın durduğunuz yaklaşımlar':'Belirgin bir yakınlık çıkmadı'}</h2>${Y.map(x=>{const art=neden(x.w,1),ek=neden(x.w,-1);return`<div class="ykn"><h3>${lk(R[x.m]).replace(/>[^<]*</,'>'+esc(x.a)+'<')}</h3><div class="olc" aria-hidden="true"><i style="width:${Math.round(x.p*100)}%"></i></div><p><b>${x.p>=.85?'Çok yakın':'Yakın'}.</b> ${esc(x.o)}</p><details><summary>Hangi cevaplardan?</summary><ul>${art}</ul>${ek?`<p>Uzaklaştıran cevaplar:</p><ul>${ek}</ul>`:''}</details></div>`}).join('')}${O.length?`<h3 class="ara">Kısmen uyuşan</h3><ul class="dz">${O.map(satir).join('')}</ul>`:''}${U.length?`<h3 class="ara">Uzak kalan ya da belirsiz</h3><ul class="dz">${U.map(satir).join('')}</ul>`:''}<p class="mut" style="margin-top:12px">Yaklaşımlar birbirini her zaman dışlamaz. Birkaçına birden yakın olabilirsiniz. Önermelerin ağırlıkları bu sitenin tercihidir, bilimsel bir ölçek değildir.</p>`}
    const acik=[...document.querySelectorAll('#ys details')].map(d=>d.open&&d.closest('.ykn').querySelector('a').textContent);
    $('#ys').innerHTML=`<p class="mut" role="status">${n} / ${on.length} önerme cevaplandı.${g.length?` ${g.length} gerilim var.`:''}</p>${y}<h2${T?' style="margin-top:26px"':''}>${g.length?g.length+' gerilim noktası':bit?'Belirgin bir gerilim çıkmadı':'Henüz gerilim yok'}</h2>${bit&&!g.length?'<p class="mut" style="margin-top:6px">Bu, görüşlerinizin doğru olduğunu değil, buradaki ölçülerle birbirini zorlamadığını gösterir.</p>':''}${g.join('')}`;
    $$('#ys details').forEach(d=>{if(acik.includes(d.closest('.ykn').querySelector('a').textContent))d.open=true})};
  main.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='yb'){for(const k in c)delete c[k];$$('[data-v]').forEach(x=>x.setAttribute('aria-pressed',false));scrollTo(0,0);return go()}if(!b.dataset.v)return;c[b.dataset.k]=+b.dataset.v;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x==b));go()};go();
}
function kopruler(){
  main.innerHTML=`<section class="band">${head('Köprüler','Hint, Yunan, İslam, Hristiyan ve çağdaş düşünceden iki yaklaşım aynı soruda karşılaşıyor. Nerede buluştuklarına ve nerede ayrıldıklarına bakın.')}${L(KOPRULER).map(([a,b,s,n,f])=>`<article class="kp"><h2>${esc(s)}</h2><div class="uc"><h3>${lk(R[a])}</h3><svg viewBox="0 0 120 34" aria-hidden="true"><path d="M2 32Q60 -18 118 32M2 32H118M31 32V14M60 32V7M89 32V14" fill="none" stroke="currentColor" stroke-width="2.5"/></svg><h3>${lk(R[b])}</h3></div><div class="bf"><p><b>Buluştukları yer.</b> ${esc(n)}</p><p><b>Ayrıldıkları yer.</b> ${esc(f)}</p></div></article>`).join('')}</section>`;
}
function cizelge(){
  const Y=new Date().getFullYear(),P=KAY.filter(r=>r.t=='F'&&r.id!='taslaman-f').map(r=>{const o=r.org,mo=/MÖ/.test(o),n=(o.match(/\d+/g)||[]).map(Number);let a,b;if(/doğumlu/.test(o)){a=n[0];b=Y}else if(/^ö/.test(o)){b=n[0];a=b-60}else{a=n[0];b=n[1]}if(mo){a=-a;b=-b}return{r,a,b,y:/^ö/.test(o)}}).filter(p=>Number.isFinite(p.a)&&Number.isFinite(p.b));
  const cen=p=>Math.floor(((p.a+Math.min(p.b,p.a+80))/2)/100),cs=[...new Set(P.map(cen))].sort((x,y)=>x-y);
  main.innerHTML=`<section class="band">${head('Eşzamanlı çizelge','Bir düşünüre dokunun. Hayatı onunkiyle kesişenler işaretlenir. Aynı çağda yaşamak, birbirini okumuş olmak demek değildir.')}<p id="cz" class="son" aria-live="polite"></p><div class="cz">${cs.map(c=>{const l=P.filter(p=>cen(p)==c).sort((x,y)=>x.a-y.a),k=`<div class="ch">${l.map(p=>`<button data-p="${p.r.id}" aria-pressed="false">${esc(p.r.ad)}<small>${esc(p.r.org)}</small></button>`).join('')}</div>`;return`<div class="yy">${c<0?'MÖ '+(-c)+'.':(c+1)+'.'} yy</div>${k}`}).join('')}</div><p class="mut" style="margin-top:20px">Çizelge sitedeki bütün düşünürleri içermez. Doğum yılı doğrulanmamış çağdaş filozoflar da burada yer almaz. Düşünürler hayatlarının orta noktasına göre yüzyıllara yerleştirildi. Doğum yılı bilinmeyenlerde ölümden altmış yıl öncesi varsayıldı.</p></section>`;
  const sec=id=>{const p=P.find(x=>x.r.id==id),es=P.filter(x=>x!=p&&x.a<=p.b&&x.b>=p.a);$$('[data-p]').forEach(b=>{const x=P.find(q=>q.r.id==b.dataset.p);b.setAttribute('aria-pressed',x==p);b.classList.toggle('es',es.includes(x))});$('#cz').innerHTML=`${lk(p.r)} ile hayatı kesişenler: ${es.map(x=>lk(x.r)).join(', ')||'çizelgede yok'}.`};
  $('.cz').onclick=e=>{const b=e.target.closest('[data-p]');if(b)sec(b.dataset.p)};sec('kant');
}
function okumalar(){main.innerHTML=`<section class="band">${head('Okuma dizileri','Tek başına ya da derste, sırayla okunup tartışılacak maddeler.')}<div class="grid">${ROTA.map(r=>`<article class="it"><h3><a href="#okuma-${r.id}">${esc(r.ad)}</a></h3><p>${esc(r.s)}</p><p><small>${r.st.length} okuma</small></p></article>`).join('')}</div></section>`}
function okuma(id){const r=ROTA.find(x=>x.id==id);if(!r)return yok();
  main.innerHTML=`<section class="band">${head(esc(r.ad),esc(r.s))}<div style="margin-top:30px">${r.st.map(([k,n],i)=>`<div class="st"><i></i><div><h3>${lk(R[k])}</h3><p><b>${esc(n)}</b></p></div><div class="ln"${i==r.st.length-1?' style="visibility:hidden"':''}></div><div class="e"><p>${esc(R[k].oz)}</p></div></div>`).join('')}</div><a class="btn" href="#okumalar">Bütün okumalar</a></section>`}
function kaynaklar(){
  main.innerHTML=`<section class="band">${head('Kaynaklar','Yıllar, aksi belirtilmedikçe özgün eserin ilk yayımına ya da yazımına aittir.')}<p style="margin-top:14px"><a class="btn" href="#turkce">Türkçe literatür (${TR.length} eser)</a></p><label style="max-width:480px;margin:20px 0">Kaynaklarda ara<input id="sq" type="search" value="${esc(S.sq)}" placeholder="Yazar ya da eser"></label><label style="max-width:480px;margin-bottom:16px">Künye durumu<select id="sd"><option value="">Hepsi</option><option value="1">Karşılaştırılanlar</option><option value="0">Henüz karşılaştırılmayanlar</option></select></label><p id="sc" class="mut" role="status"></p><div id="sl"></div></section>`;
  const go=()=>{S.sq=$('#sq').value;S.sd=$('#sd').value;const w=fold(S.sq),l=SRC.filter(s=>fold(s.y+' '+s.e+' '+s.yil).includes(w)&&(!S.sd||DN.has(s.id)==(S.sd=='1'))).sort((a,b)=>a.y.localeCompare(b.y,'tr')||a.yil.localeCompare(b.yil));$('#sc').textContent=l.length+' kaynak';$('#sl').innerHTML=l.map(s=>`${kaynak(s).replace(/<\/div>$/,'')}<br>Geçtiği maddeler: ${KAY.filter(r=>r.src.includes(s.id)).map(lk).join(', ')}</div>`).join('')};
  $('#sd').value=S.sd;$('#sq').oninput=$('#sd').onchange=go;go();
}
function turkce(){const K=[...new Set(TR.map(t=>t.konu))].sort((a,b)=>a=='Genel'?-1:b=='Genel'?1:a.localeCompare(b,'tr'));
  main.innerHTML=`<section class="band">${head('Türkçe literatür','Türkiye’den felsefecilerin çalışmaları ve Türkçeye çevrilmiş temel metinler, konularına göre.')}<p style="margin-top:12px">DergiPark, PhilPapers ve Öncül Analitik Felsefe Dergisi başta olmak üzere çevrimiçi kaynaklar tarandı. Doğrudan bağlantısı bulunmayan eserler için arama bağlantısı verildi. Liste eksiksiz değildir.</p><div class="row" style="margin-top:16px">${K.map((k,i)=>`<button class="btn" data-git="tk${i}">${esc(k)}</button>`).join('')}</div>${K.map((k,i)=>`<h2 id="tk${i}" tabindex="-1" style="margin-top:38px">${esc(k)}</h2>${TR.filter(t=>t.konu==k).sort((a,b)=>a.y.localeCompare(b.y,'tr')).map(t=>kaynak(t).replace(/<\/div>$/,'')+`<br>Maddeler: ${t.m.map(x=>lk(R[x])).join(', ')}</div>`).join('')}`).join('')}</section>`;
  main.onclick=e=>{const b=e.target.closest('[data-git]');if(b){const x=$('#'+b.dataset.git);x.scrollIntoView({block:'start'});x.focus({preventScroll:true})}}}
function terimler(){
  main.innerHTML=`<section class="band">${head('Terimler','Rehberde tercih edilen karşılıklar ve Türkçe literatürdeki diğer kullanımlar. Diğer kullanımlarla yapılan aramalar da aynı maddeye ulaşır.')}<label style="max-width:480px;margin:20px 0">Terimlerde ara<input id="tq" type="search" value="${esc(S.tq)}" placeholder="Türkçe ya da İngilizce"></label><p id="tc" class="mut" role="status"></p><table class="stack ter"><thead><tr><th>Tercih edilen</th><th>Diğer kullanımlar</th><th>İngilizce</th><th>Görüldüğü çalışma</th></tr></thead><tbody id="tl"></tbody></table><p class="mut" style="margin-top:18px">“Editoryal tercih” yazan satırlarda karşılık, taranan çalışmalarda ayrıca aranıp doğrulanmadı.</p></section>`;
  const go=()=>{S.tq=$('#tq').value;const w=fold(S.tq),l=TER.filter(t=>fold(t.ad+' '+t.dg+' '+t.en).includes(w)).sort(cmp);$('#tc').textContent=l.length+' terim';$('#tl').innerHTML=l.map(t=>`<tr><td data-l="Tercih edilen"><a href="#m-${t.id}"><b>${esc(t.ad)}</b></a></td><td data-l="Diğer">${esc(t.dg)}</td><td data-l="İngilizce" lang="en">${esc(t.en)}</td><td data-l="Çalışma">${t.url?`<a href="${esc(t.url)}">${esc(new URL(t.url).hostname.replace('www.',''))}</a>`:'Editoryal tercih'}</td></tr>`).join('')};
  $('#tq').oninput=go;go();
}
function kunye(){
  main.innerHTML=`<section class="band rec"><div>${head('Künye ve yöntem')}
<p class="lead" style="margin-top:16px"><b>Hazırlayan:</b> Musa Yanık</p>
<p style="margin-top:10px">Kişisel site: <a href="https://musayanikcom.wordpress.com">musayanikcom.wordpress.com</a><br>E-posta: <a href="mailto:musayanik52@gmail.com">musayanik52@gmail.com</a></p>
<p style="margin-top:10px">Düzeltme ve önerilerinizi bu adrese yazabilirsiniz.</p>
<h2>Kaynak gösterme</h2><p>Rehberdeki metinleri, argüman çözümlemelerini ya da tartışmaları ödevde, tezde, makalede, derste veya internette kullanırken kaynak gösterilmesi gerekir. <a href="#atif">Nasıl kaynak gösterilir?</a></p>
<h2>Bu rehber neyi dener?</h2><p>Din felsefesi çoğu kez görüşlerin listesi olarak öğretilir. Burada tartışmanın kendisi öne alınır: Argüman hangi öncülden sarsılır, itiraza ne cevap verilir, verilen cevap yeni bir soru açar mı?</p>
<h2>Tartışmalar nasıl kuruldu?</h2><p>Her argüman öncüllerine ayrıldı. Okur üç yoldan itiraz edebilir: bir öncüle karşı çıkarak (men‘), aynı akıl yürütmenin başka bir yerde yanlış sonuca götürdüğünü göstererek (nakz) ya da zıt sonucu destekleyen bir argüman sunarak (muâraza). Parantez içindekiler, İslam düşüncesindeki tartışma yönteminin (<a href="https://islamansiklopedisi.org.tr/munazara">münazara</a>) terimleridir. Çağdaş itirazların bu başlıklara yerleştirilmesi rehberin yorumudur. İtirazlar ve cevaplar literatürdeki tartışmaların kısaltılmış ifadeleridir. Kimsenin sözünden alıntı değildir.</p>
<h2>Argümanlar nasıl yazıldı?</h2><p>Argümanlar, itirazlar, görüşler ve problemler öncül ve sonuç biçiminde verildi. Bu sıralama, okumayı kolaylaştırmak için yapılmış sade bir yeniden kurmadır. Türkçe eserlerin tanıtımları özetlerine, başlıklarına ve künyelerine dayanır. Bir filozofun adını taşıyan biçimlerde de onun kendi cümleleri değil, akıl yürütmesinin özeti bulunur. Sembollerle gösterilen argümanların her satırında Türkçe okunuşu da vardır.</p>
<h2>Çekirdek maddeler ve atıflar</h2><p>${Object.keys(UZ).length} temel madde daha ayrıntılı yazıldı. Hepsi aynı düzeni izler: tarihçe, öncüllerin savunusu, itirazlar ve cevaplar, tartışmanın düğümü, bugünkü durum ve okuma önerisi. Metin içindeki atıflarda eserin bölümü ya da paragrafı verilir. Sayfa aralığı görülen yerlerde aralık, makalenin bütününü gösterir. Yalnız yazar ve yıl verilen atıflar eserin geneline yöneliktir. SEP, Stanford Encyclopedia of Philosophy, IEP ise Internet Encyclopedia of Philosophy demektir. Bir uzmanın okuyup onayladığı maddelerde uzmanın adı yazılır.</p>
<h2>Nereye kadar güvenilir?</h2><p>${SRC.length} kaynağın ${DN.size} tanesinde yazar, başlık ve yıl, çevrimiçi bir katalog ya da bibliyografyada arandı ve ✓ ile işaretlendi. ${KAY.length} maddenin ${Object.keys(MT).length} tanesi çoğunlukla SEP (Stanford Encyclopedia of Philosophy) ve TDV (TDV İslâm Ansiklopedisi) maddeleriyle karşılaştırıldı. Bunların ${Object.values(MT).filter(m=>m[1]=='t').length} tanesinde başlıca iddialar bulundu. Sonuç, maddenin altında yazılıdır. Bir düşünürün görüşünü aktaracaksanız özgün esere de bakın.</p>
<p style="margin-top:12px">Ağırlık İslam ve Batı düşüncesindedir. Hint, Çin, Yahudi ve Afrika gelenekleri eksiktir. Terim tercihleri <a href="#terimler">Terimler</a> sayfasında gerekçelendirilir.</p>
<h2>Hangi taraftan?</h2><p>Rehber teistlere de ateistlere ve agnostiklere de yöneliktir. Bir inancı ya da inançsızlığı savunmaz. İki tarafın argümanları en güçlü biçimleriyle ve cevaplarıyla birlikte verilir. Tartışmalarda son söz okura bırakılır. Terazi ve ayna da bir hüküm vermez, yalnız verdiğiniz cevapların sonuçlarını gösterir. Aynadaki cevaplarınız saklanmaz ve gönderilmez.</p></div>
<div><h2 style="margin-top:0">Bağların dili</h2>${[['sv','Düşünür, görüşü ya da argümanı ortaya atar veya geliştirir.'],['ds','Karşısındakini güçlendirir.'],['it','Karşısındakinin bir öncülüne, sonucuna ya da kabulüne dokunur.'],['yn','Ortaya konan güçlüğe bir çıkış yolu önerir.'],['vr','Karşısındaki olmadan ayakta duramaz.'],['tr','Karşısındakinin özel bir biçimidir.'],['il','Akrabadır, taraf tutmaz.'],['el','Açık sorunun uğradığı maddedir.']].map(([k,t])=>`<div class="rel k-${k}"><span class="tag">${REL[k][0]}</span><p>${t}</p></div>`).join('')}</div></section>`;
}
function yok(){main.innerHTML=`<section class="band">${head('Bu madde bulunamadı','Bağlantı eski ya da eksik olabilir.')}<p style="margin-top:16px"><a class="btn" href="#maddeler">Bütün maddeler</a></p></section>`}
const V={ana,filozoflar,atif,'iki-yon':ikiyon,tartisma,terazi,ayna,kopruler,cizelge,konular,maddeler,ag,okumalar,terimler,kaynaklar,kunye,turkce};
const GRUP=[['filozoflar',[['filozoflar','Bütün filozoflar']]],
['maddeler',[['maddeler','Bütün maddeler'],['konular','Konular'],['terimler','Terimler']]],
['ag',[['ag','Bağ ağı'],['cizelge','Eşzamanlı çizelge']]],
['iki-yon',[['iki-yon','Lehte ve aleyhte'],['kopruler','Köprüler']]],
['tartisma',[['tartisma','Tartışma'],['terazi','Argüman terazisi'],['ayna','Tutarlılık aynası']]],
['kaynaklar',[['kaynaklar','Bütün kaynaklar'],['turkce','Türkçe literatür'],['okumalar','Okuma yolları']]],
['kunye',[['kunye','Künye ve yöntem'],['atif','Kaynak gösterme']]]];
function git(first){
  const k=location.hash.slice(1);if(k){const y=yol(k);if(y!='#'+k)return location.replace(y)}const h=k||SAYFA||'ana',m=h.match(/^(konu|m|ag|okuma|tartisma|atif|ayna)-(.+)$/),v=m?m[1]:h;ringObs?.disconnect();netObs?.disconnect();main.onclick=null;
  m?({konu,m:madde,ag,okuma,tartisma,atif,ayna})[v](m[2]):(V[h]||yok)();
  const g=GRUP.find(x=>x[1].some(y=>y[0]==v))||(v=='m'&&R[m[2]]?.t=='F'&&GRUP[0])||((v=='m'||v=='konu')&&GRUP[1])||(v=='okuma'&&GRUP.find(x=>x[0]=='kaynaklar')),cur={m:'',konu:'konular',okuma:'okumalar'}[v]??v;
  $$('header nav a').forEach(a=>g&&a.dataset.k==g[0]?a.setAttribute('aria-current',a.dataset.k==v?'page':'true'):a.removeAttribute('aria-current'));
  const alt=$('#alt');alt.hidden=!g||g[1].length<2;alt.innerHTML=g?g[1].map(([k,a])=>`<a href="#${k}"${k==cur?' aria-current="page"':''}>${a}</a>`).join(''):'';
  if(first!==true){scrollTo(0,0);$('h1',main)?.focus({preventScroll:true})}
}
if(!$('header nav a[href*="filozoflar"]'))$('header nav a')?.insertAdjacentHTML('afterend','<a href="'+(SAYFA?'filozoflar.html':'#filozoflar')+'">Filozoflar</a>');
$$('header nav a').forEach(a=>a.dataset.k=a.hash.slice(1)||a.pathname.replace(/^.*\//,'').replace('.html',''));addEventListener('hashchange',git);git(true);bagla();new MutationObserver(bagla).observe(document.body,{childList:true,subtree:true});
const kok=document.documentElement,koyuMu=()=>kok.dataset.theme?kok.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches,
temaYaz=()=>{const k=koyuMu();$('#tema').innerHTML=(k?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>Açık':'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A9 9 0 0 1 9.4 3.5a9 9 0 1 0 11.1 11.1z"/></svg>Koyu');$('#tema').setAttribute('aria-label',k?'Açık temaya geç':'Koyu temaya geç')};
$('#tema').onclick=()=>{const t=koyuMu()?'light':'dark';kok.dataset.theme=t;try{localStorage.setItem('tema',t)}catch{}temaYaz()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',temaYaz);new MutationObserver(temaYaz).observe(kok,{attributes:true,attributeFilter:['data-theme']});temaYaz();
}
