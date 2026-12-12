/* Simulador de MCDU NEOSIMBR — prática livre (lógica e desenho próprios; simplificado para treinamento em simulador) */
window.MCDU_SIM=(()=>{
let L='pt',root,st;const T=(pt,en)=>({pt,en});const x=o=>typeof o==='string'?o:o?(o[L]??o.pt):'';
const DB=()=>window.NEO_NAVDB||{A:{},N:{}};
const W='#ffffff',CY='#2ec8f2',G='#2fe07a',A='#ffb020',M='#ff4fe0',Y='#ffe14d',GR='#8a96a3';
const F='font-family="Saira,Arial,sans-serif"';
/* ---------- geodésia ---------- */
const R2=Math.PI/180;
const dist=(a,b)=>{const p1=a.la*R2,p2=b.la*R2,dl=(b.lo-a.lo)*R2;const c=Math.sin(p1)*Math.sin(p2)+Math.cos(p1)*Math.cos(p2)*Math.cos(dl);return Math.acos(Math.min(1,Math.max(-1,c)))/R2*60};
const brg=(a,b)=>{const p1=a.la*R2,p2=b.la*R2,dl=(b.lo-a.lo)*R2;const y=Math.sin(dl)*Math.cos(p2),x_=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);return (Math.atan2(y,x_)/R2+360)%360};
const dest=(a,b_,d)=>{const r=d/60*R2,t=b_*R2,p1=a.la*R2,l1=a.lo*R2;const p2=Math.asin(Math.sin(p1)*Math.cos(r)+Math.cos(p1)*Math.sin(r)*Math.cos(t));const l2=l1+Math.atan2(Math.sin(t)*Math.sin(r)*Math.cos(p1),Math.cos(r)-Math.sin(p1)*Math.sin(p2));return{la:p2/R2,lo:l2/R2}};
const fmtLL=p=>{const f=(v,n,pos,neg)=>{const s=v<0?neg:pos;v=Math.abs(v);const d=Math.floor(v),m=(v-d)*60;return String(d).padStart(n,'0')+m.toFixed(1).padStart(4,'0')+s};return f(p.la,2,'N','S')+'/'+f(p.lo,3,'E','W')};
const p3=n=>String(Math.round(n)).padStart(3,'0');
/* ---------- base de dados ---------- */
const findWpt=(id,near)=>{const D=DB();if(D.A[id]){const a=D.A[id];return{id,la:a.la,lo:a.lo,k:'APT'}}
 const ns=D.N[id];if(ns&&ns.length){let b=ns[0];if(near&&ns.length>1)b=ns.slice().sort((p,q)=>dist(near,p)-dist(near,q))[0];return{id,la:b.la,lo:b.lo,k:b.t,f:b.f}}
 const U=st.user[id];if(U)return Object.assign({id,k:'USR'},U);
 /* lat/long: 2330.0S/04630.0W */
 let m=id.match(/^(\d{2})(\d{2}(?:\.\d)?)([NS])\/(\d{3})(\d{2}(?:\.\d)?)([EW])$/);if(m){const la=(+m[1]+m[2]/60)*(m[3]==='S'?-1:1),lo=(+m[4]+m[5]/60)*(m[6]==='W'?-1:1);return{id:'LL'+(st.llN++),la,lo,k:'LL'}}
 /* place/bearing/distance: SBGR/090/20 */
 m=id.match(/^([A-Z0-9]{1,5})\/(\d{1,3})\/(\d{1,3}(?:\.\d)?)$/);if(m){const b=findWpt(m[1],near);if(!b)return null;const p=dest(b,+m[2],+m[3]);return{id:m[1].slice(0,3)+String(st.pbdN++).padStart(2,'0'),la:p.la,lo:p.lo,k:'PBD'}}
 return null};
/* ---------- estado ---------- */
const BLANK=()=>({pg:'MENU',sub:0,sp:'',msg:'',from:'',to:'',altn:'',flt:'',ci:null,crz:null,temp:null,trop:36090,irs:0,
 zfw:null,zfwcg:null,block:null,taxi:0.2,rsvP:5,finT:30,
 legs:[],depRwy:'',arrRwy:'',v1:null,vr:null,v2:null,flaps:'',flex:null,ta:null,thrRed:null,acc:null,
 qnh:null,atemp:null,wind:'',mda:'',dh:'',ldg:'FULL',
 vor1:'',vor1c:null,vor2:'',vor2c:null,ils:'',ilsc:null,adf:'',sec:null,user:{},llN:1,pbdN:1,dirOpen:0,rev:null,dataId:'',menuSel:0,tmp:null});
const legDist=i=>{const l=st.legs;if(i<=0||l[i].k==='DISC'||l[i-1].k==='DISC')return 0;return dist(l[i-1],l[i])};
const totalDist=()=>st.legs.reduce((s,_,i)=>s+legDist(i),0);
/* modelo simplificado NEOSIMBR de combustível e velocidades (A320) */
const tripFuel=d=>d?+(0.8+d*0.0058).toFixed(1):0;
const altnFuel=()=>{if(!st.altn||!st.to)return null;const a=findWpt(st.altn),b=findWpt(st.to);if(!a||!b)return null;return +(0.6+dist(a,b)*0.0065).toFixed(1)};
const fuel=()=>{const d=totalDist(),trip=tripFuel(d),rsv=+(trip*st.rsvP/100).toFixed(1),alt=altnFuel()||0,fin=+(st.finT/60*2.3).toFixed(1);const block=st.block;const extra=block!=null?+(block-st.taxi-trip-rsv-alt-fin).toFixed(1):null;
 const tow=st.zfw!=null&&block!=null?+(st.zfw+block-st.taxi).toFixed(1):null,lw=tow!=null?+(tow-trip).toFixed(1):null;const time=d?Math.round(d/440*60+12):0;return{d,trip,rsv,alt,fin,extra,tow,lw,time}};
const spds=()=>{const f=fuel();const w=f.tow||64;return{F:Math.round(1.05*w+76),S:Math.round(1.2*w+92),GD:Math.round(2*w+85),VLS:Math.round(0.55*(f.lw||60)+94)}};
const hhmm=m=>String(Math.floor(m/60)%24).padStart(2,'0')+String(Math.round(m%60)).padStart(2,'0');
/* ---------- formatação das 14 linhas ---------- */
const pad=(l,r,w=24)=>{l=String(l||'');r=String(r||'');return l+' '.repeat(Math.max(1,w-l.length-r.length))+r};
const line=(l,lc,r,rc)=>{l=String(l||'');r=String(r||'');const sp=Math.max(1,24-l.length-r.length);return[[l,lc||W],[' '.repeat(sp),W],[r,rc||W]]};
const box=n=>'□'.repeat(n);
const P={}; /* páginas: P.X = ()=>({t, rows:[[labL,datL,colL,labR,datR,colR]...6], lsk:{L1:fn,...}}) */
const msg=s=>{st.msg=s};
const take=()=>{const s=st.sp;if(!s||st.msg)return '';return s};
const done=()=>{st.sp=''};
const NOT={pt:'NOT ALLOWED',en:'NOT ALLOWED'};
P.MENU=()=>({t:[['MCDU MENU',W]],rows:[['','<FMGC (REQ)',G,'',''],['','<ATSU',W],['','<AIDS',W],['','<CFDS',W],['','',W],['','',W,'','SELECT DESIRED SYSTEM',W]],lsk:{L1:()=>{st.pg='INITA'},L2:()=>msg('NOT AVAILABLE'),L3:()=>msg('NOT AVAILABLE'),L4:()=>msg('NOT AVAILABLE')}});
P.INITA=()=>{const ft=st.from&&st.to?st.from+'/'+st.to:box(4)+'/'+box(4);const fa=findWpt(st.from||'');return{t:[[' INIT',W],['                ',W],['→',W]],rows:[
 ['CO RTE',st.from&&st.to?'NONE':box(10),st.from&&st.to?CY:A,'FROM/TO',ft,st.from?CY:A],
 ['ALTN/CO RTE',(st.altn||'----')+'/'+'NONE',CY,'INIT ',st.irs?'':'REQUEST*',A],
 ['FLT NBR',st.flt||box(8),st.flt?CY:A,'',st.from?(st.irs?'IRS ALIGNED':'ALIGN IRS→'):'',st.irs?G:A],
 ['LAT',fa?fmtLL(fa).split('/')[0]:'----.--',CY,'LONG',fa?fmtLL(fa).split('/')[1]:'-----.--',CY],
 ['COST INDEX',st.ci!=null?String(st.ci):box(3),st.ci!=null?CY:A,'TROPO',String(st.trop),CY],
 ['CRZ FL/TEMP',st.crz?('FL'+String(st.crz).padStart(3,'0')+'/'+(st.temp!=null?st.temp+'°':'---°')):box(5)+'/'+box(3)+'°',st.crz?CY:A,'GND TEMP','---°',CY]],
 lsk:{R1:()=>{const s=take();if(!s)return;const m=s.match(/^([A-Z]{4})\/([A-Z]{4})$/);if(!m)return msg('FORMAT ERROR');const a=findWpt(m[1]),b=findWpt(m[2]);if(!a||!b||a.k!=='APT'||b.k!=='APT')return msg('NOT IN DATA BASE');
   st.from=m[1];st.to=m[2];st.legs=[Object.assign({},a,{ds:0}),{k:'DISC',id:'DISC'},Object.assign({},b)];st.depRwy='';st.arrRwy='';done()},
  L2:()=>{const s=take();if(!s)return;const a=findWpt(s.replace('/NONE',''));if(!a||a.k!=='APT')return msg('NOT IN DATA BASE');st.altn=a.id;done()},
  L3:()=>{const s=take();if(!s)return;if(!/^[A-Z0-9]{1,8}$/.test(s))return msg('FORMAT ERROR');st.flt=s;done()},
  R3:()=>{if(st.from){st.irs=1;msg('IRS ALIGNED')}},R2:()=>{if(st.from&&!st.irs){st.irs=1}},
  L5:()=>{const s=take();if(!s)return;if(!/^\d{1,3}$/.test(s)||+s>999)return msg('ENTRY OUT OF RANGE');st.ci=+s;done()},
  R5:()=>{const s=take();if(!s)return;if(!/^\d{4,5}$/.test(s))return msg('FORMAT ERROR');st.trop=+s;done()},
  L6:()=>{const s=take();if(!s)return;const m=s.match(/^(?:FL)?(\d{2,3})(?:\/(-?\d{1,2}))?$/);if(!m)return msg('FORMAT ERROR');const fl=+m[1];if(fl<10||fl>398)return msg('ENTRY OUT OF RANGE');st.crz=fl;st.temp=m[2]!=null?+m[2]:Math.round(15-fl*100*0.00198);if(st.temp<-56)st.temp=-56;done()},
  NEXT:()=>{st.pg='INITB'}}}};
P.INITB=()=>{const f=fuel();const v=(n,c=CY)=>n!=null?n.toFixed(1):'---.-';return{t:[[' INIT',W],['  FUEL PRED',W],['  ←',W]],rows:[
 ['TAXI',v(st.taxi),CY,'ZFWCG/   ZFW',(st.zfwcg!=null?st.zfwcg.toFixed(1):box(4))+'/'+(st.zfw!=null?st.zfw.toFixed(1):box(4)),st.zfw!=null?CY:A],
 ['TRIP  /TIME',f.trip?f.trip.toFixed(1)+'/'+hhmm(f.time):'---.-/----',G,'BLOCK',st.block!=null?st.block.toFixed(1):box(4),st.block!=null?CY:A],
 ['RTE RSV/%',(f.rsv?f.rsv.toFixed(1):'---.-')+'/'+st.rsvP.toFixed(1),CY,'',''],
 ['ALTN  /TIME',f.alt?f.alt.toFixed(1)+'/----':'---.-/----',G,'TOW/   LW',(f.tow!=null?f.tow.toFixed(1):'---.-')+'/'+(f.lw!=null?f.lw.toFixed(1):'---.-'),G],
 ['FINAL/TIME',f.fin.toFixed(1)+'/'+String(st.finT).padStart(4,'0'),CY,'TRIP WIND','HD000',CY],
 ['MIN DEST FOB',(f.alt+f.fin).toFixed(1),G,'EXTRA/TIME',f.extra!=null?f.extra.toFixed(1)+'/'+hhmm(Math.max(0,f.extra/2.4*60)):'---.-/----',f.extra!=null&&f.extra<0?A:G]],
 lsk:{L1:()=>{const s=take();if(!s)return;if(!/^\d(\.\d)?$/.test(s))return msg('FORMAT ERROR');st.taxi=+s;done()},
  R1:()=>{const s=take();if(!s)return;const m=s.match(/^(\d{1,2}(?:\.\d)?)?\/(\d{2,3}(?:\.\d)?)$/)||s.match(/^(\d{2}(?:\.\d)?)\/?$/);if(!m)return msg('FORMAT ERROR');if(m[1])st.zfwcg=+m[1];if(m[2]){const z=+m[2];if(z<35||z>64.3)return msg('ENTRY OUT OF RANGE');st.zfw=z}done()},
  R2:()=>{const s=take();if(!s)return;if(!/^\d{1,2}(\.\d)?$/.test(s))return msg('FORMAT ERROR');if(+s>19)return msg('ENTRY OUT OF RANGE');st.block=+s;done()},
  L3:()=>{const s=take();if(!s)return;const m=s.match(/^\/(\d{1,2}(?:\.\d)?)$/);if(!m)return msg('FORMAT ERROR');st.rsvP=+m[1];done()},
  L5:()=>{const s=take();if(!s)return;const m=s.match(/^\/(\d{2,4})$/);if(!m)return msg('FORMAT ERROR');st.finT=+m[1].slice(-2)+(m[1].length>2?60*+m[1].slice(0,-2):0);done()},
  PREV:()=>{st.pg='INITA'},NEXT:()=>{st.pg='INITA'}}}};
/* F-PLN */
const fpRows=()=>{const l=st.legs;if(!l.length)return{rows:[['','',W],['','------END OF F-PLN------',W],['','',W],['','',W],['','',W],['','',W]],idx:[]};
 const rows=[],idx=[];let t=0,start=st.sub;const all=l.map((g,i)=>i).concat(['END']);
 for(let j=start;j<all.length&&rows.length<5;j++){const i=all[j];
  if(i==='END'){rows.push(['','---- END OF F-PLN ----',W,'','']);idx.push(null);continue}
  const g=l[i];if(g.k==='DISC'){rows.push(['','---F-PLN DISCONTINUITY--',W,'','']);idx.push(i);continue}
  let cum=0;for(let k=1;k<=i;k++)cum+=legDist(k);const tm=Math.round(cum/440*60);
  const lab=i===0?' FROM':(legDist(i)?(' T'+p3(brg(l[i-1],g))+'°  '+Math.round(legDist(i))+'NM'):'');
  const sp=g.spd?String(g.spd):(i===0?'---':'---');const al=g.alt||(i===0?String(DB().A[g.id]?DB().A[g.id].el:'-----'):'-----');
  rows.push([lab,(i===0?g.id+(st.depRwy?st.depRwy:''):g.id+(i===l.length-1&&st.arrRwy?st.arrRwy:'')).padEnd(8,' ').slice(0,8)+' '+hhmm(tm),i===0?W:G,'SPD/ALT  ',sp+'/'+(/^\d+$/.test(al)&&+al>=10000?'FL'+String(Math.round(+al/100)).padStart(3,'0'):al),g.alt||g.spd?M:G]);idx.push(i)}
 const f=fuel();rows.push(['DEST',(st.to||'----')+'   '+(f.time?hhmm(f.time):'----'),W,'DIST   EFOB',(f.d?Math.round(f.d):'----')+'  '+(st.block!=null&&f.trip?(st.block-st.taxi-f.trip).toFixed(1):'--.-'),G]);
 return{rows,idx}};
P.FPLN=()=>{const R=fpRows();const lk={};
 R.idx.forEach((i,n)=>{if(i==null)return;const k=n+1;
  lk['L'+k]=()=>{const s=st.sp;if(s==='CLR'){st.sp='';if(st.legs[i].k==='DISC'){st.legs.splice(i,1)}else if(i>0&&i<st.legs.length-1){st.legs.splice(i,1,{k:'DISC',id:'DISC'});tidy()}else msg('NOT ALLOWED');return}
   if(s&&!st.msg){const w=findWpt(s,i>0?st.legs[i-1]:null);if(!w)return msg('NOT IN DATA BASE');if(st.legs[i].k==='DISC'){st.legs.splice(i,1,w)}else{st.legs.splice(i,0,w,{k:'DISC',id:'DISC'})}tidy();done();return}
   st.rev={i};st.pg='LATREV'};
  lk['R'+k]=()=>{const s=take();if(!s){if(st.legs[i].k!=='DISC'){st.rev={i};st.pg='VERTREV'}return}if(st.legs[i].k==='DISC')return msg('NOT ALLOWED');const m=s.match(/^(\d{3})?\/?((?:FL)?\d{3,5})?$/);if(!m||(!m[1]&&!m[2]))return msg('FORMAT ERROR');if(m[1])st.legs[i].spd=+m[1];if(m[2]){let a=m[2].replace('FL','');st.legs[i].alt=m[2].startsWith('FL')||a.length===3?String(+a*100):a}done()}});
 lk.UP=()=>{st.sub=Math.min(Math.max(0,st.legs.length-3),st.sub+1)};lk.DN=()=>{st.sub=Math.max(0,st.sub-1)};
 return{t:[[st.sec?' SEC':' ',W],[st.from?' FROM':'',W],['                ',W],[st.flt||'',W]],rows:R.rows,lsk:lk}};
const tidy=()=>{/* remove descontinuidades duplicadas e entre pontos iguais */const l=st.legs;for(let i=l.length-1;i>0;i--){if(l[i].k==='DISC'&&(l[i-1].k==='DISC'||i===l.length-1))l.splice(i,1)}for(let i=1;i<l.length;i++){if(l[i].id===l[i-1].id&&l[i].k!=='DISC')l.splice(i,1)}};
P.LATREV=()=>{const i=st.rev.i,g=st.legs[i];const isO=i===0,isD=i===st.legs.length-1;return{t:[['LAT REV',W],[' FROM ',W],[g.id,G]],rows:[
 ['',isO?'<DEPARTURE':'',W,'',isD?'ARRIVAL>':'',W],['',isO?'':'<OFFSET',W,'','',W],['',isD?'':'<HOLD',W,'NEXT WPT',box(5),A],['','',W,'NEW DEST',box(4),A],['','',W,'',''],['','<RETURN',W,'','']],
 lsk:{L1:()=>{if(isO){st.pg='DEP';st.sub=0}},R1:()=>{if(isD){st.pg='ARR';st.sub=0}},L2:()=>{if(!isO)msg('NOT AVAILABLE')},
  L3:()=>{if(isD)return;st.legs.splice(i+1,0,Object.assign({},g,{id:'HOLD',k:'HOLD',hold:1}));st.pg='FPLN'},
  R3:()=>{const s=take();if(!s)return;const w=findWpt(s,g);if(!w)return msg('NOT IN DATA BASE');st.legs.splice(i+1,0,w,{k:'DISC',id:'DISC'});tidy();done();st.pg='FPLN'},
  R4:()=>{const s=take();if(!s)return;const w=findWpt(s);if(!w||w.k!=='APT')return msg('NOT IN DATA BASE');st.legs.splice(i+1,st.legs.length,{k:'DISC',id:'DISC'},w);st.to=w.id;tidy();done();st.pg='FPLN'},
  L6:()=>{st.pg='FPLN'}}}};
P.VERTREV=()=>{const i=st.rev.i,g=st.legs[i];return{t:[['VERT REV AT ',W],[g.id,G]],rows:[['EFOB=---.-','',W,'EXTRA=---.-','',W],['','',W,'',''],['SPD CSTR',g.spd?String(g.spd):'[    ]',CY,'ALT CSTR',g.alt||'[    ]',CY],['','',W,'',''],['','',W,'',''],['','<RETURN',W,'','']],
 lsk:{L3:()=>{const s=take();if(!s)return;if(!/^\d{3}$/.test(s))return msg('FORMAT ERROR');g.spd=+s;done()},R3:()=>{const s=take();if(!s)return;const m=s.match(/^(FL)?(\d{3,5})$/);if(!m)return msg('FORMAT ERROR');g.alt=m[1]||m[2].length===3?String(+m[2]*100):m[2];done()},L6:()=>{st.pg='FPLN'}}}};
const rwys=id=>{const a=DB().A[id];return a?a.r:[]};
const PROC=()=>window.NEO_PROC||{};
P.DEP=()=>{const R=rwys(st.from);const rows=[];const lk={};R.slice(st.sub,st.sub+3).forEach((r,n)=>{rows.push(['',(st.depRwy===r[0]?'*':'<')+r[0]+'   '+Math.round(r[1]*0.3048)+'M',st.depRwy===r[0]?Y:CY,'',(r[2]!=null?'CRS'+p3(r[2])+'T':''),CY]);lk['L'+(n+2)]=()=>{st.depRwy=r[0]}});
 while(rows.length<3)rows.push(['','',W]);const sids=(PROC()[st.from]||{}).sid;
 return{t:[['DEPARTURES FROM ',W],[st.from,G]],rows:[[' RWY      SID   TRANS',(st.depRwy||'---')+'      '+(sids?'------':'NONE')+'   NONE',Y,'','']].concat(rows).concat([['',sids?'':(L==='en'?'SID: NEOSIMBR DB WIP':'SID: BASE EM CONSTRUCAO'),A,'',''],['','<RETURN',W,'',st.depRwy?'INSERT*':'',A]]),
 lsk:Object.assign(lk,{L6:()=>{st.pg='FPLN'},R6:()=>{if(st.depRwy){st.pg='FPLN'}},UP:()=>{st.sub=Math.min(Math.max(0,R.length-3),st.sub+1)},DN:()=>{st.sub=Math.max(0,st.sub-1)}})}};
P.ARR=()=>{const R=rwys(st.to);const rows=[];const lk={};R.slice(st.sub,st.sub+4).forEach((r,n)=>{rows.push(['',(st.arrRwy===r[0]?'*':'<')+'RW'+r[0],st.arrRwy===r[0]?Y:CY,'',Math.round(r[1]*0.3048)+'M  CRS'+(r[2]!=null?p3(r[2]):'---')+'T',CY]);lk['L'+(n+2)]=()=>{st.arrRwy=r[0]}});
 while(rows.length<4)rows.push(['','',W]);
 return{t:[['ARRIVAL TO ',W],[st.to,G]],rows:[[' APPR    VIA       STAR','RW'+(st.arrRwy||'---')+'   NONE   NONE',Y,'','']].concat(rows).concat([['','<RETURN',W,'',st.arrRwy?'INSERT*':'',A]]),
 lsk:Object.assign(lk,{L6:()=>{st.pg='FPLN'},R6:()=>{if(st.arrRwy){const l=st.legs[st.legs.length-1],r=R.find(z=>z[0]===st.arrRwy);if(r&&r[3]!=null){/* ponto final 5 NM antes da cabeceira, 1500 ft acima do campo */const thr={la:r[3],lo:r[4]};const ff=dest(thr,(r[2]+180)%360,5);const el=DB().A[st.to].el;st.legs.splice(st.legs.length-1,0,{id:'FF'+st.arrRwy,la:ff.la,lo:ff.lo,k:'FF',alt:String(Math.round((el+1500)/100)*100)})}st.pg='FPLN'}},UP:()=>{st.sub=Math.min(Math.max(0,R.length-4),st.sub+1)},DN:()=>{st.sub=Math.max(0,st.sub-1)}})}};
P.DIR=()=>({t:[['DIR TO',W]],rows:[['WAYPOINT','['+(st.dirTo||'     ')+']',CY,'','',W]].concat(st.legs.filter(g=>g.k!=='DISC').slice(1,5).map(g=>['',g.id,CY,'','',W])).concat([['','',W],['','',W],['','',W],['','',W]]).slice(0,6),
 lsk:{L1:()=>{const s=take();if(!s)return;const w=findWpt(s);if(!w)return msg('NOT IN DATA BASE');doDir(w);done()},L2:()=>dirN(0),L3:()=>dirN(1),L4:()=>dirN(2),L5:()=>dirN(3)}});
const dirN=n=>{const g=st.legs.filter(z=>z.k!=='DISC').slice(1)[n];if(g)doDir(g)};
const doDir=w=>{const i=st.legs.findIndex(g=>g.id===w.id);const pos={id:'T-P',la:st.legs[0]?st.legs[0].la:w.la,lo:st.legs[0]?st.legs[0].lo:w.lo,k:'TP'};if(i>0){st.legs.splice(0,i,pos)}else{st.legs.splice(0,st.legs.length?1:0,pos,w,{k:'DISC',id:'DISC'})}tidy();st.pg='FPLN';st.sub=0};
/* PERF */
const PERFP=['TO','CLB','CRZ','DES','APPR','GA'];
P.PERF=()=>{const p=PERFP[st.sub%6],S=spds(),f=fuel();const nxt={R6:()=>{st.sub=(st.sub+1)%6},L6:()=>{st.sub=(st.sub+5)%6}};
 if(p==='TO'){const el=st.from&&DB().A[st.from]?DB().A[st.from].el:0;const tr=st.thrRed||el+1500,ac=st.acc||el+1500;return{t:[[' TAKE OFF',st.v1?G:W],['  RWY ',W],[st.depRwy||'---',G]],rows:[
  ['V1     FLP RETR',(st.v1||box(3))+'      F='+S.F,st.v1?CY:A,'',''],['VR     SLT RETR',(st.vr||box(3))+'      S='+S.S,st.vr?CY:A,'TO SHIFT','[M][   ]*',CY],['V2        CLEAN',(st.v2||box(3))+'      O='+S.GD,st.v2?CY:A,'FLAPS/THS',st.flaps||'[ ]/[    ]',st.flaps?CY:A],
  ['TRANS ALT',st.ta?String(st.ta):'[    ]',CY,'FLEX TO TEMP',st.flex!=null?st.flex+'°':'[  ]°',CY],['THR RED/ACC',tr+'/'+ac,CY,'ENG OUT ACC',String(ac),CY],['','',W,'NEXT','PHASE>',W]],
  lsk:Object.assign({},nxt,{L6:()=>{},L1:()=>setV('v1'),L2:()=>setV('vr'),L3:()=>setV('v2'),L4:()=>{const s=take();if(!s)return;if(!/^\d{4,5}$/.test(s))return msg('FORMAT ERROR');st.ta=+s;done()},
   L5:()=>{const s=take();if(!s)return;const m=s.match(/^(\d{3,5})?\/?(\d{3,5})?$/);if(!m)return msg('FORMAT ERROR');if(m[1])st.thrRed=+m[1];if(m[2])st.acc=+m[2];done()},
   R3:()=>{const s=take();if(!s)return;const m=s.match(/^([123])\/(UP|DN)(\d(?:\.\d)?)$/)||s.match(/^([123])$/);if(!m)return msg('FORMAT ERROR');st.flaps=m[1]+'/'+(m[2]?m[2]+m[3]:'UP0.0');done()},
   R4:()=>{const s=take();if(!s)return;if(!/^-?\d{1,2}$/.test(s)||+s>70)return msg('ENTRY OUT OF RANGE');st.flex=+s;done()}})}}
 if(p==='CLB'||p==='CRZ'||p==='DES'){const mg=p==='CLB'?'250/'+(290+Math.round((st.ci||0)/10)):p==='CRZ'?'.78':'.78/290';return{t:[[' '+{CLB:'CLB',CRZ:'CRZ',DES:'DES'}[p],W]],rows:[
  ['ACT MODE','MANAGED',G,'',''],['CI',st.ci!=null?String(st.ci):'---',CY,'',''],['MANAGED',mg,G,'','',W],['SELECTED','[ ]',CY,'',''],['','',W,'',''],['','<PREV PHASE',W,'NEXT','PHASE>',W]],lsk:nxt}}
 if(p==='APPR'){return{t:[[' APPR',W]],rows:[
  ['QNH',st.qnh||box(4),st.qnh?CY:A,'FINAL','RW'+(st.arrRwy||'---'),G],['TEMP',st.atemp!=null?st.atemp+'°':'[  ]°',CY,'MDA','['+(st.mda||'    ')+']',CY],['MAG WIND',st.wind||'[ ]°/[ ]',CY,'DH','['+(st.dh||'    ')+']',CY],
  ['TRANS FL','FL'+(st.ta?Math.round(st.ta/100)+10:'---'),CY,'LDG CONF',st.ldg==='FULL'?'CONF3 →FULL*':'*CONF3  FULL',CY],['VAPP','  '+(S.VLS+5),M,'VLS',' '+S.VLS,G],['','<PREV PHASE',W,'NEXT','PHASE>',W]],
  lsk:Object.assign({},nxt,{L1:()=>{const s=take();if(!s)return;if(!/^\d{3,4}(\.\d{2})?$/.test(s))return msg('FORMAT ERROR');st.qnh=s;done()},L2:()=>{const s=take();if(!s)return;if(!/^-?\d{1,2}$/.test(s))return msg('FORMAT ERROR');st.atemp=+s;done()},
   L3:()=>{const s=take();if(!s)return;if(!/^\d{3}\/\d{1,3}$/.test(s))return msg('FORMAT ERROR');st.wind=s;done()},R2:()=>{const s=take();if(!s)return;st.mda=s;done()},R3:()=>{const s=take();if(!s)return;st.dh=s;done()},R4:()=>{st.ldg=st.ldg==='FULL'?'3':'FULL'}})}}
 return{t:[[' GO AROUND',W]],rows:[['','',W],['','',W],['','',W,'',''],['THR RED/ACC','1500/1500',CY,'ENG OUT ACC','1500',CY],['','',W],['','<PREV PHASE',W,'','',W]],lsk:nxt}};
const setV=k=>{const s=take();if(!s)return;if(!/^\d{3}$/.test(s)||+s<90||+s>200)return msg('ENTRY OUT OF RANGE');st[k]=+s;if(st.v1&&st.vr&&st.v1>st.vr||st.vr&&st.v2&&st.vr>st.v2){msg('V1/VR/V2 DISAGREE')}done()};
P.FUEL=()=>{const f=fuel();const fob=st.block!=null?st.block-st.taxi:null;return{t:[[' FUEL PRED',W]],rows:[['AT','UTC  EFOB',W,'',''],['',(st.to||'----')+'   '+(f.time?hhmm(f.time):'----')+'  '+(fob!=null&&f.trip?(fob-f.trip).toFixed(1):'--.-'),G,'',''],['',(st.altn||'----')+'   ----  '+(fob!=null&&f.trip?(fob-f.trip-f.alt).toFixed(1):'--.-'),G,'',''],
 ['RTE RSV/%',f.rsv.toFixed(1)+'/'+st.rsvP.toFixed(1),CY,'GW/   CG',(f.tow!=null?f.tow.toFixed(1):'---.-')+'/'+(st.zfwcg!=null?st.zfwcg.toFixed(1):'--.-'),G],['FINAL/TIME',f.fin.toFixed(1)+'/'+String(st.finT).padStart(4,'0'),CY,'FOB',fob!=null?fob.toFixed(1):'---.-',CY],['MIN DEST FOB',(f.alt+f.fin).toFixed(1),CY,'EXTRA/TIME',f.extra!=null?f.extra.toFixed(1):'---.-',G]],lsk:{}}};
P.PROG=()=>{const nx=st.legs.find((g,i)=>i>0&&g.k!=='DISC');const pos=st.legs[0];const bd=st.bdTo&&pos?(()=>{const w=findWpt(st.bdTo,pos);return w?p3(brg(pos,w))+'°/'+Math.round(dist(pos,w)):'---°/----'})():'---°/----';return{t:[[' CRZ ',G],[st.flt||'',W]],rows:[
 ['CRZ','FL'+(st.crz?String(st.crz).padStart(3,'0'):'---'),M,'OPT     REC MAX','FL'+(st.crz?String(Math.min(st.crz,370)).padStart(3,'0'):'---')+'    FL398',G],['','<REPORT',W,'',''],['POSITION UPDATE AT','*[    ]',CY,'',''],
 ['  BRG /DIST','TO '+bd,G,'',st.bdTo?st.bdTo:'[     ]',CY],['PREDICTIVE','<GPS',W,'','GPS PRIMARY',G],['REQUIRED','2.0NM',CY,'ESTIMATED','0.08NM',G]],lsk:{R4:()=>{const s=take();if(!s)return;if(!findWpt(s))return msg('NOT IN DATA BASE');st.bdTo=s;done()}}}};
P.RAD=()=>{const vr=(k)=>{const id=st[k];if(!id)return'[ ]/[  .  ]';const n=(DB().N[id]||[])[0];return id+'/'+(n?n.f.toFixed(2):'---.--')};return{t:[[' RADIO NAV',W]],rows:[
 ['VOR1/FREQ',vr('vor1'),CY,'FREQ/VOR2',vr('vor2'),CY],['CRS',st.vor1c!=null?p3(st.vor1c):'[ ]',CY,'CRS',st.vor2c!=null?p3(st.vor2c):'[ ]',CY],['ILS /FREQ',st.ils||'[  ]/[   .  ]',CY,'',''],['CRS',st.ilsc!=null?p3(st.ilsc):'[ ]',CY,'',''],['ADF1/FREQ',st.adf||'[ ]/[    .]',CY,'',''],['','',W,'','']],
 lsk:{L1:()=>tuneVor('vor1'),R1:()=>tuneVor('vor2'),L2:()=>{const s=take();if(!s)return;if(!/^\d{1,3}$/.test(s)||+s>360)return msg('ENTRY OUT OF RANGE');st.vor1c=+s;done()},R2:()=>{const s=take();if(!s)return;if(!/^\d{1,3}$/.test(s)||+s>360)return msg('ENTRY OUT OF RANGE');st.vor2c=+s;done()},
  L3:()=>{const s=take();if(!s)return;if(!/^1(0[89]|1[01])\.\d{1,2}$/.test(s))return msg('ENTRY OUT OF RANGE');st.ils='/'+(+s).toFixed(2);done()},L4:()=>{const s=take();if(!s)return;if(!/^\d{1,3}$/.test(s))return msg('FORMAT ERROR');st.ilsc=+s;done()},
  L5:()=>{const s=take();if(!s)return;const n=(DB().N[s]||[]).find(z=>z.t.startsWith('NDB'));if(n){st.adf=s+'/'+n.f;done();return}if(/^\d{3,4}(\.\d)?$/.test(s)){st.adf='/'+s;done();return}msg('NOT IN DATA BASE')}}}};
const tuneVor=k=>{const s=take();if(!s)return;const n=(DB().N[s]||[]).find(z=>z.t.startsWith('VOR')||z.t==='DME');if(!n){if(/^1(0[89]|1[0-7])\.\d{1,2}$/.test(s)){st[k]=s;done();return}return msg('NOT IN DATA BASE')}st[k]=s;done()};
P.DATA=()=>{if(st.sub===1){const id=st.dataId;const w=id?findWpt(id):null;const n=id?(DB().N[id]||[])[0]:null;const a=id?DB().A[id]:null;return{t:[[' DATA BASE ',W],[L==='en'?'LOOKUP':'CONSULTA',W]],rows:[
  ['IDENT',id||box(5),id?CY:A,'',''],['LAT/LONG',w?fmtLL(w):'',G,'',''],['',a?a.n.toUpperCase().slice(0,24):n?(n.t+' '+n.f+(n.t.startsWith('NDB')?'KHZ':'MHZ')):'',G,'',''],['ELEV',a?a.el+'FT':'',G,'RWY',a?a.r.map(r=>r[0]).join(' ').slice(0,12):'',G],['','',W,'',''],['','<RETURN',W,'','']],
  lsk:{L1:()=>{const s=take();if(!s)return;if(!findWpt(s))return msg('NOT IN DATA BASE');st.dataId=s;done()},L6:()=>{st.sub=0}}}}
 return{t:[[' DATA INDEX',W]],rows:[['','<POSITION MONITOR',W,'',''],['','<IRS MONITOR',W,'',''],['','<GPS MONITOR',W,'',''],['','<A/C STATUS',W,'',''],['','<WAYPOINTS/NAVAIDS',W,'',''],['','',W,'','']],
 lsk:{L4:()=>{st.pg='STATUS'},L5:()=>{st.sub=1},L1:()=>msg('NOT AVAILABLE'),L2:()=>msg(st.irs?'IRS 1+2+3 NAV':'IRS NOT ALIGNED'),L3:()=>msg('GPS 1+2 NAV')}}};
P.STATUS=()=>({t:[[' A320-200',W]],rows:[['ENG','V2527-A5',G,'',''],['ACTIVE DATA BASE','NEOSIMBR PUBLIC BR',CY,'',''],['SECOND DATA BASE','NONE',CY,'',''],['','',W,'',''],['CHG CODE','[   ]',CY,'IDLE/PERF','+0.0/+0.0',G],['',L==='en'?'TRAINING ONLY':'SÓ PARA TREINAMENTO',A,'','']],lsk:{}});
P.SEC=()=>({t:[[' SEC INDEX',W]],rows:[['','<COPY ACTIVE',W,'',st.sec?'SEC F-PLN>':'',W],['','<SWAP ACTIVE',st.sec?W:GR,'',''],['','<DELETE SEC',st.sec?W:GR,'',''],['','',W,'',''],['','',W,'',''],['','',W,'','']],
 lsk:{L1:()=>{st.sec=JSON.parse(JSON.stringify({legs:st.legs,from:st.from,to:st.to}));msg('SEC F-PLN COPIED')},L2:()=>{if(!st.sec)return;const a={legs:st.legs,from:st.from,to:st.to};Object.assign(st,st.sec);st.sec=a},L3:()=>{st.sec=null}}});
P.AIRPORT=()=>{st.pg='FPLN';const i=st.legs.length-1;st.sub=Math.max(0,i-3);return P.FPLN()};
/* ---------- desenho das linhas ---------- */
const lines=()=>{let p=P[st.pg]();const Ls=[];const tl=[];p.t.forEach(([s,c])=>tl.push([s,c]));let used=tl.reduce((n,[s])=>n+s.length,0);Ls.push([[' '.repeat(Math.max(0,Math.floor((24-used)/2))),W]].concat(tl));
 p.rows.forEach(r=>{const [ll,dl,cl,lr,dr,cr]=r;Ls.push([[pad(' '+(ll||''),(lr||'')+' '),W]]);Ls.push(line(dl,cl,dr,cr))});
 const sp=st.msg||st.sp;Ls.push([[sp,st.msg?A:W]]);return{Ls,p}};
const H=()=>false;
const svg=()=>{const {Ls}=lines();const MB='#5e7389';let g=`<defs><linearGradient id="mc-mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b8197"/><stop offset="1" stop-color="#53677b"/></linearGradient></defs><rect x="2" y="2" width="456" height="716" rx="18" fill="url(#mc-mb)" stroke="#2a3644" stroke-width="3"/>`+[[22,22],[438,22],[22,698],[438,698]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="9" fill="#d9dee3" stroke="#2a3644"/>`).join('');
 g+=`<rect x="78" y="40" width="304" height="290" rx="10" fill="#1b2026" stroke="#2a3644" stroke-width="3"/><rect x="88" y="48" width="284" height="274" rx="4" fill="#020406"/>`;
 const y=i=>66+i*19.4;Ls.forEach((segs,i)=>{const small=i%2===1&&i<13;let xx=94;segs.forEach(([s,c])=>{const t=String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');g+=`<text x="${xx}" y="${y(i)}" fill="${c}" font-size="${small?12:15.5}" font-family="'Courier New',monospace" font-weight="700" xml:space="preserve">${t}</text>`;xx+=String(s).length*(small?7.2:11.25)})});
 [1,2,3,4,5,6].forEach(n=>{const yy=y(n*2)-6;['L','R'].forEach(sd=>{const id='lsk-'+sd+n,x0=sd==='L'?36:396;g+=`<g data-k="${id}" class="sym"><line x1="${sd==='L'?72:388}" y1="${yy}" x2="${sd==='L'?82:378}" y2="${yy}" stroke="#d9dee3" stroke-width="2"/><rect x="${x0}" y="${yy-11}" width="30" height="22" rx="3" fill="#20262c" stroke="#0c0f12" stroke-width="1.5"/><line x1="${x0+8}" y1="${yy}" x2="${x0+22}" y2="${yy}" stroke="#e8edf1" stroke-width="2"/></g>`})});
 const key=(id,x0,y0,w,h,lab,sz=10.5,two='')=>`<g data-k="${id}" class="sym"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="5" fill="#20262c" stroke="${st.pg===id.slice(3)?'#2fe07a':'#0c0f12'}" stroke-width="1.5"/><text x="${x0+w/2}" y="${y0+h/2+(two?-1:4)}" fill="#eef2f5" font-size="${sz}" font-weight="700" text-anchor="middle" ${F}>${lab}</text>${two?`<text x="${x0+w/2}" y="${y0+h/2+11}" fill="#eef2f5" font-size="${sz}" font-weight="700" text-anchor="middle" ${F}>${two}</text>`:''}</g>`;
 const fk=[[['DIR','DIR'],['PROG','PROG'],['PERF','PERF'],['INITA','INIT'],['DATA','DATA'],['BLANK','']],[['FPLN','F-PLN'],['RAD','RAD','NAV'],['FUEL','FUEL','PRED'],['SEC','SEC','F-PLN'],['ATC','ATC','COMM'],['MENU','MCDU','MENU']]];
 fk.forEach((row,r)=>row.forEach(([id,a,b],c)=>{g+=key('mk-'+id,40+c*58,348+r*42,52,34,a,b?9.5:10.5,b||'')}));
 g+=key('mk-BRT',394,348,46,34,'BRT')+key('mk-DIM',394,390,46,34,'DIM')+key('mk-AIRPORT',40,432,52,34,'AIR',9.5,'PORT')+key('mk-BLANK2',98,432,52,34,'');
 g+=key('mk-PREV',40,474,52,30,'←',16)+key('mk-UP',98,474,52,30,'↑',16)+key('mk-NEXT',40,510,52,30,'→',16)+key('mk-DN',98,510,52,30,'↓',16);
 ['1','2','3','4','5','6','7','8','9','.','0','+/-'].forEach((k,i)=>{const c=i%3,r=Math.floor(i/3);const id='ky-'+(k==='+/-'?'PM':k);g+=`<g data-k="${id}" class="sym"><circle cx="${62+c*40}" cy="${568+r*38}" r="16" fill="#20262c" stroke="#0c0f12" stroke-width="1.5"/><text x="${62+c*40}" y="${573+r*38}" fill="#eef2f5" font-size="${k==='+/-'?11:14}" font-weight="700" text-anchor="middle" ${F}>${k}</text></g>`});
 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').concat(['/','SP','OVFY','CLR']).forEach((k,i)=>{const c=i%5,r=Math.floor(i/5);const id=k==='CLR'?'mk-CLR':k==='OVFY'?'mk-OVFY':'ky-'+k;g+=key(id,186+c*48,436+r*45,40,36,k,k.length>2?10:14)});
 return `<svg viewBox="0 0 460 720" style="width:100%;max-width:470px;display:block;margin:0 auto;touch-action:manipulation" role="img" aria-label="MCDU">${g}</svg>`};
/* mapa PLAN do plano de voo */
const nd=()=>{const pts=st.legs.filter(g=>g.k!=='DISC'&&g.la!=null);let g=`<rect width="460" height="460" fill="#04070d" rx="12"/>`;if(!pts.length)return `<svg viewBox="0 0 460 460" style="width:100%;display:block;border-radius:12px">${g}<text x="230" y="230" fill="#9fb0c9" font-size="13" text-anchor="middle" ${F}>${L==='en'?'Enter FROM/TO on INIT A':'Digite FROM/TO na INIT A'}</text></svg>`;
 const la=pts.map(p=>p.la),lo=pts.map(p=>p.lo);const cla=(Math.max(...la)+Math.min(...la))/2,clo=(Math.max(...lo)+Math.min(...lo))/2;const span=Math.max(0.5,Math.max(...la)-Math.min(...la),(Math.max(...lo)-Math.min(...lo))*Math.cos(cla*R2))*1.25;const sc=380/span;
 const P_=p=>[230+(p.lo-clo)*Math.cos(cla*R2)*sc,230-(p.la-cla)*sc];
 g+=`<circle cx="230" cy="230" r="190" fill="none" stroke="#2a3a55" stroke-dasharray="4 6"/>`+`<text x="230" y="30" fill="#e7eef9" font-size="12" text-anchor="middle" ${F}>N</text>`;
 let prev=null;st.legs.forEach(gg=>{if(gg.k==='DISC'){prev=null;return}const [x_,y_]=P_(gg);if(prev)g+=`<line x1="${prev[0]}" y1="${prev[1]}" x2="${x_}" y2="${y_}" stroke="${G}" stroke-width="2.5"/>`;prev=[x_,y_]});
 st.legs.forEach(gg=>{if(gg.k==='DISC')return;const [x_,y_]=P_(gg);g+=gg.k==='APT'?`<circle cx="${x_}" cy="${y_}" r="6" fill="none" stroke="${W}" stroke-width="2"/>`:gg.k&&gg.k.startsWith('V')?`<path d="M${x_-6} ${y_+4} L${x_} ${y_-6} L${x_+6} ${y_+4} Z" fill="none" stroke="${CY}" stroke-width="2"/>`:`<path d="M${x_} ${y_-6} L${x_+6} ${y_} L${x_} ${y_+6} L${x_-6} ${y_} Z" fill="none" stroke="${W}" stroke-width="2"/>`;g+=`<text x="${x_+9}" y="${y_-7}" fill="${gg.alt?M:W}" font-size="11" ${F}>${gg.id}${gg.alt?' '+(+gg.alt>=10000?'FL'+Math.round(gg.alt/100):gg.alt):''}</text>`});
 const f=fuel();g+=`<text x="12" y="448" fill="#9fb0c9" font-size="11" ${F}>PLAN · ${Math.round(f.d)} NM · ${L==='en'?'scale auto':'escala automática'}</text>`;
 return `<svg viewBox="0 0 460 460" style="width:100%;display:block;border-radius:12px" role="img" aria-label="ND PLAN">${g}</svg>`};
/* roteiro de prática com conferência automática */
const STEPS=[[T('MCDU MENU → FMGC','MCDU MENU → FMGC'),()=>st.pg!=='MENU'||st.from],[T('INIT A: FROM/TO (ex.: SBGR/SBGL)','INIT A: FROM/TO (e.g. SBGR/SBGL)'),()=>!!st.from],[T('INIT A: alternado, nº do voo, COST INDEX e CRZ FL','INIT A: alternate, flight number, COST INDEX and CRZ FL'),()=>st.altn&&st.flt&&st.ci!=null&&st.crz],[T('Alinhar as IRS','Align the IRS'),()=>st.irs],
 [T('F-PLN: pista de decolagem (LAT REV na origem → DEPARTURE)','F-PLN: departure runway (LAT REV at origin → DEPARTURE)'),()=>!!st.depRwy],[T('F-PLN: pontos da rota (digite o ponto e LSK na descontinuidade)','F-PLN: route waypoints (type the point and LSK on the discontinuity)'),()=>st.legs.filter(g=>g.k!=='DISC').length>=4],[T('F-PLN: pista de pouso (LAT REV no destino → ARRIVAL)','F-PLN: landing runway (LAT REV at destination → ARRIVAL)'),()=>!!st.arrRwy],[T('Sem descontinuidades no F-PLN','No discontinuities in the F-PLN'),()=>st.legs.length>2&&!st.legs.some(g=>g.k==='DISC')],
 [T('INIT B: ZFWCG/ZFW e BLOCK','INIT B: ZFWCG/ZFW and BLOCK'),()=>st.zfw!=null&&st.block!=null],[T('PERF TAKE OFF: V1, VR, V2, FLAPS/THS e FLEX','PERF TAKE OFF: V1, VR, V2, FLAPS/THS and FLEX'),()=>st.v1&&st.vr&&st.v2&&st.flaps&&st.flex!=null],[T('RAD NAV: VOR1 sintonizado','RAD NAV: VOR1 tuned'),()=>!!st.vor1]];
const side=()=>{const ok=STEPS.map(s=>!!s[1]());return `<div class="card" style="padding:12px 16px"><b>${L==='en'?'Practice: full FMS preparation':'Prática: preparação completa do FMS'}</b> <span class="st">${ok.filter(Boolean).length}/${STEPS.length}</span><ol style="margin:8px 0 0;padding-inline-start:20px">${STEPS.map((s,i)=>`<li style="margin:3px 0;color:${ok[i]?'#2fd47a':'inherit'}">${ok[i]?'✓ ':''}${x(s[0])}</li>`).join('')}</ol></div>`};
const help=()=>`<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">${L==='en'?'Entry formats':'Formatos de entrada'}</summary><ul style="margin:6px 0;font-size:14px">
 <li>FROM/TO: <code>SBGR/SBGL</code> · CRZ FL/TEMP: <code>350</code> ${L==='en'?'or':'ou'} <code>FL350/-54</code> · COST INDEX: <code>30</code></li>
 <li>ZFWCG/ZFW: <code>27.0/58.5</code> · BLOCK: <code>9.8</code> (t) · V1/VR/V2: <code>142</code> · FLAPS/THS: <code>1/UP0.5</code> · FLEX: <code>45</code></li>
 <li>${L==='en'?'Waypoints':'Pontos'}: ${L==='en'?'airport, VOR/NDB ident, lat/long':'aeroporto, sigla de VOR/NDB, lat/long'} <code>2330.0S/04630.0W</code> ${L==='en'?'or place/bearing/distance':'ou ponto/rumo/distância'} <code>SBGR/090/20</code></li>
 <li>${L==='en'?'Constraints (right LSK on F-PLN)':'Restrições (LSK direita no F-PLN)'}: <code>250/</code> · <code>/FL100</code> · <code>250/5000</code> · CLR + LSK ${L==='en'?'deletes':'apaga'}</li>
 <li>${L==='en'?'Physical keyboard works: letters, numbers, /, space; Backspace = CLR.':'O teclado do computador funciona: letras, números, /, espaço; Backspace = CLR.'}</li></ul></details>`;
const render=()=>{root.querySelector('#mc-l').innerHTML=svg();root.querySelector('#mc-r').innerHTML=`<p class="note hl6">${L==='en'?'ND — PLAN mode (flight plan)':'ND — modo PLAN (plano de voo)'}</p>${nd()}<div style="margin-top:10px">${side()}</div>${help()}`};
/* teclas */
const press=k=>{if(k.startsWith('ky-')){let c=k.slice(3);c=c==='SP'?' ':c==='PM'?'-':c;if(st.msg){st.msg='';}if(st.sp==='CLR')st.sp='';if(st.sp.length<22)st.sp+=c}
 else if(k==='mk-CLR'){if(st.msg)st.msg='';else if(st.sp)st.sp=st.sp.slice(0,-1)||'';else st.sp='CLR'}
 else if(k==='mk-OVFY'){if(!st.sp)st.sp='Δ'}
 else if(k.startsWith('lsk-')){const p=P[st.pg]();const f=p.lsk&&p.lsk[k.slice(4)];if(f)f();}
 else if(['mk-PREV','mk-NEXT','mk-UP','mk-DN'].includes(k)){const p=P[st.pg]();const f=p.lsk&&p.lsk[k.slice(3)];if(f)f();else if(st.pg==='PERF'){st.sub=(st.sub+(k==='mk-NEXT'?1:5))%6}}
 else if(k.startsWith('mk-')){const pg=k.slice(3);if(P[pg]){st.pg=pg==='INIT'?'INITA':pg;st.sub=0;if(pg==='AIRPORT'){st.pg='AIRPORT'}}else if(pg==='ATC'||pg==='BLANK'||pg==='BLANK2'||pg==='BRT'||pg==='DIM'){}}
 render()};
const onKey=e=>{if(!root||!root.isConnected){window.removeEventListener('keydown',onKey);return}if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key;let id=null;
 if(/^[a-zA-Z0-9]$/.test(k))id='ky-'+k.toUpperCase();else if(k==='/')id='ky-/';else if(k==='.')id='ky-.';else if(k===' ')id='ky-SP';else if(k==='-')id='ky-PM';else if(k==='Backspace')id='mk-CLR';
 if(id){e.preventDefault();press(id)}};
const exampleFill=()=>{st=BLANK();st.pg='INITA';const put=(v,k)=>{st.sp=v;press(k)};put('SBGR/SBGL','lsk-R1');put('SBRJ','lsk-L2');put('NEO123','lsk-L3');put('30','lsk-L5');put('FL290','lsk-L6');st.irs=1;st.pg='FPLN';render()};
const open=(c,lang)=>{L=lang;root=c;st=BLANK();
 c.innerHTML=`<style>.mcg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}@media(max-width:860px){.mcg{grid-template-columns:1fr}}.mcg .sym{cursor:pointer}.mcg code{background:#16191d;padding:1px 5px;border-radius:4px}</style>
 <p class="note" style="margin-top:0">${L==='en'?'Free practice MCDU with Brazilian airports, runways and navaids (public data). SIDs/STARs: in production. Simplified fuel and speed model — training only.':'MCDU de prática livre com aeroportos, pistas e auxílios do Brasil (dados públicos). SIDs/STARs: em construção. Modelo simplificado de combustível e velocidades — só para treinamento.'}</p>
 <div class="row" style="gap:8px;margin-bottom:10px"><button id="mc-rs">${L==='en'?'Reset MCDU':'Reiniciar MCDU'}</button><button id="mc-ex">${L==='en'?'Load example SBGR→SBGL':'Carregar exemplo SBGR→SBGL'}</button></div>
 <div class="mcg"><div id="mc-l"></div><div id="mc-r"></div></div>`;
 c.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k){press(k.dataset.k);return}if(e.target.id==='mc-rs'){st=BLANK();render()}if(e.target.id==='mc-ex'){exampleFill()}});
 window.removeEventListener('keydown',onKey);window.addEventListener('keydown',onKey);render()};
return {open,hush:()=>{window.removeEventListener('keydown',onKey)},title:l=>l==='en'?'MCDU simulator — NEOSIMBR free practice':'Simulador de MCDU — prática livre NEOSIMBR',_st:()=>st,_press:k=>press(k)};
})();
