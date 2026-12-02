elementos:{dur:8,setup(r){const V=[[1,-2,4],[0,3,5]];return{V,cells:setMat($('[data-mat]',r),V.flat(),3),cap:$('[data-cap]',r),subt:$('[data-sub]',r),k:-2};},
  draw(s,t){const k=t<.4?-1:Math.min(5,Math.floor((t-.4)/1.25));if(k===s.k)return;s.k=k;
    s.cells.forEach((c,idx)=>{const i=idx/3|0,j=idx%3;c.className=k<0?'':idx===k?'hl-c':i===(k/3|0)?'hl-a':j===k%3?'hl-b':'';});
    if(k<0){tex(s.cap,'A\\in M_{2\\times3}(\\R)');s.subt.textContent='2 linhas e 3 colunas';}
    else{const i=(k/3|0)+1,j=k%3+1;tex(s.cap,`a_{${i}${j}}=${s.V[i-1][j-1]}`);s.subt.textContent=`linha ${i}, coluna ${j}`;}}},

linhascolunas:{dur:9,setup(r){const box=$('[data-dm]',r),V=[1,-2,4,0,3,5];
    const cells=V.map(v=>{const d=document.createElement('div');d.className='dc';d.textContent=fmt(v);box.appendChild(d);return d;});
    const bl=document.createElement('div');bl.className='brk l';const br=document.createElement('div');br.className='brk r';box.append(bl,br);
    const labs=['\\vet{r}_1^T','\\vet{r}_2^T','\\vet{c}_1','\\vet{c}_2','\\vet{c}_3'].map((s,i)=>{const d=document.createElement('div');d.className='lab';d.style.color=[C1,C2,C1,C2,RES][i];tex(d,s);box.appendChild(d);return d;});
    return{cells,bl,br,labs,W:660,H:470};},
  draw(s,t){const S=84,g=40,s1=E(sg(t,.6,1.6))-E(sg(t,3.6,4.4)),s2=E(sg(t,4.8,5.8))-E(sg(t,7.6,8.4));
    const W=3*S+2*s2*g,H=2*S+s1*g,ox=(s.W-W)/2,oy=(s.H-H)/2-10;
    const rc=['31,111,178','235,129,27'],cc=['31,111,178','235,129,27','20,163,58'];
    s.cells.forEach((c,idx)=>{const i=idx/3|0,j=idx%3;c.style.transform=`translate(${ox+j*(S+s2*g)}px,${oy+i*(S+s1*g)}px)`;
      c.style.background=s1>.01?`rgba(${rc[i]},${.2*s1})`:s2>.01?`rgba(${cc[j]},${.2*s2})`:'transparent';});
    Object.assign(s.bl.style,{left:ox-18+'px',top:oy-6+'px',height:H+12+'px'});Object.assign(s.br.style,{left:ox+W+4+'px',top:oy-6+'px',height:H+12+'px'});
    [0,1].forEach(i=>{const l=s.labs[i];l.style.left=ox-70+'px';l.style.top=oy+i*(S+s1*g)+S/2+'px';l.style.opacity=s1;});
    [0,1,2].forEach(j=>{const l=s.labs[2+j];l.style.left=ox+j*(S+s2*g)+S/2+'px';l.style.top=oy+H+44+'px';l.style.opacity=s2;});}},

diagonal:{dur:6.5,setup(r){const[P]=planes(r);P.scale=48;P.cx=2;P.cy=2;return{P};},
  draw(s,t){const P=s.P;P.clear();P.grid();P.seg(-9,0,9,0,'#A9B6B8',1.5);const fin=[2,5,-1],cols=[C1,C2,RES],mul=['×2','×5','×(−1)'];
    for(let k=0;k<3;k++){const g=E(sg(t,1+k*1.4,2.1+k*1.4)),v=L(1,fin[k],g),x=k+1;
      P.poly([[x-.3,0],[x+.3,0],[x+.3,v],[x-.3,v]],cols[k]+'40',cols[k],2);
      P.text(fmt(v,1),x,v,cols[k],{align:'center',dy:v>=0?-16:16,font:'500 20px KaTeX_Main, serif'});
      P.text('x'+sub(k+1),x,0,INK,{align:'center',dy:v>=0?20:-20,font:MF});
      if(g>0)P.text(mul[k],x+.42,L(1,fin[k],.5),cols[k],{font:'600 17px "Fira Sans", sans-serif',alpha:Math.min(1,g*3)});}}},

transposta:{dur:7,setup(r){const box=$('[data-dm]',r),V=[1,2,3,4,5,6];
    const cells=V.map((v,idx)=>{const d=document.createElement('div');d.className='dc';d.textContent=v;d.style.background=idx<3?'rgba(31,111,178,.18)':'rgba(235,129,27,.2)';box.appendChild(d);return d;});
    const bl=document.createElement('div');bl.className='brk l';const br=document.createElement('div');br.className='brk r';box.append(bl,br);
    const la=document.createElement('div'),lt=document.createElement('div');la.className=lt.className='lab';tex(la,'A=');tex(lt,'A^T=');box.append(la,lt);
    return{cells,bl,br,la,lt};},
  draw(s,t){const S=84,u=E(sg(t,1,2.6))-E(sg(t,4.6,6.2)),W=L(3*S,2*S,u),H=L(2*S,3*S,u),ox=(660-W)/2+40,oy=(470-H)/2;
    s.cells.forEach((c,idx)=>{const i=idx/3|0,j=idx%3,arc=Math.sin(Math.PI*u)*22*(j-i);
      const x=L(j*S,i*S,u)+arc,y=L(i*S,j*S,u)-arc;c.style.transform=`translate(${ox+x}px,${oy+y}px)`;});
    Object.assign(s.bl.style,{left:ox-18+'px',top:oy-6+'px',height:H+12+'px'});Object.assign(s.br.style,{left:ox+W+4+'px',top:oy-6+'px',height:H+12+'px'});
    [s.la,s.lt].forEach((l,k)=>{l.style.left=ox-80+'px';l.style.top=oy+H/2+'px';l.style.opacity=k?u:1-u;});}},

soma:{dur:6.4,setup(r){const A=[1,2,3,4],B=[5,6,7,8];return{A,B,a:setMat($('[data-a]',r),A,2),b:setMat($('[data-b]',r),B,2),c:setMat($('[data-c]',r),['?','?','?','?'],2),cap:$('[data-cap]',r),k:-2};},
  draw(s,t){const k=t<.5?-1:Math.min(3,Math.floor((t-.5)/1.3));if(k===s.k)return;s.k=k;
    s.a.forEach((c,i)=>c.className=i===k?'hl-a':'');s.b.forEach((c,i)=>c.className=i===k?'hl-b':'');
    s.c.forEach((c,i)=>{c.textContent=i<=k?s.A[i]+s.B[i]:'?';c.className=i===k?'hl-c':'';});
    if(k<0)tex(s.cap,'A+B=(a_{ij}+b_{ij})');else{const i=(k>>1)+1,j=(k&1)+1;tex(s.cap,`a_{${i}${j}}+b_{${i}${j}}=${s.A[k]}+${s.B[k]}=${s.A[k]+s.B[k]}`);}}},

matvec:{dur:7,setup(r){const[P]=planes(r);P.fit([[0,0],[5,15],[7,19],[-1,-1],[2,4]],1.18);return{P};},
  draw(s,t){const P=s.P;P.clear();P.grid(I2,GRID,1,2);P.axes();
    P.line(1,3,C1,1,[5,5],.35);P.line(2,4,C2,1,[5,5],.35);
    P.arrow(0,0,1,3,C1,2.2,'c₁');P.arrow(0,0,2,4,C2,2.2,'c₂');
    const g1=E(sg(t,1.2,3)),g2=E(sg(t,3.2,4.4)),g3=sg(t,4.6,5.2);
    if(g1>0)P.arrow(0,0,5*g1,15*g1,C1,3.5,'5c₁','mid');
    if(g2>0)P.arrow(5,15,5+2*g2,15+4*g2,C2,3.5,'1c₂','mid');
    if(g3>0){P.arrow(0,0,7,19,RES,3.8,'Ax = (7, 19)','tip',g3);P.dot(7,19,5,RES,null,g3);}}},

matmul:{dur:7.6,setup(r){const A=[1,2,3,4],B=[5,6,7,8],C=[19,22,43,50];return{A,B,C,a:setMat($('[data-a]',r),A,2),b:setMat($('[data-b]',r),B,2),c:setMat($('[data-c]',r),['?','?','?','?'],2),cap:$('[data-cap]',r),k:-2};},
  draw(s,t){const k=t<.5?-1:Math.min(3,Math.floor((t-.5)/1.7));if(k===s.k)return;s.k=k;
    s.a.forEach(c=>c.className='');s.b.forEach(c=>c.className='');
    s.c.forEach((c,i)=>{c.textContent=i<=k?s.C[i]:'?';c.className=i===k?'hl-c':'';});
    if(k<0){tex(s.cap,'(AB)_{ij}=\\sum_k a_{ik}b_{kj}');return;}
    const i=k>>1,j=k&1;s.a[i*2].className=s.a[i*2+1].className='hl-a';s.b[j].className=s.b[2+j].className='hl-b';
    tex(s.cap,`(AB)_{${i+1}${j+1}}=${s.A[i*2]}\\cdot${s.B[j]}+${s.A[i*2+1]}\\cdot${s.B[2+j]}=${s.C[k]}`);}},

naocomut:{dur:8,setup(r){const q=k=>$(`[data-${k}]`,r);return{o1:q('o1'),o2:q('o2'),ne:q('ne'),o3:q('o3'),o4:q('o4'),l1:q('l1'),l2:q('l2'),i1:q('i1'),i2:q('i2'),r1:q('r1'),r2:q('r2')};},
  draw(s,t){s.o1.style.opacity=sg(t,.2,.8);s.o2.style.opacity=sg(t,1.2,1.8);const n=sg(t,2.2,2.6);s.ne.style.opacity=n;s.ne.style.transform=`scale(${1+.18*Math.sin(Math.max(0,t-2.2)*5)*Math.exp(-Math.max(0,t-2.2))})`;
    s.o3.style.opacity=sg(t,2.6,3.1);s.o4.style.opacity=sg(t,3.4,3.9);s.l1.style.opacity=sg(t,3.8,4.3);s.l2.style.opacity=sg(t,5.4,5.9);
    const ok=t>4.6,bad=t>6.2;s.i1.classList.toggle('ok',ok);s.i2.classList.toggle('bad',bad);
    s.r1.innerHTML=ok?'<span class="ok-t">→ 3 = 3, resultado 2×1</span>':'';s.r2.innerHTML=bad?'<span class="bad-t">→ 1 ≠ 2, não definido</span>':'';}},

tl:{dur:7.5,setup(r){const[P]=planes(r);P.scale=44;P.cx=1.2;P.cy=1.4;return{P};},
  draw(s,t){const P=s.P,u=E(sg(t,1,3))-E(sg(t,6,7.3)),M=LM(I2,[2,0,0,3],u);P.clear();P.grid();P.axes();
    P.grid(M,'rgba(31,111,178,.35)',1.1);P.poly([[0,0],ap(M,1,0),ap(M,1,1),ap(M,0,1)],RESS,RES,1.5);
    const e1=ap(M,1,0),e2=ap(M,0,1),x=ap(M,1,1);
    P.arrow(0,0,e1[0],e1[1],C1,3.2,u>.5?'T(e₁)':'e₁');P.arrow(0,0,e2[0],e2[1],C2,3.2,u>.5?'T(e₂)':'e₂');
    P.arrow(0,0,x[0],x[1],INK,2.4,u>.5?'T(x) = (2, 3)':'x = (1, 1)');
    if(t>5.5&&u>.9)P.text('área = 6',1,1.5,RES,{align:'center',font:'500 19px "Fira Sans", sans-serif'});}},

colunas:{dur:8.5,setup(r){const[P]=planes(r);P.scale=62;P.cx=.9;P.cy=1;return{P};},
  draw(s,t){const P=s.P,A=[1.5,-.5,.5,1],a1=[1.5,.5],a2=[-.5,1];P.clear();
    const g=E(sg(t,5.2,7)),M=LM(I2,A,g);P.grid();P.axes();if(g>0)P.grid(M,'rgba(31,111,178,.35)',1.1);
    const m1=E(sg(t,.8,2)),m2=E(sg(t,2.3,3.5));
    const v1=[L(1,a1[0],m1),L(0,a1[1],m1)],v2=[L(0,a2[0],m2),L(1,a2[1],m2)];
    const fade=t<4?1:1-sg(t,4,4.6)*.75;
    P.arrow(0,0,v1[0],v1[1],C1,3.2,m1>.5?'T(e₁)':'e₁','tip',fade);P.arrow(0,0,v2[0],v2[1],C2,3.2,m2>.5?'T(e₂)':'e₂','tip',fade);
    if(m1>0&&m1<1)P.arrow(0,0,1,0,C1,1.5,null,'tip',.3);if(m2>0&&m2<1)P.arrow(0,0,0,1,C2,1.5,null,'tip',.3);
    const x=sg(t,4,4.8);if(x>0){const b1=ap(M,2,0),b2=ap(M,0,1),xx=ap(M,2,1);
      P.arrow(0,0,b1[0],b1[1],C1,3.6,g>.5?'2T(e₁)':'2e₁','mid',x);P.arrow(b1[0],b1[1],b1[0]+b2[0],b1[1]+b2[1],C2,3.6,g>.5?'T(e₂)':'e₂','mid',x);
      P.arrow(0,0,xx[0],xx[1],RES,3.8,g>.5?'T(x) = (2.5, 2)':'x = (2, 1)','tip',x);}}},

composicao:{dur:6,setup(r){return{Ps:planes(r).map(P=>{P.scale=50;P.cx=0;P.cy=.6;return P;})};},
  draw(s,t){const F=[[0,0],[.5,0],[.5,1],[1.2,1],[1.2,1.5],[.5,1.5],[.5,2],[1.5,2],[1.5,2.5],[0,2.5]];
    const T=[0,-1,1,0],S=[1,1,0,1],cfg=[[T,[1,-1,1,0],'T','S'],[S,[0,-1,1,1],'S','T']],p=E(sg(t,.5,2.3))+E(sg(t,2.8,4.6));
    s.Ps.forEach((P,k)=>{const[a,ab,n1,n2]=cfg[k],M=p<=1?LM(I2,a,p):LM(a,ab,p-1);P.clear();P.grid();P.axes();
      P.poly(F,null,'#B9C4C6',1.4);P.poly(F.map(q=>ap(M,q[0],q[1])),p<=1?C1S:C2S,p<=1?C1:C2,2.2);
      P.text(p<.02?'original':p<=1.02?'aplicando '+n1:'aplicando '+n2,-3.4,4,INK,{font:'500 15px "Fira Sans", sans-serif'});});}},

nucleo:{dur:8.5,setup(r){const[P]=planes(r);P.scale=480/14;P.cx=0;P.cy=0;const pts=[];for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)pts.push([i/4,j/4]);return{P,pts};},
  draw(s,t){const P=s.P,A=[1,2,2,4],u=E(sg(t,1.2,3.5))-E(sg(t,6.6,8)),M=LM(I2,A,u);P.clear();P.grid();P.axes();
    P.grid(M,'rgba(31,111,178,.25)',1);P.line(-2,1,WARN,2,[7,6],1-u*.7);P.line(1,2,RES,3.2,null,u);
    if(u>.6){P.text('Im(A)',2.6,5.2,RES,{font:'600 17px "Fira Sans", sans-serif',alpha:u});}
    P.text('ker(A)',-3.6,2.1,WARN,{font:'600 17px "Fira Sans", sans-serif',alpha:1-u*.6});
    s.pts.forEach(p=>{const k=Math.abs(p[0]+2*p[1])<1e-9,q=ap(M,p[0],p[1]);P.dot(q[0],q[1],k?6:3.6,k?WARN:C1,null,k?1:.75);});
    if(t>3.6&&u>.95)P.text('todo o núcleo vai para 0',0,0,WARN,{dx:14,dy:16,font:'500 15px "Fira Sans", sans-serif'});}},

tres:{dur:5.5,setup(r){return{Ps:planes(r).map(P=>{P.scale=44;P.cx=.6;P.cy=.8;return P;})};},
  draw(s,t){const g=E(sg(t,.6,2.4)),f=x=>(x+1)/2;
    s.Ps.forEach((P,k)=>{P.clear();P.grid();P.axes();P.seg(-10,f(-10),10,f(10),C1,3);
      if(k===0){const m=L(.5,-1,g);P.seg(-10,1+m*(-11),10,1+m*9,C2,3);const a=sg(t,2.2,2.6);if(a>0){P.dot(1,1,7,RES,null,a);P.text('(1, 1)',1,1,RES,{dx:12,dy:-14,font:'500 17px KaTeX_Main, serif',alpha:a});}}
      if(k===1){const o=L(0,2,g);P.seg(-10,f(-10)+o,10,f(10)+o,C2,3);if(g>.95)P.text('∅',2.8,-1.2,WARN,{font:'600 34px KaTeX_Main, serif',align:'center'});}
      if(k===2){const o=L(2,0,g);if(g>.97)P.seg(-10,f(-10),10,f(10),RES,9,null,.35);P.seg(-10,f(-10)+o,10,f(10)+o,C2,3,g>.97?[10,8]:null);}});}},

gauss:{dur:10.5,setup(r){const[P]=planes(r);P.scale=480/8.5;P.cx=1.6;P.cy=.6;
    const st=[[[2,1,5],[1,-1,1]],[[1,-1,1],[2,1,5]],[[1,-1,1],[0,3,3]],[[1,-1,1],[0,1,1]],[[1,0,2],[0,1,1]]],ch=[[],[0,1],[1],[1],[0]];
    return{P,st,ch,m:$('[data-m]',r),k:-1};},
  draw(s,t){const k=Math.min(4,Math.floor(t/2)),loc=E(sg(t-k*2,0,.9)),P=s.P;
    if(k!==s.k){s.k=k;const M=s.st[k];s.m.innerHTML=M.map((row,i)=>row.map((v,j)=>`<i class="${j===2?'bar ':''}${s.ch[k].includes(i)?'flash':''}" style="color:${i?C2:C1}">${fmt(v)}</i>`).join('')).join('');}
    const from=s.st[Math.max(0,k-1)],to=s.st[k],cur=from.map((row,i)=>row.map((v,j)=>L(v,to[i][j],k?loc:1)));
    P.clear();P.grid();P.axes();eqLine(P,...cur[0],C1,3.2);eqLine(P,...cur[1],C2,3.2);
    P.dot(2,1,7,RES);P.text('(2, 1)',2,1,RES,{dx:12,dy:-16,font:'500 18px KaTeX_Main, serif'});
    P.text('L₁',-2.2,3.9,C1,{font:'italic 600 19px KaTeX_Main, serif'});P.text('L₂',-1.4,3.9,C2,{font:'italic 600 19px KaTeX_Main, serif'});}},

det:{dur:9.5,setup(r){const[P]=planes(r);P.scale=480/11;P.cx=1.5;P.cy=1.6;return{P,ro:$('[data-ro]',r)};},
  draw(s,t){const P=s.P,g=E(sg(t,.5,2.5)),M=LM(I2,[2,3,1,4],g);let u=[M[0],M[2]],v=[M[1],M[3]];
    const ph=sg(t,3,9);if(ph>0){const a0=Math.atan2(4,3),a=a0+2*Math.PI*E(ph);v=[5*Math.cos(a),5*Math.sin(a)];}
    const det=u[0]*v[1]-v[0]*u[1];P.clear();P.grid();P.axes();
    const pos=det>.05,neg=det<-.05;P.poly([[0,0],u,[u[0]+v[0],u[1]+v[1]],v],pos?RESS:neg?WARNS:null,pos?RES:neg?WARN:MUT,1.6);
    P.arrow(0,0,u[0],u[1],C1,3.2,'c₁');P.arrow(0,0,v[0],v[1],C2,3.2,'c₂');
    P.text(`det = ${fmt(det,2)}`,(u[0]+v[0])/2,(u[1]+v[1])/2,pos?RES:neg?WARN:INK,{align:'center',font:'500 19px KaTeX_Main, serif'});
    s.ro.innerHTML=`det = ${fmt(u[0],2)}·${fmt(v[1],2)} − ${fmt(v[0],2)}·${fmt(u[1],2)} = <b style="color:${pos?RES:neg?WARN:INK}">${fmt(det,2)}</b>`;}},

inversa:{dur:6.5,setup(r){const[P]=planes(r);P.scale=480/9.5;P.cx=2.3;P.cy=2.2;return{P};},
  draw(s,t){const P=s.P,A=[2,3,1,4],g1=E(sg(t,.8,2.4)),g2=E(sg(t,3.4,5)),M=g2>0?LM(A,I2,g2):LM(I2,A,g1);P.clear();P.grid();P.axes();
    P.grid(M,'rgba(31,111,178,.33)',1.1);P.poly([[0,0],ap(M,1,0),ap(M,1,1),ap(M,0,1)],RESS,RES,1.5);
    const e1=ap(M,1,0),e2=ap(M,0,1),x=ap(M,1,1);P.arrow(0,0,e1[0],e1[1],C1,3);P.arrow(0,0,e2[0],e2[1],C2,3);
    P.arrow(0,0,x[0],x[1],INK,2.8,g2>.5||g1<.5?'x':'Ax');
    const lab=t<.8?'original':t<3.4?'depois de A':t<5?'aplicando A⁻¹':'de volta: A⁻¹A = I';P.text(lab,-1.9,6.2,INK,{font:'500 17px "Fira Sans", sans-serif'});}},

npc:{dur:10.5,setup(r){const[P]=planes(r);P.scale=Math.min(640/13.5,480/12.6);P.cx=6.5;P.cy=6;return{P,ro:$('[data-ro]',r)};},
  draw(s,t){const P=s.P,p0=[4,2],q=[10,10],v=[1.2,1.6];P.clear();P.grid();P.poly([[0,0],[12,0],[12,11],[0,11]],null,'#C5CFD1',1.4);
    const tm=cl(t-4.5,0,5),p=[p0[0]+v[0]*tm,p0[1]+v[1]*tm],steps=Math.floor(tm/.5+1e-6);
    for(let k=1;k<=steps;k++)P.dot(p0[0]+v[0]*k*.5,p0[1]+v[1]*k*.5,3.5,C1,null,.45);
    const g1=E(sg(t,1,2.2)),g2=E(sg(t,2.6,3.6));
    if(g1>0&&t<4.5)P.arrow(p0[0],p0[1],p0[0]+6*g1,p0[1]+8*g1,MUT,2.2,g1>.9?'d = (6, 8)':null,'mid',1-g2*.6);
    if(g2>0&&t<4.5){const len=L(10,1,g2);P.arrow(p0[0],p0[1],p0[0]+.6*len,p0[1]+.8*len,INK,3.4,g2>.9?'d̂':null);}
    if(t>=4){P.arrow(p[0],p[1],p[0]+v[0],p[1]+v[1],RES,3.4,tm<4.6?'v':null);}
    P.dot(q[0],q[1],9,C2);P.text('alvo (10, 10)',q[0],q[1],C2,{dx:-14,dy:-20,align:'right'});
    P.dot(p[0],p[1],11,C1);P.text('NPC',p[0],p[1],C1,{dy:24,align:'center'});
    s.ro.innerHTML=t<4.5?'p = (4, 2)':`passo ${steps}: p = (${fmt(p0[0]+v[0]*steps*.5)}, ${fmt(p0[1]+v[1]*steps*.5)})`;}},

fov:{dur:9,setup(r){const[P]=planes(r);P.scale=480/13;P.cx=0;P.cy=0;const tg=[[4,1],[-3,3.2],[1,-4.4],[-4.4,-2],[2.2,4]];
    const tab=$('[data-tab]',r);tab.innerHTML='<tr><th>alvo</th><th>d̂</th><th>f̂ · d̂</th><th>visível?</th></tr>'+tg.map((_,i)=>`<tr><td>${i+1}</td><td data-d></td><td data-v></td><td data-s></td></tr>`).join('');
    return{P,tg,rows:$$('tr',tab).slice(1)};},
  draw(s,t){const P=s.P,a=2*Math.PI*t/9,f=[Math.cos(a),Math.sin(a)],h=Math.PI/4,thr=Math.cos(h),c=P.ctx;P.clear();P.grid();
    const px=P.X(0),py=P.Y(0);c.save();c.beginPath();c.moveTo(px,py);c.arc(px,py,800,-(a+h),-(a-h));c.closePath();c.fillStyle='rgba(31,111,178,.10)';c.fill();c.restore();
    s.tg.forEach((q,i)=>{const n=Math.hypot(q[0],q[1]),d=[q[0]/n,q[1]/n],dot=f[0]*d[0]+f[1]*d[1],vis=dot>=thr;
      P.seg(0,0,q[0],q[1],vis?RES:'#C5CFD1',vis?2:1.2,[5,5]);P.dot(q[0],q[1],9,vis?RES:'#B0BCBE');P.text(String(i+1),q[0],q[1],vis?RES:MUT,{dx:14,dy:-12,font:'600 16px "Fira Sans", sans-serif'});
      const r=s.rows[i].children;r[1].textContent=`(${fmt(d[0])}, ${fmt(d[1])})`;r[2].textContent=fmt(dot,3);r[3].innerHTML=vis?'<span class="ok-t">sim</span>':'<span class="t-mut">não</span>';r[2].style.color=vis?RES:'';});
    P.arrow(0,0,f[0]*2,f[1]*2,C1,3.6,'f̂');P.dot(0,0,10,C1);}},

geo:{dur:12,setup(r){const[P]=planes(r);P.scale=60;P.cx=0;P.cy=.3;return{P,ro:$('[data-ro]',r),k:-1};},
  draw(s,t){const r=Math.PI/4,Ms=[[1.5,0,0,.7],[Math.cos(r),-Math.sin(r),Math.sin(r),Math.cos(r)],[-1,0,0,1],[1,1,0,1]],
    T=['S=\\begin{bmatrix}1.5&0\\\\0&0.7\\end{bmatrix}','R(45^\\circ)=\\begin{bmatrix}\\cos45^\\circ&-\\sin45^\\circ\\\\ \\sin45^\\circ&\\cos45^\\circ\\end{bmatrix}','\\begin{bmatrix}-1&0\\\\0&1\\end{bmatrix}','\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}'];
    const k=Math.min(3,Math.floor(t/3)),lt=t-k*3,u=E(sg(lt,.3,1.4))-E(sg(lt,2.2,2.9)),M=LM(I2,Ms[k],u);
    if(k!==s.k){s.k=k;tex(s.ro,T[k],true);}
    const house=[[-1,-1],[1,-1],[1,.6],[0,1.6],[-1,.6]],win=[[.3,-.2],[.7,-.2],[.7,.2],[.3,.2]],door=[[-.6,-1],[-.2,-1],[-.2,-.2],[-.6,-.2]],P=s.P;
    P.clear();P.grid();P.axes();P.grid(M,'rgba(31,111,178,.25)',1);
    P.poly(house,null,'#B9C4C6',1.4);P.poly(house.map(p=>ap(M,p[0],p[1])),C1S,C1,2.4);
    P.poly(win.map(p=>ap(M,p[0],p[1])),C2S,C2,2);P.poly(door.map(p=>ap(M,p[0],p[1])),RESS,RES,2);
    const e1=ap(M,1,0),e2=ap(M,0,1);P.arrow(0,0,e1[0],e1[1],C1,2.6,null,'tip',.7);P.arrow(0,0,e2[0],e2[1],C2,2.6,null,'tip',.7);}},

regressao:{dur:6.5,setup(r){const[P]=planes(r);P.scale=Math.min(600/8.4,480/9.2);P.cx=3.5;P.cy=4.1;
    const xs=[1,2,3,4,5,6],ys=[1.8,3.1,3.9,5.4,5.8,7.3],n=6,Sx=21,Sxx=91,Sy=ys.reduce((a,b)=>a+b),Sxy=xs.reduce((a,x,i)=>a+x*ys[i],0),D=n*Sxx-Sx*Sx;
    const tab=$('[data-tab]',r);tab.innerHTML='<tr><th>x<sub>i</sub><sup>T</sup></th><th>ŷ<sub>i</sub></th><th>y<sub>i</sub></th><th>resíduo</th></tr>'+xs.map(x=>`<tr><td>[1&nbsp;&nbsp;${x}]</td><td style="color:${C1}"></td><td style="color:${C2}">${''}</td><td style="color:${WARN}"></td></tr>`).join('');
    const rows=$$('tr',tab).slice(1);rows.forEach((tr,i)=>tr.children[2].textContent=fmt(ys[i]));
    return{P,xs,ys,w0s:(Sxx*Sy-Sx*Sxy)/D,w1s:(n*Sxy-Sx*Sy)/D,rows,ro:$('[data-ro]',r)};},
  draw(s,t){const g=E(sg(t,1,4.5)),w0=L(0,s.w0s,g),w1=L(.4,s.w1s,g),P=s.P;let sse=0;P.clear();P.grid();P.axes();
    P.text('x',7.6,0,MUT,{dy:-12,font:MF});P.text('y',0,8.3,MUT,{dx:12,font:MF});P.seg(-1,w0-w1,8.5,w0+8.5*w1,C1,3);
    s.xs.forEach((x,i)=>{const yh=w0+w1*x,res=s.ys[i]-yh;sse+=res*res;P.seg(x,s.ys[i],x,yh,WARN,1.8,[4,3]);P.dot(x,yh,4.5,'#fff',C1);P.dot(x,s.ys[i],6.5,C2);
      const c=s.rows[i].children;c[1].textContent=fmt(yh);c[3].textContent=fmt(res);});
    s.ro.innerHTML=`w = (${fmt(w0)}, ${fmt(w1)}), erro quadrático médio = <b>${fmt(sse/6,3)}</b>`;}},

rede:{dur:8,setup(r){const cv=$('canvas',r),P=new Plane(cv);return{P,ro:$('[data-ro]',r)};},
  draw(s,t){const P=s.P,c=P.ctx,w=P.w,h=P.h,W=[[.9,-.6,.4],[-.3,.8,.7]],b=[.1,-.2],ph=2*Math.PI*t/8;
    const x=[.8*Math.sin(ph),.9*Math.sin(2*ph+1),.7*Math.cos(ph+.5)],z=W.map((row,i)=>row.reduce((a,v,j)=>a+v*x[j],0)+b[i]),a=z.map(v=>Math.max(0,v));
    P.clear();const inP=x.map((_,j)=>[w*.14,h*(j+1)/4]),zP=[0,1].map(i=>[w*.56,h*(i+1)/3]),aP=zP.map(p=>[w*.86,p[1]]);
    W.forEach((row,i)=>row.forEach((v,j)=>{const col=v>=0?C1:C2,[x0,y0]=inP[j],[x1,y1]=zP[i];c.save();c.strokeStyle=col;c.globalAlpha=.5;c.lineWidth=1+Math.abs(v)*6;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.restore();
      for(let m=0;m<2;m++){const k=((t*.55+m*.5+j*.17+i*.31)%1),px=L(x0,x1,k),py=L(y0,y1,k);c.save();c.fillStyle=col;c.globalAlpha=.25+.75*Math.abs(x[j]);c.beginPath();c.arc(px,py,3+Math.abs(x[j])*3,0,7);c.fill();c.restore();}
      const mx=L(x0,x1,.32),my=L(y0,y1,.32);c.save();c.font='italic 15px KaTeX_Main, serif';c.fillStyle=col;c.textAlign='center';c.lineWidth=5;c.strokeStyle='#fff';const tt=fmt(v,1);c.strokeText(tt,mx,my-8);c.fillText(tt,mx,my-8);c.restore();}));
    zP.forEach((p,i)=>{c.save();c.strokeStyle=MUT;c.lineWidth=1.6;c.beginPath();c.moveTo(p[0]+28,p[1]);c.lineTo(aP[i][0]-28,p[1]);c.stroke();c.font='italic 17px KaTeX_Math, serif';c.fillStyle=MUT;c.textAlign='center';c.fillText('f',(p[0]+aP[i][0])/2,p[1]-12);c.restore();});
    const node=(p,lab,val,col)=>{c.save();c.beginPath();c.arc(p[0],p[1],27,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle=col;c.lineWidth=2.6;c.stroke();c.fillStyle=INK;c.textAlign='center';c.textBaseline='middle';c.font='500 16px KaTeX_Main, serif';c.fillText(fmt(val,2),p[0],p[1]);c.fillStyle=col;c.font='italic 17px KaTeX_Main, serif';c.fillText(lab,p[0],p[1]-42);c.restore();};
    inP.forEach((p,j)=>node(p,'x'+sub(j+1),x[j],MUT));zP.forEach((p,i)=>node(p,'z'+sub(i+1),z[i],C1));aP.forEach((p,i)=>node(p,'a'+sub(i+1),a[i],RES));
    s.ro.innerHTML=`x = (${x.map(v=>fmt(v)).join(', ')})<br>z = Wx + b = (${z.map(v=>fmt(v)).join(', ')})<br>a = ReLU(z) = (${a.map(v=>fmt(v)).join(', ')})`;}}
