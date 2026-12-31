export const G={DUR:9.8,OPEN:.5,VAC:5.5,BY:1140,BW:392,DX:220,DW:640,DY:440,DH:104,N:92};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),h=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
// the hand digs its way down to the button
export const DIG=[[4.25,900,760],[4.62,770,900],[4.95,470,1010],[5.3,600,1196]];
export const dig=t=>{let i=0;while(i<DIG.length-2&&DIG[i+1][0]<=t)i++;const[a,x,y]=DIG[i],[b,X,Y]=DIG[i+1],p=cl((t-a)/(b-a)),q=p*p*(3-2*p);return[x+(X-x)*q,y+(Y-y)*q]};
export function simulate(M){const{Engine,Bodies,Body,Composite,Events}=M;M.Common._seed=3;M.Common._nextId=0;const e=Engine.create({positionIterations:10,velocityIterations:8});e.gravity.y=2.3;const W=e.world,S={isStatic:true,friction:.6};
 const btn=Bodies.rectangle(540,G.BY+50,G.BW,100,{...S,chamfer:{radius:28}}),hand=Bodies.circle(3000,0,74,S);Composite.add(W,[btn,hand,Bodies.rectangle(540,1960,1500,100,S),Bodies.rectangle(540,G.DY-40,1500,120,S),Bodies.rectangle(-52,900,100,2600,S),Bodies.rectangle(1132,900,100,2600,S)]);
 const FPS=60,SUB=3,NF=Math.ceil(G.VAC*FPS)+2,E=[],ev=[];for(let i=0;i<G.N;i++){const w=i?132+h(i,3)*58:176,ts=i?1.0+3.0*Math.pow((i-1)/(G.N-1),.72):G.OPEN+.06;E.push({w,hh:w*.66,ts,k:i?Math.floor(h(i,9)*7):0,b:null,rec:new Float32Array(NF*3).fill(NaN),i})}
 let T=0;Events.on(e,'collisionStart',q=>{for(const p of q.pairs){const v=Math.hypot(p.bodyA.velocity.x-p.bodyB.velocity.x,p.bodyA.velocity.y-p.bodyB.velocity.y);if(v>3.2)ev.push([+T.toFixed(3),+v.toFixed(1),Math.round(p.bodyA.position.x),(p.bodyA===btn||p.bodyB===btn)?1:0])}});
 for(let k=0;k<NF;k++){for(const q of E)if(q.b)q.rec.set([q.b.position.x,q.b.position.y,q.b.angle],k*3);for(let s=0;s<SUB;s++){T=k/FPS+s/FPS/SUB;for(const q of E)if(!q.b&&T>=q.ts){const x=q.i?G.DX+110+((q.i*.618)%1)*(G.DW-220):540;q.b=Bodies.rectangle(x,q.i?G.DY+G.DH-30:G.DY+G.DH+6,q.w,q.hh,{friction:.45,restitution:.12,frictionAir:.006,density:.001,angle:q.i?(h(q.i,4)-.5)*.9:0});Body.setVelocity(q.b,{x:(h(q.i,5)-.5)*5,y:q.i?15:2});Body.setAngularVelocity(q.b,(h(q.i,6)-.5)*(q.i?.10:.05));Composite.add(W,q.b)}
   if(T>DIG[0][0]){const[x,y]=dig(T),[px,py]=dig(T-1/FPS/SUB);Body.setPosition(hand,{x,y});Body.setVelocity(hand,{x:x-px,y:y-py})}
   if(T>4.9)for(const q of E)if(q.b){const dx=q.b.position.x-540,dy=q.b.position.y-(G.BY+30),d=Math.hypot(dx/1.35,dy)||1;if(d<215){const F=.0035*(1-d/215)*q.b.mass;Body.applyForce(q.b,q.b.position,{x:dx/d*F,y:(dy/d-.6)*F})}}
   Engine.update(e,1000/FPS/SUB)}}
 return{E,ev}}
