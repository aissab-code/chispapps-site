// Page 2. Dew and frost: a spider's web at dawn. Every drop is a small lens that shows the meadow upside down.
{
const WEB = `
uniform sampler2D uPts; uniform float uDew, uFrost, uFoc, uAp;
vec4 pt(int i){ return texelFetch(uPts,ivec2(i&1023,i>>10),0); }
vec3 breeze(vec3 p){ float a=smoothstep(1.35,.2,length(p.xy)); return p+vec3(.004*sin(uT*.9+p.y*2.),.003*sin(uT*.7+p.x*2.),.030*a*sin(uT*.63)+.014*a*sin(uT*1.37+1.))*1.; }
float coc(float z){ return uAp*abs(1./uFoc-1./max(z,.05)); }
`;
SKIES.add({
 id:'dew', title:'Dew and frost', kind:'Water, settling', sym:'dew',
 text:'On a clear, still night the ground sheds its heat to the sky, and anything thin and exposed ends up colder than the air. When it cools to the dew point, water gathers on it out of nowhere. Below freezing the vapour skips the water and grows straight into ice.',
 dial:{label:'Temperature of the web',min:-8,max:9,step:.05,start:2.2,low:'\u22128 \u00b0C',high:'9 \u00b0C',flip:true,read(v){const t=(v<0?'\u2212':'')+Math.abs(v).toFixed(1)+' \u00b0C';return v>5?{big:t,small:'Above the dew point',note:'The air can still hold all its water. The web stays dry.'}:v>0?{big:t,small:'Below the dew point (5 \u00b0C): dew',note:'Vapour condenses into drops, and surface tension beads them along the silk.'}:{big:t,small:'Below freezing: hoar frost',note:'No liquid stage. Vapour turns directly into needles of ice.'}}},
 S:{
 // meadow at sunrise, far out of focus
 back: `
 uniform float uCold;
 vec3 disc(vec2 p,vec2 c,float r,vec3 k){ float d=length(p-c)/r; return k*(1.-smoothstep(.93,1.,d))*(.62+.55*smoothstep(.55,.98,d)); }
 void main(){ vec2 p=pix(); float y=p.y+.06*sin(p.x*1.3+.6); vec3 c=mix(vec3(.010,.034,.030),vec3(.075,.105,.045),smoothstep(-1.2,-.10,y)); c=mix(c,vec3(1.30,.56,.30),smoothstep(-.20,.34,y)); c=mix(c,vec3(.86,.50,.50),smoothstep(.30,.85,y)); c=mix(c,vec3(.36,.42,.62),smoothstep(.75,1.6,y));
  vec2 s=vec2(.46,.34); float d=length(p-s); c+=vec3(1.,.66,.34)*(2.6*exp(-d*d*7.)+.75*exp(-d*1.5));
  float n=n2l(p*.11+.2,3.).r, m=n2l(p*vec2(.23,.07)+.6,3.).g; c*=mix(.66,1.22,n); c=mix(c,vec3(.010,.036,.026),smoothstep(.46,.70,m)*smoothstep(.30,-.25,y)*.9);
  for(int k=0;k<3;k++){ float g=k==0?.36:k==1?.23:.15; vec2 q=p/g+float(k)*7.3, i=floor(q); for(int a=-1;a<2;a++) for(int b=-1;b<2;b++){ vec2 j=i+vec2(a,b); vec4 r=h43(vec3(j,float(k)*3.+1.)); vec2 o=(j+r.xy-float(k)*7.3)*g; float hz=smoothstep(.95,-.05,abs(o.y+.18+.10*float(k))*1.35); if(r.z>.55*hz) continue; float tw=.75+.25*sin(uT*(.5+r.w)+r.x*40.); vec3 tint=r.w<.50?vec3(1.,.50,.17):r.w<.78?vec3(.40,.85,.26):vec3(1.,.86,.66); c+=disc(p,o+vec2(.012*sin(uT*.31+r.x*20.),0.),g*(.30+.24*r.w),tint)*(.08+.85*r.y*r.y)*tw*mix(.45,1.5,exp(-dot(o-s,o-s)*1.3)); } }
  c=mix(c,mix(vec3(lum(c)),c,.55)*vec3(.80,.93,1.16),uCold*.72); O=vec4(max(c,0.)*1.05,1.); }`,
 silk:{ v:WEB+`
 out float vS; out float vA; 
 void main(){ int i=gl_InstanceID*2; vec4 a=pt(i), b=pt(i+1); vec3 p=breeze(a.xyz), q=breeze(b.xyz); float e=float(gl_VertexID>>1), sd=float(gl_VertexID&1)*2.-1.; vec3 w=mix(p,q,e); float D=dot(uCam-w,uRot[2]); vec3 vd=normalize(w-uCam), s=normalize(cross(normalize(q-p),vd)); float px=2.*uFov/uRes.y*D; float r=mix(.0011,.0046,uFrost)*a.w, R=max(r,sqrt(r*r+pow(coc(D)*D,2.)+px*px*.5)); w+=s*sd*R*1.6+normalize(q-p)*(e*2.-1.)*R*.0; gl_Position=projN(w,.02); vS=sd*1.6; vA=min(1.,r/R*1.5); }`,
  f:`uniform float uFrost; in float vS; in float vA; void main(){ float a=exp(-vS*vS*1.8)*vA; O=vec4(mix(vec3(1.,.80,.55)*.85,vec3(.86,.95,1.1)*1.05,uFrost)*a,a*mix(.55,.9,uFrost)); }` },
 drop:{ v:WEB+`
 out vec2 vP; out float vB; out float vA; out float vSeed; flat out vec2 vC;
 void main(){ vec4 a=pt(gl_InstanceID); float k=fract(a.w), size=floor(a.w)*.0001; float grow=smoothstep(k*.62,k*.62+.42,uDew); float r=size*grow*(1.-uFrost*.92); vec3 p=breeze(a.xyz); p.y-=r*.35; float D=dot(uCam-p,uRot[2]); float c=coc(D)*D; float R=r+c; vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; vec3 w=p+(uRot[0]*q.x+uRot[1]*q.y)*(R*1.06+2.*uFov/uRes.y*D); if(r<2e-5) w=vec3(1e6); gl_Position=projN(w,.02); vP=q*(R*1.06+2.*uFov/uRes.y*D)/max(r,1e-6); vB=c/max(r,1e-6); vA=min(1.,(r*r)/(R*R)*1.0); vSeed=k; vec4 cc=projN(p,.02); vC=cc.xy/cc.w; }`,
  f:WEB+`
 in vec2 vP; in float vB; in float vA; in float vSeed; flat in vec2 vC; uniform sampler2D uBack;
 vec3 B(vec2 ndc,float l){ return textureLod(uBack,clamp(ndc*.5+.5,.004,.996),l).rgb; }
 void main(){ float d=length(vP), aa=fwidth(d)*1.2; vec2 s=vec2(uRes.y/uRes.x,1.);
  if(vB>.8){ // out of focus: the drop becomes a disc of its own light
   float R=1.+vB; float x=d/R; float a=(1.-smoothstep(1.-aa/R*1.5-.02,1.,x)); vec3 c=B(vC*.35+vec2(.15,.10),4.)*1.4+vec3(1.,.72,.42)*(5.5*step(.35,fract(vSeed*17.))); O=vec4(c*vA*(.65+.6*smoothstep(.5,.97,x)),vA*.65)*a; return; }
  float e=1.+vB; float cov=1.-smoothstep(1.-aa,1.+aa,d); if(cov<=0.) discard; float r=min(d,.999), z=sqrt(1.-r*r); vec2 n=vP/max(d,1e-4)*r;
  // a ball lens: rays bend toward the axis twice, so the picture inside is small, wide and upside down
  float bend=r*(1.05+1.55*r*r*r); vec2 o=vC*.25-normalize(n+1e-5)*s*bend*.86; vec3 c=B(o,2.6)*vec3(1.02,1.04,1.06)*(1.18-.30*r); float fr=pow(1.-z,4.); c=mix(c,B(vC*.2+n*s*1.5,4.),fr*.55); c*=1.-.72*smoothstep(.80,.985,r)*(1.-.5*smoothstep(-.2,.8,n.y));
  vec3 N=vec3(n,z), L=normalize(vec3(.50,.42,-.32)); // the sun's own image, and its reflection
  vec2 si=-vec2(.42,.33); c+=vec3(1.,.80,.50)*26.*exp(-dot(vP-si,vP-si)*260.); c+=vec3(1.,.93,.82)*7.*exp(-dot(vP-vec2(.40,.52),vP-vec2(.40,.52))*150.); c+=vec3(1.,.70,.36)*.55*smoothstep(.35,.95,r)*pow(sat(dot(normalize(n+1e-4),normalize(vec2(-.62,-.55)))),3.);
  c*=vec3(1.); O=vec4(c,1.)*cov; }` },
 // hoar frost: needles that grow away from the thread into the air; out of focus their ends are as soft as their sides
 ice:{ v:WEB+`
 out float vS; out vec3 vL; out vec3 vC; out float vA;
 void main(){ int k=gl_InstanceID; vec4 a=pt(k/7), r=h41(float(k)*1.31+4.), z=h41(float(k)*2.7+9.); float g=smoothstep(r.x*.45,r.x*.45+.55,uFrost); vec3 p=breeze(a.xyz); vec3 d=normalize(vec3(z.x-.5,z.y-.42,(z.z-.5)*.9)); float L=(.010+.052*r.y*r.y*r.y+.012*r.w)*g; float e=float(gl_VertexID>>1), sd=float(gl_VertexID&1)*2.-1.; vec3 w=p+d*L*e; float D=dot(uCam-w,uRot[2]); vec3 vd=normalize(w-uCam), s=normalize(cross(d,vd)); float px=2.*uFov/uRes.y*D, W=(.0013+.0026*r.z)*mix(1.,.25,e)*g, c=coc(D)*D, R=sqrt(W*W+c*c+px*px*.25); vec3 u=d-vd*dot(d,vd); float l=max(length(u),1e-3), h=.5*L*l, q=max(c*1.15,px*.5); w+=s*sd*R*1.6+u/l*(e*2.-1.)*q; if(g<=0.) w=vec3(1e6); gl_Position=projN(w,.02); vS=sd*1.6; vL=vec3((e*2.-1.)*(h+q),h,q); vA=min(1.,W/R); float gl=pow(abs(dot(normalize(cross(d,s)),normalize(vec3(.5,.4,.6)))),14.); vC=mix(vec3(.55,.70,.95),vec3(1.,.93,.86),r.w)*(.55+.45*e)+vec3(1.,.86,.66)*gl*3.2*step(.5,z.w); }`,
  f:`in float vS; in vec3 vL; in vec3 vC; in float vA; void main(){ float a=exp(-vS*vS*1.6)*vA*(smoothstep(-vL.z,vL.z,vL.x+vL.y)-smoothstep(-vL.z,vL.z,vL.x-vL.y)); O=vec4(vC*a,a*.72); }` },
 },
 init(E){ // an orb web: spokes, a sticky spiral that sags between them, and drops at the regular spacing surface tension chooses
  const R=rng(5),segs=[],drops=[]; const N=31,sp=[]; let a=0; for(let i=0;i<N;i++){a+=6.28318/N*(1+(R()-.5)*.34);sp.push(a)} const c=[.0,.03,0]; const rim=th=>1.26*(1+.10*Math.sin(th*2+.6)+.06*Math.sin(th*3+2)); const bow=(x,y)=>.16*Math.sin(x*1.3+.4)*Math.cos(y*1.1);
  const P=(th,r)=>{const x=c[0]+Math.cos(th)*r*1.02,y=c[1]+Math.sin(th)*r;return[x,y,bow(x,y)]};
  const line=(p,q,w,n,sag,ds,cl)=>{ let o=p; const L=V.len(V.sub(q,p)); const at=k=>{const u=V.mix(p,q,k);u[1]-=sag*L*4*k*(1-k);return u}; for(let i=1;i<=n;i++){const u=at(i/n);segs.push(...o,w,...u,w);o=u} if(ds){const m=Math.max(1,Math.round(L/ds));for(let i=0;i<m;i++){const k=(i+.5+(R()-.5)*.22)/m,big=.62+.50*R(); drops.push(...at(k),Math.floor(cl*big*1e4)+Math.min(.98,R())); if(R()<.55)drops.push(...at(Math.min(.99,k+.5/m)),Math.floor(cl*big*.42*1e4)+Math.min(.98,.3+.65*R()))}} };
  for(let i=0;i<N;i++){const e=rim(sp[i]);line(P(sp[i],.03),P(sp[i],e),1.1,14,0,.115,.0120); const far=P(sp[i],e*(i%4===0?2.6:1));if(i%4===0)line(P(sp[i],e),far,1.4,12,.012,.10,.017)} for(let i=0;i<N;i++)line(P(sp[i],rim(sp[i])),P(sp[(i+1)%N]+(i===N-1?6.28318:0),rim(sp[(i+1)%N])),1.3,5,.06,.056,.0170);
  for(let i=0;i<N*7;i++){const k=i/N,j=i%N,r=.03+.014*k,r2=.03+.014*(k+1/N);line(P(sp[j],r),P(sp[(j+1)%N],r2),.8,1,.0,.02,.0045)}
  const T=15; for(let i=0;i<N*T;i++){const k=i/N,j=i%N,f=x=>.20+(1-.20)*Math.pow(x/T,.97),a1=sp[j],a2=sp[(j+1)%N]+(j===N-1?6.28318:0),r=f(k)*rim(a1)*.985,r2=f(k+1/N)*rim(a2)*.985; if(R()<.012)continue; line(P(a1,r),P(a2,r2),1,6,.055+.07*R()*(k/T),.052,R()<.06?.027:.0165)}
  this.nS=segs.length/8;this.seg=E.list(segs);this.nD=drops.length/4;this.dr=E.list(drops); },
 draw(E,{t,v,w,h}){ const dew=ss(5.2,.3,v), fr=ss(.1,-6.5,v); E.view({pos:[1.02,-.34,1.28],yaw:-32,pitch:12,fov:.44,shift:[.34,.02],tall:{fov:.60,shift:[-.10,.36]}}); const B=E.target(E.own('back'),640,360,'rgba16f',{mip:true}); const bw=B.w,bh=B.h; E.pass('back',E.S,{uCold:ss(1.5,-4,v)}); E.pass('blit',B,{uTex:E.S,uK:1}); E.mips(B);
  const U={uDew:dew,uFrost:fr,uFoc:1.30,uAp:.034}; E.draw('silk',E.S,{...U,uPts:this.seg},{n:4,inst:this.nS,blend:'over'}); if(fr>0)E.draw('ice',E.S,{...U,uPts:this.dr},{n:4,inst:this.nD*7,blend:'over'}); if(dew>0&&fr<1)E.draw('drop',E.S,{...U,uPts:this.dr,uBack:B},{n:4,inst:this.nD,blend:'over'}); },
 look:v=>({exp:.95,bloom:.10,sat:1.25,vig:.45,con:.5}),
});
}
