escalar:{setup(r){const A=[1,-3,2,4],st={A,m1:setMat($('[data-m1]',r),A,2),av:$('[data-av]',r),ao:$('[data-ao]',r),sl:$('[data-al]',r),sw:false,a:-2};setMat($('[data-m0]',r),A,2);
    st.upd=fl=>{st.av.textContent=fmt(st.a);st.ao.textContent=fmt(st.a);st.m1.forEach((c,i)=>c.textContent=fmt(st.a*A[i]));if(fl)flashCells(st.m1);};
    st.sl.oninput=()=>{st.sw=false;st.a=+st.sl.value;st.upd(true);};
    $('[data-sweep]',r).onclick=()=>{st.sw=true;st.a=-3;};
    $('[data-ex]',r).onclick=()=>{st.sw=false;st.a=-2;st.sl.value=-2;st.upd(true);};
    st.upd(false);return st;},
  frame(st,dt){if(!st.sw)return;st.a=Math.min(3,st.a+dt*1.2);if(st.a>=3)st.sw=false;st.sl.value=st.a;st.upd(false);},
  reset(st){st.sw=true;st.a=-3;}},

matvec:{setup(r){const[P]=planes(r),st={P,s1:$('[data-x1]',r),s2:$('[data-x2]',r),o1:$('[data-o1]',r),o2:$('[data-o2]',r),ro:$('[data-ro]',r),prog:2,anim:false,key:''};
    st.draw=()=>{const x1=+st.s1.value,x2=+st.s2.value,a=[x1,3*x1],rr=[a[0]+2*x2,a[1]+4*x2];
      P.fit([[0,0],a,rr,[1,3],[2,4],[2*x2,4*x2]],1.25);P.clear();P.grid(I2,GRID,1,P.scale<12?5:P.scale<24?2:1);P.axes();
      P.line(1,3,C1,1,[5,5],.35);P.line(2,4,C2,1,[5,5],.35);P.arrow(0,0,1,3,C1,2,'c₁');P.arrow(0,0,2,4,C2,2,'c₂');
      const t1=Math.min(1,st.prog),t2=cl(st.prog-1);
      if(t1>0)P.arrow(0,0,a[0]*t1,a[1]*t1,C1,3.4,'x₁c₁','mid');
      if(t2>0)P.arrow(a[0],a[1],a[0]+2*x2*t2,a[1]+4*x2*t2,C2,3.4,'x₂c₂','mid');
      if(st.prog>=2){P.arrow(0,0,rr[0],rr[1],RES,3.6,'Ax');P.dot(rr[0],rr[1],5,RES);}
      st.o1.textContent=fmt(x1);st.o2.textContent=fmt(x2);const key=x1+','+x2;
      if(key!==st.key){st.key=key;tex(st.ro,`A\\vet{x}=${fmt(x1).replace('−','-')}\\textcolor{#1F6FB2}{\\begin{bmatrix}1\\\\3\\end{bmatrix}}+${fmt(x2).replace('−','-')}\\textcolor{#EB811B}{\\begin{bmatrix}2\\\\4\\end{bmatrix}}=\\textcolor{#14A33A}{\\begin{bmatrix}${rr[0]}\\\\${rr[1]}\\end{bmatrix}}`,true);}};
    st.s1.oninput=st.s2.oninput=()=>{st.anim=false;st.prog=2;st.draw();};
    $('[data-play]',r).onclick=()=>{st.prog=0;st.anim=true;};
    $('[data-ex]',r).onclick=()=>{st.s1.value=5;st.s2.value=1;st.prog=0;st.anim=true;};
    st.draw();return st;},
  frame(st,dt){if(!st.anim)return;st.prog=Math.min(2,st.prog+dt/1.3);if(st.prog>=2)st.anim=false;st.draw();},
  reset(st){st.prog=0;st.anim=true;}},

transform:{setup(r){const[P]=planes(r),ins=$$('input.num',r),st={P,ins,M:[2,0,0,3],tw:null,info:$('[data-info]',r),th:$('[data-th]',r)};
    st.sync=()=>ins.forEach((el,i)=>{if(document.activeElement!==el)el.value=+st.M[i].toFixed(2);});
    st.draw=()=>{const M=st.M,[a,b,c,d]=M,det=a*d-b*c,eps=1e-6,rk=Math.abs(det)>eps?2:(Math.hypot(a,b,c,d)>eps?1:0);let ker,im,kd,id;
      if(rk===2){ker='{0}';im='ℝ²';}else if(rk===0){ker='ℝ²';im='{0}';}
      else{kd=Math.hypot(a,b)>eps?[-b,a]:[-d,c];id=Math.hypot(a,c)>eps?[a,c]:[b,d];ker=`span{(${fmt(kd[0])}, ${fmt(kd[1])})}`;im=`span{(${fmt(id[0])}, ${fmt(id[1])})}`;}
      P.scale=Math.min(P.w,P.h)/10;P.cx=P.cy=0;P.clear();P.grid();P.axes();P.grid(M,'rgba(31,111,178,.35)',1.1);
      if(rk===1){P.line(id[0],id[1],RES,3.2);P.line(kd[0],kd[1],WARN,2.2,[7,6]);const kn=Math.hypot(...kd),inn=Math.hypot(...id);
        P.text('núcleo',kd[0]/kn*3.4,kd[1]/kn*3.4,WARN,{dx:8,font:'600 16px "Fira Sans", sans-serif'});P.text('imagem',id[0]/inn*3.4,id[1]/inn*3.4,RES,{dx:8,font:'600 16px "Fira Sans", sans-serif'});}
      P.poly([[0,0],ap(M,1,0),ap(M,1,1),ap(M,0,1)],det<0?WARNS:RESS,det<0?WARN:RES,1.5);
      const e1=ap(M,1,0),e2=ap(M,0,1);P.arrow(0,0,e1[0],e1[1],C1,3.2,'T(e₁)');P.arrow(0,0,e2[0],e2[1],C2,3.2,'T(e₂)');
      st.info.innerHTML=`<dt>T(e₁), T(e₂)</dt><dd><span style="color:${C1}">(${fmt(a)}, ${fmt(c)})</span>, <span style="color:${C2}">(${fmt(b)}, ${fmt(d)})</span></dd><dt>det(A)</dt><dd>${fmt(det)}${det<-eps?' <span class="t-warn" style="font-family:Fira Sans;font-size:14px">orientação invertida</span>':''}</dd><dt>Posto</dt><dd>${rk}</dd><dt>Núcleo</dt><dd class="t-warn">${ker}</dd><dt>Imagem</dt><dd class="t-res">${im}</dd><dt>Posto–nulidade</dt><dd>${2-rk} + ${rk} = 2</dd><dt>Invertível</dt><dd>${rk===2?'sim':'não'}</dd>`;};
    st.go=(T,dur=.9)=>{st.tw={from:st.M.slice(),to:T,t:0,dur};};
    const rot=()=>{const a=+st.th.value*Math.PI/180;return[Math.cos(a),-Math.sin(a),Math.sin(a),Math.cos(a)];};
    $$('[data-m]',r).forEach(b=>b.onclick=()=>st.go(b.dataset.m==='rot'?rot():b.dataset.m.split(',').map(Number)));
    st.th.oninput=()=>{$('[data-tho]',r).textContent=st.th.value+'°';st.tw=null;st.M=rot();st.draw();st.sync();};
    ins.forEach(el=>el.addEventListener('input',()=>{const v=ins.map(e=>parseFloat(e.value));if(v.every(Number.isFinite)){st.tw=null;st.M=v;st.draw();}}));
    $('[data-anim]',r).onclick=()=>{const T=st.M.slice();st.M=[1,0,0,1];st.go(T,1.4);};
    st.draw();st.sync();return st;},
  frame(st,dt){const w=st.tw;if(!w)return;w.t=Math.min(1,w.t+dt/w.dur);st.M=LM(w.from,w.to,E(w.t));st.draw();st.sync();if(w.t>=1)st.tw=null;},
  reset(st){const T=st.M.slice();st.M=[1,0,0,1];st.go(T,1.4);},
  load(st,T){st.M=[1,0,0,1];st.go(T,1.5);}},

sistemas:{setup(r){const[P]=planes(r),ins=$$('input.num',r),st={P,ins,V:[2,1,5,1,-1,1],tw:null,out:$('[data-out]',r)};
    st.sync=()=>ins.forEach((el,i)=>{if(document.activeElement!==el)el.value=+st.V[i].toFixed(2);});
    st.draw=()=>{const[a1,b1,c1,a2,b2,c2]=st.V;P.scale=Math.min(P.w,P.h)/12;P.cx=P.cy=0;P.clear();P.grid();P.axes();eqLine(P,a1,b1,c1,C1,3.2);eqLine(P,a2,b2,c2,C2,3);
      const det=a1*b2-a2*b1;let h;
      if(Math.abs(det)>1e-6){const x=(c1*b2-c2*b1)/det,y=(a1*c2-a2*c1)/det;P.dot(x,y,7,RES);P.text(`(${fmt(x)}, ${fmt(y)})`,x,y,RES,{dx:12,dy:-16,font:'500 18px KaTeX_Main, serif'});
        h=`<span class="status ok">Uma única solução: x = ${fmt(x)}, y = ${fmt(y)}</span><p style="margin:8px 0 0">det = ${fmt(det)} ≠ 0: as retas se cruzam em um ponto.</p>`;}
      else{const cons=Math.abs(a1*c2-a2*c1)<1e-6&&Math.abs(b1*c2-b2*c1)<1e-6;
        h=cons?'<span class="status ok">Infinitas soluções</span><p style="margin:8px 0 0">As duas equações descrevem a mesma reta.</p>':'<span class="status bad">Nenhuma solução</span><p style="margin:8px 0 0">det = 0 e as retas são paralelas distintas.</p>';}
      if(!st.tw)st.out.innerHTML=h;};
    ins.forEach(el=>el.addEventListener('input',()=>{const v=ins.map(e=>parseFloat(e.value)||0);st.tw=null;st.V=v;st.draw();}));
    $$('[data-sy]',r).forEach(b=>b.onclick=()=>{st.tw={from:st.V.slice(),to:b.dataset.sy.split(',').map(Number),t:0};});
    st.draw();st.sync();return st;},
  frame(st,dt){const w=st.tw;if(!w)return;w.t=Math.min(1,w.t+dt/.9);st.V=LM(w.from,w.to,E(w.t));if(w.t>=1){st.V=w.to.slice();st.tw=null;}st.draw();st.sync();}},

detinv:{setup(r){const[P]=planes(r),ins=$$('input.num',r),st={P,ins,M:[2,3,1,4],drag:-1,tw:null,ro:$('[data-ro]',r),key:''};
    st.sync=()=>ins.forEach((el,i)=>{if(document.activeElement!==el)el.value=+st.M[i].toFixed(2);});
    st.draw=()=>{const[a,b,c,d]=st.M,det=a*d-b*c;P.scale=Math.min(P.w,P.h)/11;P.cx=1.5;P.cy=1.5;P.clear();P.grid();P.axes();
      const pos=det>1e-9,neg=det<-1e-9;P.poly([[0,0],[a,c],[a+b,c+d],[b,d]],pos?RESS:neg?WARNS:null,pos?RES:neg?WARN:MUT,1.4);
      if(pos||neg)P.text(`área = |det| = ${fmt(Math.abs(det))}`,(a+b)/2,(c+d)/2,pos?RES:WARN,{align:'center',font:'500 18px KaTeX_Main, serif'});
      P.arrow(0,0,a,c,C1,3.2,'c₁');P.arrow(0,0,b,d,C2,3.2,'c₂');P.dot(a,c,8,'#fff',C1);P.dot(b,d,8,'#fff',C2);
      const key=st.M.map(v=>v.toFixed(2)).join();if(key===st.key)return;st.key=key;const f=v=>fmt(v,3).replace('−','-');
      let s=`\\det(A)=ad-bc=${f(a)}\\cdot${f(d)}-(${f(b)})(${f(c)})=\\mathbf{${f(det)}}`;
      if(Math.abs(det)>1e-9)s+=`\\\\[6pt] A^{-1}=\\frac{1}{${f(det)}}\\begin{bmatrix}${f(d)}&${f(-b)}\\\\${f(-c)}&${f(a)}\\end{bmatrix}=\\begin{bmatrix}${f(d/det)}&${f(-b/det)}\\\\${f(-c/det)}&${f(a/det)}\\end{bmatrix}`;
      tex(st.ro,`\\begin{gathered}${s}\\end{gathered}`,true);
      if(Math.abs(det)<=1e-9){const p=document.createElement('p');p.className='t-warn';p.style.cssText='font-family:Fira Sans,sans-serif;font-size:17px;margin:6px 0 0';p.textContent='det = 0: as colunas são paralelas, o plano é achatado numa reta e A não tem inversa. Ax = 0 passa a ter soluções não triviais.';st.ro.appendChild(p);}};
    const cv=P.ctx.canvas;
    cv.addEventListener('pointerdown',e=>{const[, ,px,py]=ptr(P,e);const[a,b,c,d]=st.M,tips=[[a,c],[b,d]];let best=-1,bd=26;tips.forEach((q,i)=>{const dd=Math.hypot(P.X(q[0])-px,P.Y(q[1])-py);if(dd<bd){bd=dd;best=i;}});st.drag=best;if(best>=0){st.tw=null;cv.setPointerCapture(e.pointerId);}});
    cv.addEventListener('pointermove',e=>{if(st.drag<0)return;let[x,y]=ptr(P,e);x=Math.round(x*2)/2;y=Math.round(y*2)/2;if(st.drag===0){st.M[0]=x;st.M[2]=y;}else{st.M[1]=x;st.M[3]=y;}st.draw();st.sync();});
    const end=()=>st.drag=-1;cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
    ins.forEach(el=>el.addEventListener('input',()=>{const v=ins.map(e=>parseFloat(e.value));if(v.every(Number.isFinite)){st.tw=null;st.M=v;st.draw();}}));
    $('[data-ex]',r).onclick=()=>{st.tw={from:st.M.slice(),to:[2,3,1,4],t:0};};
    st.draw();st.sync();return st;},
  frame(st,dt){const w=st.tw;if(!w)return;w.t=Math.min(1,w.t+dt/.7);st.M=LM(w.from,w.to,E(w.t));if(w.t>=1){st.M=w.to.slice();st.tw=null;}st.draw();st.sync();}},

jogo:{setup(r){const[P]=planes(r),st={P,s:$('[data-s]',r),f:$('[data-f]',r),info:$('[data-info]',r),lastInfo:0,caught:false,dragging:false};
    st.reset=()=>{st.npc={p:[4,2],f:[1,0]};st.tgt=[10,10];st.caught=false;};st.reset();
    const cv=P.ctx.canvas,setT=e=>{const[x,y]=ptr(P,e);st.tgt=[cl(x,0,16),cl(y,0,10)];};
    cv.addEventListener('pointerdown',e=>{st.dragging=true;cv.setPointerCapture(e.pointerId);setT(e);});
    cv.addEventListener('pointermove',e=>{if(st.dragging)setT(e);});
    cv.addEventListener('pointerup',()=>st.dragging=false);cv.addEventListener('pointercancel',()=>st.dragging=false);
    $('[data-reset]',r).onclick=st.reset;return st;},
  state(st){const d=[st.tgt[0]-st.npc.p[0],st.tgt[1]-st.npc.p[1]],n=Math.hypot(d[0],d[1]),dh=n>1e-9?[d[0]/n,d[1]/n]:[0,0],dot=st.npc.f[0]*dh[0]+st.npc.f[1]*dh[1],thr=Math.cos(+st.f.value*Math.PI/360);return{d,n,dh,dot,thr,seen:dot>=thr&&n>1e-9};},
  frame(st,dt){const S=this.state(st),npc=st.npc,ang=v=>Math.atan2(v[1],v[0]);
    if(dt>0){if(S.n<.5)st.caught=true;else{st.caught=false;let a=ang(npc.f);
      if(S.seen){let df=ang(S.dh)-a;df=Math.atan2(Math.sin(df),Math.cos(df));a+=Math.sign(df)*Math.min(Math.abs(df),3*dt);const s=+st.s.value;npc.p[0]+=dt*s*S.dh[0];npc.p[1]+=dt*s*S.dh[1];}
      else a+=.9*dt;npc.f=[Math.cos(a),Math.sin(a)];}}
    const P=st.P,c=P.ctx,T=this.state(st);P.scale=Math.min(P.w/17,P.h/11);P.cx=8;P.cy=5;P.clear();P.grid();P.poly([[0,0],[16,0],[16,10],[0,10]],null,'#C5CFD1',1.4);
    const px=P.X(npc.p[0]),py=P.Y(npc.p[1]),fa=ang(npc.f),h=+st.f.value*Math.PI/360;c.save();c.beginPath();c.moveTo(px,py);c.arc(px,py,1500,-(fa+h),-(fa-h));c.closePath();c.fillStyle=T.seen?RESS:'rgba(31,111,178,.10)';c.fill();c.restore();
    P.seg(npc.p[0],npc.p[1],st.tgt[0],st.tgt[1],MUT,1.3,[5,5]);P.text('d',(npc.p[0]+st.tgt[0])/2,(npc.p[1]+st.tgt[1])/2,MUT,{dx:8,dy:-8,font:MF});
    P.arrow(npc.p[0],npc.p[1],npc.p[0]+npc.f[0]*1.6,npc.p[1]+npc.f[1]*1.6,C1,3.2,'f̂');
    if(T.seen&&!st.caught){const s=+st.s.value*.6;P.arrow(npc.p[0],npc.p[1],npc.p[0]+T.dh[0]*s,npc.p[1]+T.dh[1]*s,RES,3.2,'v');}
    P.dot(npc.p[0],npc.p[1],10,C1);P.text('NPC',npc.p[0],npc.p[1],C1,{dy:22,align:'center'});
    const tx=P.X(st.tgt[0]),ty=P.Y(st.tgt[1]);c.save();c.translate(tx,ty);c.rotate(Math.PI/4);c.fillStyle=C2;c.fillRect(-8,-8,16,16);c.restore();P.text('alvo',st.tgt[0],st.tgt[1],C2,{dy:22,align:'center'});
    const now=performance.now();if(now-st.lastInfo>100){st.lastInfo=now;$('[data-so]',st.info.parentNode).textContent=fmt(+st.s.value,1);$('[data-fo]',st.info.parentNode).textContent=st.f.value+'°';
      st.info.innerHTML=`<dt>p<sub>NPC</sub></dt><dd>(${fmt(npc.p[0])}, ${fmt(npc.p[1])})</dd><dt>p<sub>alvo</sub></dt><dd>(${fmt(st.tgt[0])}, ${fmt(st.tgt[1])})</dd><dt>d, ‖d‖</dt><dd>(${fmt(T.d[0])}, ${fmt(T.d[1])}), ${fmt(T.n)}</dd><dt>d̂</dt><dd>(${fmt(T.dh[0])}, ${fmt(T.dh[1])})</dd><dt>f̂ · d̂</dt><dd>${fmt(T.dot,3)} ${T.seen?'≥':'<'} cos(${st.f.value}°/2) = ${fmt(T.thr,3)}</dd><dt>Estado</dt><dd><span class="status ${st.caught||T.seen?'ok':'bad'}">${st.caught?'Alcançou o alvo':T.seen?'Alvo visível: perseguindo':'Fora do campo de visão: patrulhando'}</span></dd>`;}},
  reset(st){st.reset();}},

transforma:{setup(r){const[P]=planes(r),ins=$$('input.num',r),st={P,ins,M:[2,0,0,3],tw:null,x:[1,1],ro:$('[data-ro]',r),fam:null,name:'Escala',drag:false};
    const R=k=>$(`[data-r="${k}"]`,r),O=k=>$(`[data-o="${k}"]`,r);
    st.sync=()=>ins.forEach((el,i)=>{if(document.activeElement!==el)el.value=+st.M[i].toFixed(2);});
    const house=[[-.8,0],[.8,0],[.8,1],[0,1.7],[-.8,1]],door=[[-.5,0],[-.15,0],[-.15,.6],[-.5,.6]],win=[[.2,.35],[.55,.35],[.55,.7],[.2,.7]];
    st.draw=()=>{const M=st.M,[a,b,c,d]=M,det=a*d-b*c;P.scale=Math.min(P.w,P.h)/8;P.cx=0;P.cy=.5;P.clear();P.grid();P.axes();
      P.grid(M,'rgba(31,111,178,.33)',1.1);
      P.poly([[0,0],ap(M,1,0),ap(M,1,1),ap(M,0,1)],det<-1e-9?WARNS:RESS,null);
      P.poly(house,null,'#B9C4C6',1.3);const T=q=>q.map(p=>ap(M,p[0],p[1]));
      P.poly(T(house),C1S,C1,2.2);P.poly(T(door),RESS,RES,1.8);P.poly(T(win),C2S,C2,1.8);
      const e1=ap(M,1,0),e2=ap(M,0,1);P.arrow(0,0,e1[0],e1[1],C1,3,'T(e₁)');P.arrow(0,0,e2[0],e2[1],C2,3,'T(e₂)');
      const tx=ap(M,st.x[0],st.x[1]);P.arrow(0,0,st.x[0],st.x[1],MUT,2,'x','tip',.8);P.arrow(0,0,tx[0],tx[1],INK,3,'T(x)');P.dot(st.x[0],st.x[1],5,'#fff',MUT);
      const f=v=>fmt(v,2);
      st.ro.innerHTML=`<div>${st.name}</div><div>x = (${f(st.x[0])}, ${f(st.x[1])}) ⟶ T(x) = Ax = <b>(${f(tx[0])}, ${f(tx[1])})</b></div><div>T(e₁) = <span style="color:${C1}">(${f(a)}, ${f(c)})</span>, T(e₂) = <span style="color:${C2}">(${f(b)}, ${f(d)})</span></div><div>det(A) = ${f(det)}${Math.abs(det)<1e-9?' <span class="t-warn" style="font-family:Fira Sans;font-size:14px">o plano colapsa</span>':det<0?' <span class="t-warn" style="font-family:Fira Sans;font-size:14px">orientação invertida</span>':''}</div>`;};
    st.go=(T,dur=.9)=>{st.tw={from:st.M.slice(),to:T,t:0,dur};};
    const showFam=fm=>{st.fam=fm;$$('[data-fam]',r).forEach(el=>el.hidden=el.dataset.fam!==fm);};
    const famM={esc:()=>[+R('sx').value,0,0,+R('sy').value],rot:()=>{const t=+R('th').value*Math.PI/180;return[Math.cos(t),-Math.sin(t),Math.sin(t),Math.cos(t)];},
      cish:()=>[1,+R('k').value,0,1],cisv:()=>[1,0,+R('k').value,1]};
    const labels=()=>{O('sx').textContent=fmt(+R('sx').value,1);O('sy').textContent=fmt(+R('sy').value,1);O('th').textContent=R('th').value+'°';O('k').textContent=fmt(+R('k').value,1);};
    const names={id:'Identidade',esc:'Escala',rot:'Rotação',cish:'Cisalhamento horizontal',cisv:'Cisalhamento vertical',refx:'Reflexão no eixo x',refy:'Reflexão no eixo y',refd:'Reflexão na reta y = x',proj:'Projeção no eixo x'};
    const fixed={id:[1,0,0,1],refx:[1,0,0,-1],refy:[-1,0,0,1],refd:[0,1,1,0],proj:[1,0,0,0]};
    let cur='esc';
    $$('[data-p]',r).forEach(bt=>bt.onclick=()=>{cur=bt.dataset.p;st.name=names[cur];$$('[data-p]',r).forEach(x=>x.classList.toggle('primary',x===bt));
      showFam(cur==='esc'?'esc':cur==='rot'?'rot':(cur==='cish'||cur==='cisv')?'cis':null);st.go(fixed[cur]||famM[cur]());});
    $$('[data-r]',r).forEach(sl=>sl.oninput=()=>{labels();if(famM[cur]){st.tw=null;st.M=famM[cur]();st.draw();st.sync();}});
    ins.forEach(el=>el.addEventListener('input',()=>{const v=ins.map(e=>parseFloat(e.value));if(v.every(Number.isFinite)){st.tw=null;st.M=v;st.name='Matriz digitada';$$('[data-p]',r).forEach(x=>x.classList.remove('primary'));st.draw();}}));
    $('[data-anim]',r).onclick=()=>{const T=st.M.slice();st.M=[1,0,0,1];st.go(T,1.4);};
    const cv=P.ctx.canvas,setX=e=>{let[x,y]=ptr(P,e);st.x=[Math.round(x*2)/2,Math.round(y*2)/2];st.draw();};
    cv.addEventListener('pointerdown',e=>{st.drag=true;cv.setPointerCapture(e.pointerId);setX(e);});
    cv.addEventListener('pointermove',e=>{if(st.drag)setX(e);});
    cv.addEventListener('pointerup',()=>st.drag=false);cv.addEventListener('pointercancel',()=>st.drag=false);
    labels();showFam('esc');$('[data-p="esc"]',r).classList.add('primary');st.draw();st.sync();return st;},
  frame(st,dt){const w=st.tw;if(!w)return;w.t=Math.min(1,w.t+dt/w.dur);st.M=LM(w.from,w.to,E(w.t));st.draw();st.sync();if(w.t>=1)st.tw=null;},
  reset(st){const T=st.M.slice();st.M=[1,0,0,1];st.go(T,1.4);}}
