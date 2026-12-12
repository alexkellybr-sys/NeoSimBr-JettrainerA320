/* Pedestal A320 — desenho NEOSIMBR na disposição do avião (reutilizável pelos capítulos). */
window.NEO_PED=(()=>{
const F='font-family="Saira,Arial,sans-serif"',PB='#5d7389',PBd='#4a5f74',LB='#eef2f5',HL='#ffd21f',AMB='#ffb547',G='#2fd47a',A='#ffb020',CY='#22c8ec';
const zt=(x,y,s,sz=9,c=LB,a='middle',w=700)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${sz}" font-weight="${w}" text-anchor="${a}" ${F}>${String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`;
const scr=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="#8fa0b0" stroke="#2c3843"/><line x1="${x-2.5}" y1="${y-2.5}" x2="${x+2.5}" y2="${y+2.5}" stroke="#2c3843" stroke-width="1.2"/>`;
const pan=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${PB}" stroke="#2c3843" stroke-width="2"/>`+scr(x+8,y+8)+scr(x+w-8,y+8)+scr(x+8,y+h-8)+scr(x+w-8,y+h-8)+(t?zt(x+w/2,y+14,t,9.5):'');
const lcd=(x,y,w,h,s,c=AMB,sz=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#07090c" stroke="#1d242c"/>`+zt(x+w/2,y+h/2+sz*.36,s,sz,c,'middle',700);
const knob=(x,y,r=11,ang=0)=>{const a=(ang-90)*Math.PI/180;return `<circle cx="${x}" cy="${y}" r="${r+3}" fill="#2c3843"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#pd-kn)"/><line x1="${x}" y1="${y}" x2="${x+(r-1)*Math.cos(a)}" y2="${y+(r-1)*Math.sin(a)}" stroke="#2c3843" stroke-width="2.5"/>`};
const key=(id,x,y,w,h,l,H,sz=7.5,lit)=>`<g ${id?`data-id="${id}" class="sym"`:''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#1b2128" stroke="${id&&H(id)?HL:'#0c0f12'}" stroke-width="${id&&H(id)?2.5:1}"/>${zt(x+w/2,y+h/2+3,l,sz,lit||LB)}</g>`;
/* seletor rotativo com posições clicáveis (key-valor) */
const rsel=(st,H,key_,x,y,lab,pos)=>{let s=zt(x,y-28,lab,8);const cur=st?st[key_]:pos[1][0];const p=pos.find(q=>q[0]===cur)||pos[1];
 pos.forEach(([v,l,a])=>{const r=(a-90)*Math.PI/180,lx=x+24*Math.cos(r),ly=y+24*Math.sin(r)+3,id=key_+'-'+v;s+=`<g data-id="${id}" class="sym"><rect x="${lx-16}" y="${ly-9}" width="32" height="13" rx="3" fill="${H(id)?'#ffd21f55':'#ffffff00'}" stroke="${H(id)?HL:'none'}"/>${zt(lx,ly,l,6.8,cur===v?'#fff':'#c9d2da','middle',cur===v?800:600)}</g>`});
 return s+knob(x,y,11,p[2])};
/* MCDU compacto: 6 prompts clicáveis na tela */
const mcdu=(x,n,H,prompts,fail)=>{let s=pan(x,10,250,330,'');s+=`<rect x="${x+30}" y="22" width="190" height="130" rx="4" fill="#020406" stroke="#1b2026" stroke-width="3"/>`;
 if(fail)s+=zt(x+125,90,'',10);else(prompts||[]).forEach(([id,l,c],i)=>{const left=i%2===0,yy=46+Math.floor(i/2)*36;s+=`<g data-id="${id}" class="sym"><rect x="${left?x+34:x+126}" y="${yy-14}" width="90" height="22" rx="2" fill="${H(id)?'#ffd21f33':'#ffffff00'}" stroke="${H(id)?HL:'none'}"/>${zt(left?x+38:x+216,yy+2,l,9,c||'#fff',left?'start':'end')}</g>`});
 if(fail)s+=`<rect x="${x+8}" y="170" width="20" height="30" rx="2" fill="#1b2128"/>`+zt(x+18,190,'FAIL',6,A);
 for(let i=0;i<6;i++){s+=`<rect x="${x+12}" y="${30+i*20}" width="14" height="10" rx="2" fill="#1b2128"/><rect x="${x+224}" y="${30+i*20}" width="14" height="10" rx="2" fill="#1b2128"/>`}
 ['DIR','PROG','PERF','INIT','DATA','','F-PLN','RAD','FUEL','SEC','ATC','MENU'].forEach((l,i)=>{s+=key(null,x+20+(i%6)*36,162+Math.floor(i/6)*22,32,18,l,H,6.5)});
 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((l,i)=>{s+=key(null,x+110+(i%5)*26,210+Math.floor(i/5)*20,22,16,l,H,7)});
 '123456789.0'.split('').forEach((l,i)=>{s+=`<circle cx="${x+30+(i%3)*24}" cy="${218+Math.floor(i/3)*24}" r="9" fill="#1b2128"/>`+zt(x+30+(i%3)*24,221+Math.floor(i/3)*24,l,7)});
 return s+zt(x+125,334,'MCDU '+n,7.5,'#cfd8df')};
const rmp=(x,y,n,st,H,ctl)=>{let s=pan(x,y,250,128,'');const on=ctl&&st.rmpNav,ils=on&&st.rmpIls;
 s+=lcd(x+14,y+12,96,26,ils?st.ilsF:(n===1?'118.10':'126.15'))+lcd(x+140,y+12,96,26,ils?(st.stbyMode==='C'?'C-'+String(st.ilsC).padStart(3,'0'):st.stbyF):(n===1?'129.30':'118.02'))+zt(x+62,y+50,'ACTIVE',6.5)+zt(x+188,y+50,'STBY/CRS',6.5);
 s+=`<g ${ctl?'data-id="rmp-xfer" class="sym"':''}><rect x="${x+112}" y="${y+16}" width="26" height="18" rx="3" fill="#1b2128" stroke="${ctl&&H('rmp-xfer')?HL:'#0c0f12'}"/>${zt(x+125,y+29,'⇆',10,G)}</g>`;
 ['VHF1','VHF2','VHF3'].forEach((l,i)=>s+=key(null,x+14+i*34,y+58,30,16,l,H,6.5));['HF1','SEL','HF2','AM'].forEach((l,i)=>s+=key(null,x+14+i*34,y+78,30,16,l,H,6.5));
 s+=`<circle cx="${x+210}" cy="${y+80}" r="16" fill="url(#pd-kn)" stroke="#2c3843"/>`;if(ctl)s+=`<g data-id="rmp-dn" class="sym"><rect x="${x+172}" y="${y+64}" width="16" height="32" fill="#ffffff00" stroke="${H('rmp-dn')?HL:'none'}"/>${zt(x+180,y+84,'−',11)}</g><g data-id="rmp-up" class="sym"><rect x="${x+232}" y="${y+64}" width="16" height="32" fill="#ffffff00" stroke="${H('rmp-up')?HL:'none'}"/>${zt(x+240,y+84,'+',11)}</g>`;
 s+=zt(x+125,y+104,'STBY NAV',6.5);[['rmpNav','NAV'],['rmp-VOR','VOR'],['rmpIls','ILS'],['rmp-MLS','MLS'],['rmp-ADF','ADF'],['rmp-BFO','BFO']].forEach(([id,l],i)=>{const lit=(id==='rmpNav'&&on)||(id==='rmpIls'&&ils);s+=key(ctl?id:null,x+14+i*36,y+108,32,15,l+(lit?' ●':''),H,6.5,lit?G:LB)});
 return s};
const acp=(x,y,H)=>{let s=pan(x,y,250,120,'');['CALL','CALL','CALL','CALL','CALL','MECH','ATT'].forEach((l,i)=>s+=key(null,x+12+i*33,y+12,29,12,l,H,5.8));
 ['VHF1','VHF2','VHF3','HF1','HF2','INT','CAB'].forEach((l,i)=>{s+=zt(x+26+i*33,y+36,l,5.8)+knob(x+26+i*33,y+50,8)});s+=knob(x+40,y+82,7)+key(null,x+80,y+74,30,14,'VOICE',H,5.8)+key(null,x+116,y+74,30,14,'RESET',H,5.8)+knob(x+170,y+82,9)+zt(x+170,y+70,'PA',5.8);
 ['VOR1','VOR2','MKR','ILS','MLS','ADF1','ADF2'].forEach((l,i)=>{s+=zt(x+26+i*33,y+100,l,5.8)+knob(x+26+i*33,y+110,6)});return s};
/* manetes */
const levers=(x,y,st)=>{const DY={TOGA:40,FLX:80,CL:120,IDLE:170,REV:215};let s=`<rect x="${x}" y="${y}" width="220" height="290" rx="8" fill="${PBd}" stroke="#2c3843" stroke-width="2"/>`;
 s+=`<rect x="${x+40}" y="${y+20}" width="140" height="250" rx="10" fill="#c7cdd3" stroke="#7b8a97"/>`;Object.entries(DY).forEach(([k,d])=>{s+=`<line x1="${x+44}" y1="${y+d}" x2="${x+176}" y2="${y+d}" stroke="#7b8a97"/>`+zt(x+20,y+d+3,k==='FLX'?'FLX':k,6.8,'#e7eef9')});
 const l1=(st&&st.lev1)||'CL',l2=(st&&st.lev2)||'CL';[[l1,x+80],[l2,x+140]].forEach(([l,cx])=>{const yy=y+(DY[l]||120);s+=`<rect x="${cx-24}" y="${yy-14}" width="48" height="26" rx="6" fill="#e9edf0" stroke="#5b6b78" stroke-width="2"/><rect x="${cx-22}" y="${yy-14}" width="6" height="26" fill="#c41e1e"/>`});
 s+=`<rect x="${x+6}" y="${y+60}" width="10" height="200" rx="4" fill="#e9edf0"/><rect x="${x+204}" y="${y+60}" width="10" height="200" rx="4" fill="#e9edf0"/>`+zt(x+110,y+284,'A/THR',7,'#2c3843');return s};
const svg=(st,H,L,opts={})=>{H=H||(()=>false);const o=opts;let g=`<defs><radialGradient id="pd-kn" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".7" stop-color="#cfd6dc"/><stop offset="1" stop-color="#9aa6b0"/></radialGradient></defs><rect x="0" y="0" width="760" height="1000" rx="14" fill="#33414f"/>`;
 g+=mcdu(10,1,H,o.mcdu1,st&&st.fmgcF)+mcdu(500,2,H,null,st&&st.fmgcF);
 /* SWITCHING */
 g+=pan(268,10,224,118,'SWITCHING');g+=rsel(st,H,'attHdg',296,72,'ATT HDG',[['CAPT3','CAPT 3',-45],['NORM','NORM',0],['FO3','F/O 3',45]])+rsel(st,H,'airData',352,72,'AIR DATA',[['CAPT3','CAPT 3',-45],['NORM','NORM',0],['FO3','F/O 3',45]])+rsel(null,H,'eis',408,72,'EIS DMC',[['C','CAPT 3',-45],['N','NORM',0],['F','F/O 3',45]])+rsel(null,H,'xfr',464,72,'ECAM/ND XFR',[['C','CAPT',-45],['N','NORM',0],['F','F/O',45]]);
 /* ECAM CP */
 g+=pan(268,132,224,150,'');g+=zt(300,148,'ECAM',9)+zt(300,162,'UPPER DISPLAY',6)+knob(300,184,10)+zt(300,212,'LOWER DISPLAY',6)+knob(300,234,10);
 g+=key(null,330,144,40,18,'T.O CONFIG',H,6)+`<rect x="420" y="144" width="40" height="18" rx="3" fill="#1b2128"/>`+zt(440,156,'EMER CANC',5.6,'#ff6b6b');
 const ek=['ENG','BLEED','PRESS','ELEC','HYD','FUEL','APU','COND','DOOR','WHEEL','F/CTL','ALL'];ek.forEach((k,i)=>{const id='ecp-'+(k==='F/CTL'?'FCTL':k);g+=key(o.ecp?id:null,330+(i%6)*26,172+Math.floor(i/6)*26,23,20,k,H,5.2,st&&st.sd===id.slice(4)?G:LB)});
 [['ecp-CLR','CLR',A],['ecp-STS','STS',LB],['ecp-RCL','RCL',LB],['ecp-CLR','CLR',A]].forEach(([id,l,c],i)=>g+=key(o.ecp?id:null,330+i*40,226+(i%3?0:0),34,20,l,H,7,c));
 /* RMP e manetes */
 g+=rmp(10,348,1,st,H,o.rmp)+rmp(500,348,2,st,H,false)+levers(270,290,st);
 g+=acp(10,482,H)+acp(500,482,H);
 /* luzes e outros */
 g+=pan(10,608,250,70,'');g+=zt(50,622,'FLOOD LT',6.5)+zt(50,630,'MAIN PNL',5.5)+knob(50,652,10)+zt(125,622,'INTEG LT',6.5)+zt(125,630,'MAIN PNL & PED',5.5)+knob(125,652,10)+zt(205,622,'DOOR',6.5)+zt(205,630,'UNLOCK',6.5)+`<circle cx="205" cy="654" r="10" fill="#1b2128" stroke="#0c0f12"/>`;
 g+=pan(500,608,250,70,'');g+=zt(540,622,'FLOOD LT',6.5)+zt(540,630,'PED',5.5)+knob(540,652,10)+zt(625,622,'AIDS',6.5)+`<circle cx="625" cy="654" r="10" fill="#1b2128"/>`+zt(705,622,'DFDR',6.5)+`<circle cx="705" cy="654" r="10" fill="#1b2128"/>`;
 /* WX RADAR */
 g+=pan(10,686,250,110,'WX RADAR');const wxOn=st?st.wx:1;g+=`<g data-id="${o.wx?'wx':''}" class="sym"><rect x="24" y="704" width="44" height="30" rx="3" fill="#1b2128" stroke="${o.wx&&H('wx')?HL:'#0c0f12'}" stroke-width="${o.wx&&H('wx')?2.5:1}"/>${zt(46,716,'SYS',6.5)}${zt(46,729,wxOn?'ON':'OFF',8,wxOn?G:'#fff')}</g>`;
 g+=o.wx?rsel(st,H,'wxm',140,750,'MODE',[['WX','WX',-45],['WX/TURB','TURB',0],['MAP','MAP',45]]):'';g+=zt(46,760,'GAIN',6.5)+knob(46,778,8)+zt(214,712,'TILT',6.5)+knob(214,738,11);
 if(o.wx)g+=`<g data-id="tilt-dn" class="sym"><rect x="188" y="756" width="20" height="18" rx="3" fill="#1b2128" stroke="${H('tilt-dn')?HL:'#0c0f12'}"/>${zt(198,769,'−',10)}</g><g data-id="tilt-up" class="sym"><rect x="220" y="756" width="20" height="18" rx="3" fill="#1b2128" stroke="${H('tilt-up')?HL:'#0c0f12'}"/>${zt(230,769,'+',10)}</g>`+zt(214,790,(st.tilt>0?'+':'')+st.tilt.toFixed(1)+'°',7,AMB);
 /* ENG */
 g+=pan(268,590,224,130,'ENG');[[300,1],[460,2]].forEach(([cx,n])=>{const on=st&&st['m'+n]!==undefined?st['m'+n]:1;g+=zt(cx,622,'ENG',7)+zt(cx,634,n,9)+`<rect x="${cx-12}" y="640" width="24" height="56" rx="5" fill="#2c3843"/><rect x="${cx-9}" y="${on?644:670}" width="18" height="22" rx="4" fill="url(#pd-kn)"/>`+`<rect x="${cx+(n===1?22:-46)}" y="650" width="24" height="30" rx="2" fill="#1b2128"/>`+zt(cx+(n===1?34:-34),662,'FIRE',5.5,'#4a2a2a')+zt(cx+(n===1?34:-34),675,'FAULT',5.5,'#3a3326')});
 g+=zt(380,628,'MODE',7)+zt(350,646,'CRANK',5.8)+zt(380,640,'NORM',5.8)+zt(410,646,'IGN/START',5.8)+knob(380,672,14);
 /* ATC/TCAS */
 g+=pan(500,686,250,110,'ATC');const fail=st&&st.xpdr===1&&st.atc1F;g+=lcd(600,700,70,24,fail?'':(st?st.code:'2000'),AMB,14)+zt(540,708,'ATC FAIL',6,fail?A:'#3a3326');
 g+=o.atc?rsel(st,H,'xpdr',560,766,'SYS',[[1,'1',-30],[2,'2',30]]):'';g+=o.atc?rsel(st,H,'tcas',700,766,'TCAS',[['STBY','STBY',-45],['TA','TA',0],['TA/RA','TA/RA',45]]):'';g+=key(null,618,770,36,16,'IDENT',H,6.5);
 /* speed brake, trim, park brk, flaps */
 g+=pan(268,724,224,40,'');g+=zt(380,748,L==='en'?'(lower pedestal)':'(pedestal inferior)',7,'#cfd8df');
 g+=pan(150,804,150,180,'SPEED BRAKE');g+=`<rect x="214" y="830" width="22" height="120" rx="6" fill="#1b2128"/><rect x="206" y="836" width="38" height="24" rx="5" fill="#2a2f35" stroke="#11161b"/>`+zt(178,846,'RET',7)+zt(178,890,'1/2',7)+zt(178,940,'FULL',7);
 g+=pan(305,804,150,180,'');g+=zt(380,820,'RUD TRIM',7.5)+lcd(318,830,52,24,'L 0.0',AMB,10)+knob(410,846,14)+zt(330,872,'RESET',6)+`<circle cx="340" cy="886" r="8" fill="#1b2128"/>`;
 const pk=st&&st.pk;g+=zt(380,912,'PARKING BRK',7)+zt(380,922,'PULL & TURN',5.8)+`<g ${o.pk?'data-id="pk" class="sym"':''}><circle cx="380" cy="952" r="22" fill="#2c3843" stroke="${o.pk&&H('pk')?HL:'#1b232c'}" stroke-width="2"/><rect x="${pk?362:374}" y="${pk?946:932}" width="${pk?36:12}" height="${pk?12:40}" rx="4" fill="#c41e1e"/></g>`;
 g+=pan(460,804,150,180,'FLAPS');g+=`<rect x="524" y="830" width="22" height="120" rx="6" fill="#1b2128"/><rect x="514" y="${st&&st.flaps!=null?836+st.flaps*28:836}" width="42" height="26" rx="5" fill="#e9edf0" stroke="#5b6b78"/>`+['0','1','2','3','FULL'].map((l,i)=>zt(588,842+i*28,l,7)).join('');
 return `<svg viewBox="0 0 760 1000" style="width:100%;display:block;touch-action:manipulation" role="img" aria-label="Pedestal A320 NEOSIMBR">${g}</svg>`};
return {svg};
})();
