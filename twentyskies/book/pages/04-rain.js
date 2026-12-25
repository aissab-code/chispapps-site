// Page 4. Rain: the surface of a lake at dusk, seen from five centimetres above it, with a dial that slows time down.
{
const L=150, PER=.42, LEAD=.05, VEL=7.8;      // drops in the air and on the water, seconds between hits in one place, metres per second
const RAIN = `
uniform sampler2D uEnv, uLane; uniform float uSlow, uFoc, uAp, uExpo;
const float NL=${L}.;
// B-spline lookup: a blurred level of the panorama without its blocks showing
vec3 env(vec3 d,float l){ vec2 uv=skyUV(d); if(l<.6) return textureLod(uEnv,uv,l).rgb; l=floor(l*2.+.5)*.5; vec2 T=vec2(1024.,512.)/exp2(l), p=uv*T-.5, i=floor(p), f=p-i, a=1.-f; vec2 w0=a*a*a/6., w1=(4.+3.*f*f*(f-2.))/6., w2=(4.+3.*a*a*(a-2.))/6., w3=f*f*f/6., g0=w0+w1, g1=w2+w3; vec2 h0=(i-.5+w1/g0)/T, h1=(i+1.5+w3/g1)/T; return textureLod(uEnv,vec2(h0.x,h0.y),l).rgb*g0.x*g0.y+textureLod(uEnv,vec2(h1.x,h0.y),l).rgb*g1.x*g0.y+textureLod(uEnv,vec2(h0.x,h1.y),l).rgb*g0.x*g1.y+textureLod(uEnv,vec2(h1.x,h1.y),l).rgb*g1.x*g1.y; }
vec4 lane(int i){ return texelFetch(uLane,ivec2(i,0),0); }   // x, z, seconds since impact, size
float coc(float z){ return uAp*abs(1./uFoc-1./max(z,.03)); }
`;
SKIES.add({
 id:'rain', title:'Rain', kind:'Water, falling', sym:'rain',
 text:'A raindrop is never tear-shaped. Small ones are balls; larger ones are pushed flat from below, like the top half of a bun, and past about five millimetres the air tears them apart. A big one hits at around 30 km/h, throws up a crown, and is gone in a tenth of a second.',
 dial:{label:'Speed of time',min:0,max:1,step:.002,start:.86,low:'Real time',high:'200 times slower',read(v){const s=Math.pow(200,v);return{big:s<1.05?'Real time':(s<10?s.toFixed(1):Math.round(s))+' times slower',small:s<3?'Streaks and rings':s<40?'The streaks shorten into drops':'Drops hang; crowns and jets rise',note:s<3?'At this speed your eye never sees a drop, only the line it draws.':s<40?'Each hit sends out rings. The shortest ripples run ahead of the longer ones.':'First a crown, then a hollow, then a jet that throws one last drop upward.'}}},
 S:{
 // dusk: a peach horizon, a black shore with a few lamps, and the blue above
 env: `
 void main(){ vec3 d=skyDir(gl_FragCoord.xy/uRes); float e=degrees(asin(d.y)), a=degrees(atan(d.x,-d.z)); float up=abs(e); vec3 c=mix(vec3(1.15,.50,.34),vec3(.66,.36,.46),smoothstep(3.,15.,up)); c=mix(c,vec3(.20,.24,.46),smoothstep(10.,36.,up)); c=mix(c,vec3(.040,.070,.17),smoothstep(26.,80.,up)); c*=.62+.38*smoothstep(110.,0.,abs(a-14.)); c+=vec3(1.,.42,.20)*.9*exp(-pow((a-16.)/30.,2.)-pow(up/7.,2.));
  float cl=n2l(vec2(a*.0045,up*.021+.2),1.).r; c*=.80+.55*smoothstep(.38,.72,cl); float sh=4.6+5.*(n2l(vec2(a*.011+.3,.4),1.).r-.35)+1.7*(n2(vec2(a*.05,.7)).a-.5); float s=smoothstep(sh+.8,sh-.8,up); c=mix(c,vec3(.010,.013,.022),s*(e>0.?1.:.86));
  vec3 g=vec3(0); for(int i=0;i<7;i++){ vec4 r=h41(float(i)*3.7+1.); float x=-46.+float(i)*15.5+r.x*9., y=1.6+r.y*2.6; float q=length(vec2((a-x),(up-y)*1.0)); g+=mix(vec3(1.,.50,.16),vec3(1.,.72,.42),r.z)*(6.+20.*r.w)*exp(-q*q/.55); } g+=vec3(1.,.47,.13)*(120.*exp(-(pow(a-21.,2.)+pow(up-3.0,2.))/1.5)+1.5*exp(-length(vec2(a-21.,up-3.))/7.)); c+=g*(e>0.?1.:.72); c*=e<0.?.62:1.; O=vec4(c,1.); }`,
 // ripples. Short capillary waves travel faster than long ones, so every ring is finest at its outer edge
 wave: RAIN+`
 uniform vec4 uBox;
 void main(){ vec2 u=gl_FragCoord.xy/uRes; float z=uBox.x*pow(uBox.y/uBox.x,u.y); vec2 p=vec2((u.x*2.-1.)*z*uBox.z+uCam.x,-z); float h=0.;
  for(int i=0;i<${L};i++){ vec4 L=lane(i); float t=L.z; if(t<=0.) continue; float r=length(p-L.xy); if(r>.47*t+.03) continue; float s=L.w, c=r/max(t,.004); float ph=2029.*r*r*r/(t*t+1e-6); float A=.0016*s*smoothstep(.10,.21,c)*smoothstep(.47,.30,c)*exp(-t*5.5)*smoothstep(.0,.03,t)*smoothstep(${(PER-LEAD).toFixed(3)},${(PER-LEAD-.09).toFixed(3)},t)/sqrt(1.+r*42.); h+=A*cos(ph)*smoothstep(40.,18.,ph);
   float ms=t*1000.; float cav=smoothstep(0.,9.,ms)*(1.-smoothstep(16.,30.,ms)); float Rc=.0085*s*(.5+.5*smoothstep(0.,12.,ms)); h-=cav*.0070*s*exp(-r*r/(Rc*Rc)*1.4); h+=.0030*s*smoothstep(24.,34.,ms)*(1.-smoothstep(105.,135.,ms))*exp(-r*r/(.0062*.0062*s*s)); h+=cav*.0018*s*exp(-pow((r-Rc*1.35)/(.0036*s),2.)); }
  vec2 q=p*7.; h+=(n2l(q*.35+vec2(uT*uSlow*.09,0.),1.).r-.5)*.0018+(n2l(q*1.3-vec2(0.,uT*uSlow*.12),1.).g-.5)*.00042; O=vec4(h,0,0,1); }`,
 water: RAIN+`
 uniform sampler2D uH; uniform vec4 uBox;
 vec2 W(vec2 p){ float z=-p.y; return vec2((p.x-uCam.x)/(z*uBox.z)*.5+.5,log(z/uBox.x)/log(uBox.y/uBox.x)); }
 float H(vec2 p,float l){ return textureLod(uH,W(p),l).r; }
 // the far shore as a lens at close range sees it: every lamp becomes a disc
 vec3 far(vec3 d){ float e=degrees(asin(abs(d.y))), a=degrees(atan(d.x,-d.z)); vec3 c=mix(vec3(1.10,.47,.33),vec3(.60,.33,.46),smoothstep(3.,13.,e)); c=mix(c,vec3(.19,.22,.44),smoothstep(9.,24.,e)); c+=vec3(1.,.42,.20)*.75*exp(-pow((a-16.)/26.,2.)-pow(e/7.,2.)); c*=.84+.5*smoothstep(.38,.72,n2l(vec2(a*.0045,e*.021+.2),3.).r); float sh=4.2+4.*(n2l(vec2(a*.011+.3,.4),3.).r-.35); c=mix(c,vec3(.014,.015,.026),smoothstep(sh+2.,sh-2.,e));
  for(int i=0;i<13;i++){ vec4 r=h41(float(i)*5.3+2.); float x=-42.+float(i)*7.3+r.x*5., y=.9+r.y*3.6, R=i==9?2.7:1.05+.75*r.z; float q=length(vec2(a-x,e-y))/R; c+=mix(vec3(1.,.42,.13),vec3(1.,.70,.40),r.w)*(i==9?5.2:.45+1.9*r.z*r.w)*smoothstep(1.,.90,q)*(.72+.45*smoothstep(.5,.98,q)); } c+=vec3(1.,.45,.13)*.55*exp(-length(vec2(a-26.,e-2.5))/7.); return c; }
 void main(){ vec3 rd=viewDir(); vec3 c; if(rd.y>-.004){ c=far(rd); } else { float t=-uCam.y/rd.y; vec3 p=uCam+rd*t; for(int i=0;i<4;i++){ float h=H(p.xz,1.); t+=(p.y-h)/max(-rd.y,.05)*.75; p=uCam+rd*t; } float z=-p.z; if(z>uBox.y*.97){ c=far(rd)*.80; }
   else { float b=coc(t)*t; float e=max(.00042*(1.+z*2.),b*.55); float l=clamp(log2(e/(z*uBox.z*2.)*uRes.x*0.+e*512./(z*uBox.z)*1.1),0.,6.); vec3 n=normalize(vec3(H(p.xz-vec2(e,0),l)-H(p.xz+vec2(e,0),l),2.*e,H(p.xz-vec2(0,e),l)-H(p.xz+vec2(0,e),l))); vec3 r=reflect(rd,n); r.y=abs(r.y); float f=.02+.98*pow(1.-sat(-dot(rd,n)),5.); float lo=1.2+min(b*55.,2.6); c=env(r,lo)*f*1.05; vec3 q=refract(rd,n,.75); c+=(1.-f)*(vec3(.010,.022,.040)+vec3(.035,.055,.085)*pow(1.-sat(-q.y),2.)); c=mix(c,far(vec3(rd.x,abs(rd.y)+.03*n.z*0.,rd.z))*.80,smoothstep(.9,2.4,z)); } } O=vec4(c,1.); }`,
 // falling drops: glass beads in slow motion, streaks in real time
 drop:{ v:RAIN+`
 uniform sampler2D uAir; out vec2 vP; out float vB; out float vA; out float vL; flat out float vS;
 void main(){ vec4 a=texelFetch(uAir,ivec2(gl_InstanceID,0),0); vec3 p=a.xyz; float r=a.w; float D=dot(uCam-p,uRot[2]); if(D<.05||p.y<-.004){ gl_Position=vec4(2,2,2,1); return; } float c=coc(D)*D, px=2.*uFov/uRes.y*D; float len=${VEL.toFixed(1)}*uExpo; vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; float R=r+c+px; vec3 w=p+uRot[0]*q.x*R+uRot[1]*q.y*(R+len*.5); gl_Position=projN(w,.01); vP=vec2(q.x*R,q.y*(R+len*.5))/r; vB=c/r; vL=len*.5/r; vA=1.; vS=fract(a.w*9173.); }`,
  f:RAIN+`
 in vec2 vP; in float vB; in float vA; in float vL; flat in float vS;
 void main(){ vec2 p=vP; p.y=sign(p.y)*max(abs(p.y)-vL,0.); float d=length(p), aa=fwidth(d); vec3 rd=viewDir(); float dil=1./(1.+vL*.72); dil=mix(dil,sqrt(dil)*.62,smoothstep(3.,16.,vL));
  if(vB>.55||vL>1.2){ float R=1.+vB, x=d/R; float a=smoothstep(1.,1.-max(aa/R*1.5,.05),x)/(R*R)*dil*(vL>1.2?.62:1.); vec3 c=env(vec3(-rd.x*.6+.25,.22,rd.z),3.)*1.5+vec3(1.,.55,.22)*(vS>.6?1.1:.15); a*=mix(1.,.55+.75*smoothstep(.5,.95,x),step(vL,1.2)); O=vec4(c*a*1.25,a*.55); return; }
  p.y*=p.y<0.?1.22:1.; d=length(p); float cov=smoothstep(1.+aa,1.-aa,d); if(cov<=0.) discard; float r=min(d,.999), z=sqrt(1.-r*r); vec3 n=normalize(uRot*vec3(p/max(d,1e-4)*r,z)); vec3 r1=refract(rd,n,.75); vec3 n2_=normalize(n-2.*dot(n,r1)*r1*.0+r1*1.35); vec3 q=refract(r1,-n2_,1.33); if(dot(q,q)<.1) q=reflect(r1,-n2_); float f=.02+.98*pow(1.-sat(-dot(rd,n)),5.); vec3 c=mix(env(q,1.6)*.95,env(reflect(rd,n),1.8),f); c*=1.-.55*smoothstep(.86,1.,r); vec3 l=normalize(vec3(.36,.06,-.93)); c+=vec3(1.,.55,.20)*9.*pow(sat(dot(q,l)),260.)+vec3(.8,.9,1.)*1.6*pow(sat(dot(reflect(rd,n),normalize(vec3(-.3,.9,.4)))),40.); O=vec4(c,1.)*cov; }` },
 // crown and jet: a small distance field per splash, drawn as a sheet of water. Units inside are millimetres
 splash:{ v:RAIN+`
 uniform sampler2D uSpl; flat out vec4 vI; out vec3 vW;
 void main(){ vec4 a=texelFetch(uSpl,ivec2(gl_InstanceID,0),0); vI=a; vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1); vec3 c=vec3(a.x,0,a.y); float s=a.w, D0=dot(uCam-c,uRot[2]), pad=coc(D0)*D0; vec3 w=c+uRot[0]*(q.x*2.-1.)*(.024*s+pad)+vec3(0,1,0)*mix(-.003,.052*s+pad,q.y); w+=uRot[2]*.012*s; gl_Position=projN(w,.01); vW=w; }`,
  f:RAIN+`
 flat in vec4 vI; in vec3 vW;
 float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
 float map(vec3 p,float ms,float sd){ float r=length(p.xz), a=atan(p.z,p.x), d=1e3;
  if(ms<27.){ float R=2.2+2.55*sqrt(ms), H=10.8*pow(max(sin(PI*sat(ms/27.)),0.),.75); float n=floor(11.+5.*h11(sd)), w=cos(a*n+sd*40.+.7*sin(a*2.+sd*9.)); float Ht=H*(.70+.22*w+.10*sin(a*3.+sd*20.)); float y=clamp(p.y/max(Ht,.2),0.,1.); float Rc=R*(1.+.34*y*y-.10*(1.-y)); float th=mix(1.05,.40,sqrt(y)); float wall=abs(r-Rc)*.86-th; wall=max(wall,p.y-Ht); wall=max(wall,-p.y-1.5); float rim=length(vec2(r-R*1.24,p.y-Ht))-.62; d=smin(wall,rim,.9);
   float seg=PI*2./n, k=floor((a+sd*40./n)/seg+.5)*seg-sd*40./n; vec3 b=vec3(cos(k)*R*1.36,Ht*1.02+.9*smoothstep(4.,15.,ms)+.4,sin(k)*R*1.36); float bead=length(p-b)-(.70+.55*h11(k*3.1+sd)); d=smin(d,bead,1.1); vec3 b2=b*vec3(1.22,1.,1.22)+vec3(0,2.6+2.*h11(k*7.+sd),0); if(ms>9.) d=min(d,length(p-b2)-.62*h11(k*5.7+sd)*smoothstep(9.,14.,ms)); }
  else { float t=(ms-27.)/100., H=31.*sin(PI*min(t,1.)); float y=clamp(p.y/max(H,.5),0.,1.); float R=mix(3.3,1.05,pow(y,.55))*(1.-.25*sin(y*9.+ms*.08)*y); vec3 q=p; q.x+=.5*sin(p.y*.22+sd*9.)*y; d=(length(q.xz)-R)*.85; d=max(d,p.y-H); float b=length(q-vec3(0,H,0))-2.05*smoothstep(0.,.25,t); d=smin(d,b,1.6); if(t>.30){ float s=(t-.30)/.7; float yy=H+4.6+9.*s; d=min(d,length((p-vec3(.4*sin(sd*9.),yy,0))*vec3(1.,1.+.12*sin(ms*.35),1.))-1.75); } }
  return d; }
 void main(){ vec3 rd=viewDir(); float s=vI.w*1e-3, ms=vI.z*1000., sd=fract(vI.x*37.+vI.y*91.); vec3 o=(uCam-vec3(vI.x,0,vI.y))/s; float t=max(0.,dot(-o,rd)-26.), t1=t+52., m=1e3; bool hit=false; vec3 p, pm=vec3(0); for(int i=0;i<(HQ==1?90:46);i++){ p=o+rd*t; float d=map(p,ms,sd); if(d<m){ m=d; pm=p; } if(d<.03){ hit=true; break; } t+=max(d*.8,.04); if(t>t1) break; }
  float D=length(o)*s, b=coc(D)*D/s; float cov=hit?1.:smoothstep(.10+b*.9,0.,m); cov*=smoothstep(-.15-b*.3,.75+b*.6,pm.y)*mix(.16,1.,smoothstep(.95,.18,uSlow))*smoothstep(1.05,.62,length(o)*s); if(cov<.01) discard; p=pm; vec2 e=vec2(.09,0); vec3 n=normalize(vec3(map(p+e.xyy,ms,sd)-map(p-e.xyy,ms,sd),map(p+e.yxy,ms,sd)-map(p-e.yxy,ms,sd),map(p+e.yyx,ms,sd)-map(p-e.yyx,ms,sd))); if(dot(n,rd)>0.) n=-n; float f=.03+.97*pow(1.-sat(-dot(rd,n)),4.); vec3 q=normalize(mix(rd,refract(rd,n,.75),1.9)); float l=1.4+min(b*.5,2.6); vec3 c=env(q,l)*.92; vec3 r=reflect(rd,n); r.y=abs(r.y); c=mix(c,env(r,l),f); c+=vec3(1.,.55,.20)*5.*pow(sat(dot(q,normalize(vec3(.36,.06,-.93)))),160.)+vec3(.85,.93,1.)*2.2*pow(sat(dot(reflect(rd,n),normalize(vec3(-.35,.85,.42)))),50.); O=vec4(c,1.)*cov*mix(1.,.6,smoothstep(.6,3.,b)); }` },
 },
 init(E){ this.T=3.1; this.lane=new Float32Array(L*4); const R=rng(9); this.off=Array.from({length:L},()=>R()*PER); this.sz=Array.from({length:L},()=>.62+.62*Math.pow(R(),1.6)); this.near=1/0; },
 feed(E,name,a,n){ const gl=E.gl; let x=this[name+'T']; if(!x)x=this[name+'T']=E.data(512,1,'rgba32f',new Float32Array(2048)); gl.bindTexture(gl.TEXTURE_2D,x.t); const f=new Float32Array(2048); f.set(a.subarray(0,2048)); gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,512,1,gl.RGBA,gl.FLOAT,f); return x },
 draw(E,{t,v,w,h,dt,first}){ const slow=Math.pow(200,-v), T=E.hq?2.9+v*1.73+t*slow:(this.T+=dt*slow); E.view({pos:[0,.052,0],yaw:4,pitch:-1.5,fov:.27,shift:[.12,.06],tall:{fov:.36,shift:[-.10,.38]}});
  if(!this.envd||E.hq&&first&&!this.envd){const e=E.target('rain.env',1024,512,'rgba16f',{mip:true,wrap:['repeat','clamp']});E.pass('env',e);E.mips(e);this.envd=e} const ex=E.hq?Math.min(1/60,1/60)*slow:Math.min(dt,1/50)*slow;
  const K=(E.U.uFov*(w/h+Math.abs(E.U.uShift[0])))*1.12, box=[.10,2.6,K,0], spl=[], air=[]; for(let i=0;i<L;i++){ const q=(T+this.off[i])/PER,c=Math.floor(q),r=rng(i*7919+c*104729),a=r(),b=r(); const z=.17*Math.pow(2.3/.17,Math.pow(a,.80)),x=(b*2-1)*z*K*.98,tau=(q-c)*PER-LEAD,s=this.sz[i]; this.lane.set([x,-z,tau,s],i*4); if(tau<0)air.push([x,-VEL*tau+.001,-z,.0019*s]); else if(tau<.127&&z<1.05)spl.push([x,-z,tau,s]) }
  // extra drops that are still higher up, or fall beyond the picture's edge of focus
  for(let i=0;i<230;i++){const r=rng(i*331+17),z=i%5<2?.24+.30*r():.12*Math.pow(2.8/.12,Math.pow(r(),.75)),x=(r()*2-1)*z*K,H=.09+z*.62,y=H-((T*VEL*(.8+.3*r())+r()*H*7)%H);air.push([x,y,-z,(.0010+.0019*r()*r())])}
  air.sort((a,b)=>a[2]-b[2]); spl.sort((a,b)=>a[1]-b[1]); const U={uEnv:this.envd,uLane:this.feed(E,'lane',this.lane),uSlow:slow,uFoc:.36,uAp:.0095,uExpo:ex,uBox:box}; const W=E.target(E.own('wave'),E.hq?1024:640,E.hq?1024:512,'rgba16f',{mip:true}); E.pass('wave',W,U); E.mips(W); E.pass('water',E.S,{...U,uH:W});
  const n=Math.min(spl.length,250); if(n)E.draw('splash',E.S,{...U,uSpl:this.feed(E,'spl',new Float32Array(spl.slice(0,250).flat()))},{n:4,inst:n,blend:'over'}); E.draw('drop',E.S,{...U,uAir:this.feed(E,'air',new Float32Array(air.slice(0,512).flat()))},{n:4,inst:Math.min(512,air.length),blend:'over'}); },
 look:v=>({exp:1.15,bloom:.12,sat:1.2,vig:.40,con:.5}),
});
}
