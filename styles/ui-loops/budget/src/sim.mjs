// Coins as rolling discs in a glass tank with two trapdoors. Same input, same result every time.
export const G={WL:262,WR:818,TOP:392,FY:912,R:30,N:[66,62],DUR:10.9,OPEN:5.6,SHUT:7.2,HEART:7.55,POP:9.9,BT:1452};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),h=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)},eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
// slider while dragging: a careful start, a short doubt, then all in
export const drag=t=>t<.95?0:t<1.75?.22*eio(cl((t-.95)/.8)):t<2.15?.22:.22+.78*eio(cl((t-2.15)/2.0));
export const door=t=>{if(t<G.OPEN)return 0;if(t<G.SHUT){const p=t-G.OPEN;return 1.5*(1-Math.exp(-p*16)*Math.cos(p*20))}const p=cl((t-G.SHUT)/.2);return 1.5*(1-p*p)};
export function simulate(){const FPS=60,SUB=10,dt=1/(FPS*SUB),NF=Math.ceil(G.DUR*FPS)+2,ev=[],out=[];
 for(const L of[0,1,2]){const n=L===2?1:G.N[L],r0=L===2?52:G.R,C=[];
  for(let i=0;i<n;i++){let ts;if(L===2)ts=G.HEART;else{const w=(i+.6)/n;ts=.95;while(drag(ts)<w&&ts<4)ts+=dt;ts+=h(i,L+4)*.03}
   const u=((i*.618034+L*.31)%1);C.push({ts,r:r0*(L===2?1:.95+.1*h(i,L+9)),x:L===2?470:lerp(G.WL+60,G.WR-60,u),y:G.TOP-60,vx:L===2?60:(h(i,L+7)-.5)*160,vy:L===2?120:820,bt:L===0&&h(i,31)>.52,a:h(i,L+3)*6.28,w:(h(i,L+5)-.5)*5,tc:99,on:false,rec:new Float32Array(NF*3).fill(NaN)})}
  for(let k=0;k<NF;k++){for(const q of C)if(q.on||q.ts<=k/FPS)q.rec.set([q.x,q.y,q.a],k*3);
   for(let s=0;s<SUB;s++){const t=k/FPS+s*dt,A=C.filter(q=>(q.on=q.on||q.ts<=t)&&q.y<2100);
    for(const q of A){q.vy+=2700*dt;q.vx*=.9996;q.w*=.9994;q.px=q.x;q.py=q.y;q.pa=q.a;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.w*dt;q.hits=[]}
    A.sort((a,b)=>a.x-b.x);const th=door(t),hl=(G.WR-G.WL)/2;
    const stat=(q,nx,ny,pen,mu,vsx=0,vsy=0)=>{q.x+=nx*pen;q.y+=ny*pen;const tx=-ny,ty=nx,sl=(q.x-q.px-vsx*dt)*tx+(q.y-q.py-vsy*dt)*ty-(q.a-q.pa)*q.r,m=cl(-sl/3,-mu*pen*1.4,mu*pen*1.4);q.x+=tx*m;q.y+=ty*m;q.a-=m*2/q.r;q.hits.push([nx,ny,null])};
    for(let it=0;it<4;it++){
     for(let i=0;i<A.length;i++){const p=A[i];for(let j=i+1;j<A.length;j++){const q=A[j];const dx=q.x-p.x;if(dx>66)break;const dy=q.y-p.y,R=p.r+q.r,d2=dx*dx+dy*dy;if(d2>=R*R||d2<1e-6)continue;const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,pen=(R-d)/2;p.x-=nx*pen;p.y-=ny*pen;q.x+=nx*pen;q.y+=ny*pen;
       const tx=-ny,ty=nx,sl=((q.x-q.px)-(p.x-p.px))*tx+((q.y-q.py)-(p.y-p.py))*ty-((q.a-q.pa)*q.r+(p.a-p.pa)*p.r),m=cl(-sl/6,-.5*pen,.5*pen);q.x+=tx*m;q.y+=ty*m;p.x-=tx*m;p.y-=ty*m;q.a-=m*2/q.r;p.a-=m*2/p.r;if(!it){q.hits.push([nx,ny,p]);p.hits.push([-nx,-ny,q])}}}
     for(const q of A){if(q.y<G.FY+20){if(q.x<G.WL+q.r)stat(q,1,0,G.WL+q.r-q.x,.3);if(q.x>G.WR-q.r)stat(q,-1,0,q.x-G.WR+q.r,.3)}
      if(L===2||t<G.SHUT-.02)for(const sd of[0,1]){const hx=sd?G.WR:G.WL,ux=(sd?-1:1)*Math.cos(th),uy=Math.sin(th),k2=cl((q.x-hx)*ux+(q.y-G.FY)*uy,0,hl),cx=hx+ux*k2,cy=G.FY+uy*k2,dx=q.x-cx,dy=q.y-cy,d=Math.hypot(dx,dy);if(d<q.r&&d>1e-6)stat(q,dx/d,dy/d,q.r-d,.4)}
      if(q.bt&&t<7.05){const u=(q.x-540)/212;if(Math.abs(u)<1.08){const top=G.BT-46*(1-u*u)+24;if(q.y>top-q.r&&q.y<top+24){const sl=92*u/212,l=Math.hypot(1,sl);stat(q,sl/l*1.9,-1/l,Math.min(5,q.y-top+q.r),.02);q.btn=1}}}}}
    for(const q of A){const ox=q.vx,oy=q.vy;q.nvx=(q.x-q.px)/dt;q.nvy=(q.y-q.py)/dt;q.w=cl((q.a-q.pa)/dt,-26,26);let imp=0;for(const[nx,ny,o]of q.hits){const vn=(ox-(o?o.vx:0))*nx+(oy-(o?o.vy:0))*ny;if(vn<-60){const e=L===2?.62:q.btn&&q.y>1300?.42:.26,now=q.nvx*nx+q.nvy*ny;const want=-e*vn*(o?.5:1);if(now<want){q.nvx+=nx*(want-now);q.nvy+=ny*(want-now)}imp=Math.max(imp,-vn)}}
     if(q.hits.length){if(q.tc===99)q.tc=t;const sp=Math.hypot(q.nvx,q.nvy);if(sp<26){q.nvx*=.96;q.nvy*=.96;q.w*=.95}if(imp>170&&(!q.le||t-q.le>.06)){q.le=t;ev.push([+t.toFixed(4),Math.round(imp),Math.round(q.x),Math.round(q.y),L])}}}
    for(const q of A){q.vx=cl(q.nvx,-1800,1800);q.vy=cl(q.nvy,-1800,2600)}}}
  out.push(C.map(q=>({r:q.r,ts:q.ts,tc:q.tc,rec:q.rec})))}
 return{L:out,ev}}
function lerp(a,b,t){return a+(b-a)*t}
