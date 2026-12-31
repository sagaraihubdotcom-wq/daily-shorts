export const G={DUR:9.2,REL:4.3,RST:6.9,PEG:[128,806],FY:900,TX:322,X0:532,X1:884,CW:214,CH:150,BW:176,BH:55,N:8,BY:1210};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
// the drag: three easy days, then every centimetre costs more
export const drag=t=>{const K=[[1.08,0],[1.75,.36],[2.0,.33],[2.65,.66],[2.92,.62],[3.6,.9],[3.8,.875],[4.3,1]];if(t<=K[0][0])return 0;for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const p=cl((t-K[i][0])/(K[i+1][0]-K[i][0]));return K[i][1]+(K[i+1][1]-K[i][1])*eio(p)}return 1};
export const cardX=t=>G.X0+(G.X1-G.X0)*drag(t);
const h=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
export const home=i=>[G.TX+(h(i,8)-.5)*12,G.FY-G.BH/2-i*(G.BH+.4),0];
export function simulate(M){const{Engine,Bodies,Body,Composite,Events}=M;M.Common._seed=5;M.Common._nextId=0;const e=Engine.create({positionIterations:12,velocityIterations:10});e.gravity.y=2.3;const W=e.world,FPS=60,SUB=6,NF=Math.ceil((G.RST+.8-G.REL)*FPS)+3,S={isStatic:true,friction:.6,restitution:.3};
 const shelf=Bodies.rectangle(540,G.FY+36,860,72,{...S,chamfer:{radius:20}}),btn=Bodies.rectangle(540,G.BY+50,400,100,{...S,chamfer:{radius:28}});Composite.add(W,[shelf,btn,Bodies.rectangle(-60,300,100,3000,{...S,restitution:.75}),Bodies.rectangle(1140,300,100,3000,{...S,restitution:.75})]);
 const B=[];for(let i=0;i<G.N;i++){const[x,y]=home(i);B.push(Bodies.rectangle(x,y,G.BW,G.BH,{chamfer:{radius:10},density:.0011,friction:.35,restitution:.38,frictionAir:.004}))}const C=Bodies.rectangle(G.X1,G.FY-G.CH/2-1,G.CW,G.CH,{chamfer:{radius:22},density:.0042,friction:.25,restitution:.25,frictionAir:.004});Composite.add(W,[...B,C]);
 const ev=[];let T=G.REL;Events.on(e,'collisionStart',q=>{for(const p of q.pairs){const v=Math.hypot(p.bodyA.velocity.x-p.bodyB.velocity.x,p.bodyA.velocity.y-p.bodyB.velocity.y);if(v>2)ev.push([+T.toFixed(3),+v.toFixed(1),Math.round(p.bodyA.isStatic?p.bodyB.position.x:p.bodyA.position.x),p.bodyA===C||p.bodyB===C?1:0,(p.bodyA===btn||p.bodyB===btn)?1:0])}});
 const rec=[...B,C].map(()=>new Float32Array(NF*3)),rest=G.X0-G.CW/2-G.PEG[0]-10;let off=0,boom=0;for(let k=0;k<NF;k++){[...B,C].forEach((b,i)=>rec[i].set([b.position.x,b.position.y,b.angle],k*3));for(let s=0;s<SUB;s++){T=G.REL+k/FPS+s/FPS/SUB;const ca=Math.cos(C.angle),sa=Math.sin(C.angle),hx=C.position.x-ca*G.CW/2,hy=C.position.y-sa*G.CW/2,dx=G.PEG[0]-hx,dy=G.PEG[1]-hy,d=Math.hypot(dx,dy);if(d>rest){const F=C.mass*Math.min(.085,(d-rest)*.00021);Body.applyForce(C,{x:hx,y:hy},{x:dx/d*F,y:dy/d*F-(T<G.REL+.2?C.mass*.0022:0)})}
   if(!boom&&C.position.x<G.TX+G.BW/2+G.CW/2+6){boom=T;B.forEach((b,i)=>{Body.setVelocity(b,{x:-10-22*h(i,2)+(i>3?14:0),y:-9-i*2.2-13*h(i,3)});Body.setAngularVelocity(b,(h(i,4)-.5)*.75)});ev.push([+T.toFixed(3),60,300,1,0]);Body.setVelocity(C,{x:C.velocity.x*.45,y:-1})}
   if(boom){Body.setAngle(C,C.angle*.97);Body.setAngularVelocity(C,C.angularVelocity*.8);if(C.position.x<262){Body.setPosition(C,{x:262,y:C.position.y});if(C.velocity.x<0)Body.setVelocity(C,{x:-C.velocity.x*.25,y:C.velocity.y})}}
   if(T>5.9&&!off){off=1;Composite.remove(W,btn)}Engine.update(e,1000/FPS/SUB)}}
 return{rec,ev,rest,boom}}
