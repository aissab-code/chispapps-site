'use strict';
// Twenty Skies - the drawing engine. Every picture in the book is computed here, live: no photographs, no footage.

// ------------------------------------------------------------------ small maths
const V = {
  sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
  dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
  len:a=>Math.hypot(a[0],a[1],a[2]), norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},
  mix:(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),
};
// 3x3 matrices are column major: [right, up, back]
const M = {
  look:(f,up,roll=0)=>{f=V.norm(f);let r=V.norm(V.cross(f,up)),u=V.cross(r,f);if(roll){const c=Math.cos(roll),s=Math.sin(roll),r2=V.add(V.mul(r,c),V.mul(u,s));u=V.sub(V.mul(u,c),V.mul(r,s));r=r2}return[...r,...u,-f[0],-f[1],-f[2]]},
  mul:(a,b)=>{const o=[];for(let c=0;c<3;c++)for(let r=0;r<3;r++)o.push(a[r]*b[c*3]+a[3+r]*b[c*3+1]+a[6+r]*b[c*3+2]);return o},
  T:a=>[a[0],a[3],a[6],a[1],a[4],a[7],a[2],a[5],a[8]], v:(a,p)=>[a[0]*p[0]+a[3]*p[1]+a[6]*p[2],a[1]*p[0]+a[4]*p[1]+a[7]*p[2],a[2]*p[0]+a[5]*p[1]+a[8]*p[2]],
  rx:a=>[1,0,0,0,Math.cos(a),Math.sin(a),0,-Math.sin(a),Math.cos(a)], ry:a=>[Math.cos(a),0,-Math.sin(a),0,1,0,Math.sin(a),0,Math.cos(a)], rz:a=>[Math.cos(a),Math.sin(a),0,-Math.sin(a),Math.cos(a),0,0,0,1], I:[1,0,0,0,1,0,0,0,1],
};
const DEG=Math.PI/180, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,k)=>a+(b-a)*k, ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
// monotone cubic through [x,value] keys; log=true interpolates magnitudes
function key(t,K,log){const n=K.length;if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];const y=i=>log?Math.log(K[i][1]):K[i][1];let i=0;while(t>K[i+1][0])i++;const h=j=>K[j+1][0]-K[j][0],d=j=>(y(j+1)-y(j))/h(j);
  const m=j=>{if(j===0)return d(0);if(j===n-1)return d(n-2);const a=d(j-1),b=d(j);if(a*b<=0)return 0;const w1=2*h(j)+h(j-1),w2=h(j)+2*h(j-1);return(w1+w2)/(w1/a+w2/b)};
  const H=h(i),s=(t-K[i][0])/H,a=y(i),b=y(i+1),r=(1+2*s)*(1-s)*(1-s)*a+s*(1-s)*(1-s)*H*m(i)+s*s*(3-2*s)*b+s*s*(s-1)*H*m(i+1);return log?Math.exp(r):r}
const rng=seed=>()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const halton=(k,b)=>{let f=1,r=0;while(k>0){f/=b;r+=f*(k%b);k=Math.floor(k/b)}return r};

// the book: every page registers itself here
const SKIES = { pages:[], add(p){ this.pages.push(p) } };

// ------------------------------------------------------------------ shared GLSL
const GL_BASE = `
precision highp float; precision highp int; precision highp sampler3D;
uniform vec2 uRes, uJit, uShift; uniform float uT, uFov, uFrame, uV, uAlt; uniform vec3 uCam, uSun, uSunC; uniform mat3 uRot;
uniform sampler3D uN3; uniform sampler2D uN2, uSky;
const float PI = 3.14159265;
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec4 h41(float p){ vec4 q=fract(vec4(p)*vec4(.1031,.1030,.0973,.1099)); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx); }
vec4 h43(vec3 p){ vec4 q=fract(vec4(p.xyzx)*vec4(.1031,.1030,.0973,.1099)); q+=dot(q,q.wzxy+33.33); return fract((q.xxyz+q.yzzw)*q.zywx); }
float sat(float x){ return clamp(x,0.,1.); }
vec3 sat3(vec3 x){ return clamp(x,0.,1.); }
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
// noise textures. 3D: r,g smooth, b ridged, a cells. 2D: r,g smooth, b ridged, a fine
vec4 n3(vec3 p){ return textureLod(uN3,p,0.); }
vec4 n3l(vec3 p,float l){ return textureLod(uN3,p,l); }
vec4 n2(vec2 p){ return textureLod(uN2,p,0.); }
vec4 n2l(vec2 p,float l){ return textureLod(uN2,p,l); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(12.566*k*sqrt(k)); }
// the sky dome: azimuth across, elevation up, finest at the horizon
vec2 skyUV(vec3 d){ float e=asin(clamp(d.y,-1.,1.))/(PI*.5); return vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5+.5*sign(e)*sqrt(abs(e))); }
vec3 skyDir(vec2 uv){ float s=uv.y*2.-1., e=sign(s)*s*s*PI*.5, a=(uv.x-.5)*2.*PI; return vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e)); }
vec3 sky(vec3 d){ return textureLod(uSky,skyUV(d),0.).rgb; }
vec3 skyB(vec3 d,float l){ return textureLod(uSky,skyUV(d),l).rgb; }
`;
const GL_F = GL_BASE + `
out vec4 O;
float dither(){ return fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*mod(uFrame,64.),vec2(.06711056,.00583715)))); }
vec2 pix(){ return (2.*(gl_FragCoord.xy+uJit)-uRes)/uRes.y-uShift; }
vec3 viewDir(){ return normalize(uRot*vec3(pix()*uFov,-1.)); }
float pxs(){ return 2.*uFov/uRes.y; }
uniform vec2 uPart; bool skip(){ ivec2 q=ivec2(gl_FragCoord.xy)>>1; int n=int(uPart.x); return n>1&&(n==4?(q.x&1)+2*(q.y&1):(q.x+q.y)%n)!=int(uPart.y); }
#define SLOW if(skip()) discard
`;
const GL_V = GL_BASE + `
// world to screen, n = nearest distance
vec4 projN(vec3 w,float n){ vec3 v=(w-uCam)*uRot; float a=uRes.y/uRes.x; vec2 p=v.xy/uFov+uShift*(-v.z); return vec4(vec2(p.x*a,p.y)-2.*uJit/uRes*(-v.z),-v.z-2.*n,-v.z); }
`;
const FULL_VS = `#version 300 es
void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(p,0,1); }`;

const STARS = `
// point stars on a cube grid; their size is tied to the pixel so they stay crisp at any resolution
vec3 bbody(float k){ return k<.5 ? mix(vec3(1.,.62,.36),vec3(1.,.95,.88),k*2.) : mix(vec3(1.,.95,.88),vec3(.62,.76,1.),k*2.-1.); }
vec3 starLayer(vec3 d,float n,float dens,float gain){
  vec3 a=abs(d); vec2 uv; float f;
  if(a.x>a.y&&a.x>a.z){ uv=d.yz/a.x; f=d.x>0.?0.:1.; } else if(a.y>a.z){ uv=d.xz/a.y; f=d.y>0.?2.:3.; } else { uv=d.xy/a.z; f=d.z>0.?4.:5.; }
  vec2 g=(uv*.5+.5)*n, c=floor(g); vec4 r=h43(vec3(c,f*17.+n)); if(r.x>dens) return vec3(0);
  vec2 q=(g-c-(.2+.6*r.yz))*2./n; float px=2.*uFov/min(uRes.y,1080.)*.75, m=pow(h12(c+f*31.+7.),7.);
  float fl=gain*(.05+3.2*m), w=px*(1.+.55*m);
  return bbody(r.w)*fl*exp(-dot(q,q)/(w*w));
}
vec3 stars(vec3 d){ return starLayer(d,38.,.30,2.1)+starLayer(d,96.,.27,.34)+starLayer(d,240.,.46,.11); }
`;

// a layer of broken cloud between two heights in km, lit by the sun. Returns colour (premultiplied) and cover
const CLOUD = `
float cshape(vec3 p,float cov,vec3 off,float sc,float hh){ if(hh<0.||hh>1.) return 0.; vec3 q=p*sc+off; float s=smoothstep(0.,.22,hh)*smoothstep(1.,.42,hh), n=n3(q).r*.56-(1.-cov)+(s-1.)*.42; if(n<-.34) return 0.; n+=n3(q*2.7+.31).g*.27+n3(q*7.9+.7).r*.12; if(HQ==1) n+=n3(q*19.+.2).g*.05; else n+=.025; return sat(n*5.); }
float cshapeL(vec3 p,float cov,vec3 off,float sc,float hh){ if(hh<0.||hh>1.) return 0.; vec3 q=p*sc+off; float s=smoothstep(0.,.22,hh)*smoothstep(1.,.42,hh); return sat((n3(q).r*.56+n3(q*2.7+.31).g*.27+.085-(1.-cov)+(s-1.)*.42)*5.); }
vec4 cloudLayer(vec3 rd,float h0,float h1,float cov,vec3 off,float sc,float dens,vec3 sunC,vec3 amb,int N,float dn){
  if(rd.y<.012) return vec4(0); float R=6371., k=rd.y; float t0=-R*k+sqrt(R*R*k*k+2.*R*h0+h0*h0), t1=-R*k+sqrt(R*R*k*k+2.*R*h1+h1*h1); if(t0>90.) return vec4(0); t1=min(t1,t0+14.); float ds=(t1-t0)/float(N), T=1.; vec3 c=vec3(0); float mu=dot(rd,uSun), ph=mix(hg(mu,.82),hg(mu,-.15),.35)*3.2+.10;
  for(int i=0;i<N;i++){ float t=t0+(float(i)+dn)*ds; vec3 p=rd*t; float y=length(p+vec3(0,R,0))-R, hh=(y-h0)/(h1-h0); float d=cshape(p,cov,off,sc,hh); if(d<.004) continue;
    float o=0., l=(h1-h0)*.16; for(int j=0;j<(HQ==1?3:2);j++){ vec3 q=p+uSun*l; o+=cshapeL(q,cov,off,sc,(q.y+dot(q.xz,q.xz)/12742.-h0)/(h1-h0))*l*(HQ==1?1.:1.35); l*=2.1; }
    float e=d*dens, a=1.-exp(-e*ds); float sun=exp(-o*dens*.9)*.8+exp(-o*dens*.22)*.2; c+=T*a*(sunC*sun*ph*(1.-.55*exp(-d*3.))*2.1+amb*(.45+.75*hh)); T*=1.-a; if(T<.01) break; }
  float f=exp(-t0*.022)*smoothstep(.010,.060,rd.y); return vec4(c,1.-T)*f; }
vec3 sunDisc(vec3 rd,float r){ float a=acos(clamp(dot(rd,uSun),-1.,1.)); return min(uSunC*60.,vec3(260.))*(1.-smoothstep(r*.9,r*1.08,a)); }
`;

// slopes of small waves. p: metres on the water, t: metres away, az and dn: compass angle and angle below the horizon. Far waves become the flat dashes the eye sees
const WATER = `
vec2 waves(vec2 p,float t,float az,float dn){ float l=clamp(log2(t*.11),0.,8.); vec2 a=(n2l(p*.031+vec2(uT*.010,uT*.004),l-2.).rg-.5)*.045+(n2l(p*.17-vec2(uT*.020,uT*.013),l).gr-.5)*.055+(n2l(p*.9+vec2(uT*.05,0.),l+2.).rg-.5)*.030; vec2 q=vec2(az*9.,-log2(dn+.012)*1.4); vec2 b=(n2(q+vec2(uT*.006,uT*.015)).rg-.5)*.060+(n2(q*vec2(2.3,2.1)+vec2(.3-uT*.009,uT*.021)).gr-.5)*.036; return mix(a,b,smoothstep(30.,300.,t)); }
// where on the screen (0..1) a direction points
vec2 scr(vec3 d){ vec3 v=d*uRot; return ((v.xy/max(-v.z,.01)/uFov+uShift)*vec2(uRes.y/uRes.x,1.))*.5+.5; }
`;
// colour of a spectrum: f(wavelength in nm) -> linear RGB, equal energy = white
function spectrumRGB(f,step=7.5){ const G=(x,m,a,b)=>{const t=(x-m)*(x<m?a:b);return Math.exp(-.5*t*t)}; let X=0,Y=0,Z=0,wx=0,wy=0,wz=0; for(let l=390;l<=700;l+=step){ const x=1.056*G(l,599.8,.0264,.0323)+.362*G(l,442,.0624,.0374)-.065*G(l,501.1,.0490,.0382),y=.821*G(l,568.8,.0213,.0247)+.286*G(l,530.9,.0613,.0322),z=1.217*G(l,437,.0845,.0278)+.681*G(l,459,.0385,.0725),v=f(l); X+=x*v;Y+=y*v;Z+=z*v;wx+=x;wy+=y;wz+=z } X=X/wx*.9505;Y/=wy;Z=Z/wz*1.089; return [3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.2040*Y+1.0570*Z] }

// grow a tree: returns limbs (two ends with radii) and leaf positions, in metres
function growTree({seed=1,height=7,trunk=.26,levels=7,spread=.62,up=.12,shrink=.79,leaves=8,leafR=.42,first=.30,twist=.35}={}){
  const R=rng(seed),limbs=[],leaf=[]; const g=()=>R()*2-1;
  const go=(p,d,r,len,lv)=>{ const n=lv<2?4:3; for(let i=0;i<n;i++){ d=V.norm(V.add(d,[g()*twist*.5,g()*twist*.3+up*(lv>0?1:.2),g()*twist*.5])); const q=V.add(p,V.mul(d,len/n)),r2=r*(lv===0?.93:.87); limbs.push([...p,r,...q,r2]); p=q;r=r2; if(lv>=levels-3)for(let k=0;k<leaves*(lv-levels+4)/3;k++){const a=[g(),g(),g()];if(V.dot(a,a)<1)leaf.push([...V.add(p,V.mul(a,leafR)),R()])}
      if(lv>0&&lv<levels-1&&i<n-1&&R()<.55){const s=V.norm(V.cross(d,[g(),g(),g()]));go(p,V.norm(V.add(V.mul(d,.62),V.mul(s,.78))),r*.55,len*shrink*.72,lv+2)} }
    if(lv>=levels)return; const m=lv===0?4:R()<.3?3:2,a0=R()*6.28; let x=V.norm(V.cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),y=V.cross(d,x); for(let i=0;i<m;i++){const a=a0+i*6.283/m+g()*.5,s=spread*(.65+.7*R()),v=V.add(V.mul(x,Math.cos(a)*s),V.mul(y,Math.sin(a)*s)); go(p,V.norm(V.add(d,v)),r*(m>2?.62:.72),len*shrink*(.8+.4*R()),lv+1)} };
  go([0,0,0],[0,1,0],trunk,height*first,0); const top=Math.max(...limbs.map(l=>l[5])),k=height/top; for(const l of limbs)for(let i=0;i<8;i++)l[i]*=k; for(const l of leaf)for(let i=0;i<3;i++)l[i]*=k; for(let i=leaf.length-1;i>0;i--){const j=R()*(i+1)|0;[leaf[i],leaf[j]]=[leaf[j],leaf[i]]} return{limbs,leaf} }

// grow a lightning channel between two points: a rough path with branches. Each piece: start, brightness, end, moment the leader gets there (0..1)
function growBolt({seed=1,from,to,rough=.24,levels=7,branches=13}){ const R=rng(seed),seg=[],H=V.len(V.sub(to,from)),j=()=>R()+R()-1;
  const path=(a,b,lv,amp)=>{let P=[a,b];for(let i=0;i<lv;i++){const Q=[P[0]];for(let k=0;k<P.length-1;k++){const p=P[k],q=P[k+1],L=V.len(V.sub(q,p));Q.push(V.add(V.mul(V.add(p,q),.5),[j()*L*amp,j()*L*amp*.45,j()*L*amp]),q)}P=Q}return P};
  const put=(P,w,s0,s1,main)=>{const n=P.length-1;for(let i=0;i<n;i++)seg.push([...P[i],main?1:w*(1-.85*i/n),...P[i+1],mix(s0,s1,i/n)])};
  const main=path(from,to,levels,rough); put(main,1,0,1,true);
  const br=(P,s0,s1,w,n,depth)=>{for(let k=0;k<n;k++){const i=(.05+.80*R())*(P.length-1)|0,p=P[i],s=mix(s0,s1,i/(P.length-1)),a=R()*6.283,L=H*(.09+.34*R()*R())*(depth?.42:1)*(1-.45*s),d=V.norm([Math.cos(a)*.95,-.40-.60*R(),Math.sin(a)*.95]),q=path(p,V.add(p,V.mul(d,L)),depth?4:5,rough*1.15),e=s+L/H*.9; put(q,w*(.22+.38*R()),s,e); if(depth<2)br(q,s,e,w*.5,2+R()*3|0,depth+1)}};
  br(main,0,1,1,branches,0); return seg }

const S0 = {};   // shaders every page can use
// the mountains, baked: height, shadow, how much sky each spot sees
S0.land=`uniform sampler2D uH; uniform vec3 uL0; uniform float uAo; float H(vec2 p){ return textureLod(uH,p/15.424+.5,0.).r; }
 void main(){ vec2 uv=gl_FragCoord.xy/uRes, p=(uv-.5)*15.424; float h=H(p), sh=1.; vec3 q=vec3(p.x,h+.012,p.y); float s=.02; for(int i=0;i<70;i++){ vec3 a=q+uL0*s; float d=a.y-H(a.xz); sh=min(sh,.5+.5*d/(s*.035)); if(sh<0.||a.y>3.) break; s+=max(.014,d*.65); } float ao=0.; if(uAo>.5){ for(int k=0;k<12;k++){ float an=float(k)*PI/6., m=0.; for(int i=1;i<14;i++){ float r=.02*pow(1.38,float(i)); m=max(m,(H(p+vec2(cos(an),sin(an))*r)-h)/r); } ao+=1./(1.+m*m); } } O=vec4(h,sat(sh),ao/12.,1.); }`;
S0.noise3 = `
uniform float uZ;
float g(vec3 i,vec3 f,float P,float s){ vec3 c=mod(i,P); vec4 h=h43(c+s*71.3)*2.-1.; return dot(normalize(h.xyz+1e-4),f); }
float pn(vec3 p,float P,float s){ vec3 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(g(i,f,P,s),g(i+vec3(1,0,0),f-vec3(1,0,0),P,s),u.x),mix(g(i+vec3(0,1,0),f-vec3(0,1,0),P,s),g(i+vec3(1,1,0),f-vec3(1,1,0),P,s),u.x),u.y),
            mix(mix(g(i+vec3(0,0,1),f-vec3(0,0,1),P,s),g(i+vec3(1,0,1),f-vec3(1,0,1),P,s),u.x),mix(g(i+vec3(0,1,1),f-vec3(0,1,1),P,s),g(i+vec3(1,1,1),f-vec3(1,1,1),P,s),u.x),u.y),u.z); }
void main(){ vec3 p=vec3(gl_FragCoord.xy/uRes,uZ); float a=0.,b=0.,r=0.,w=0.,k=.5,P=4.,rw=1.;
 for(int i=0;i<5;i++){ a+=k*pn(p*P,P,1.+float(i)); b+=k*pn(p*P,P,11.+float(i)); float q=1.-abs(pn(p*P,P,21.+float(i)))*1.9; q=max(q,0.); q*=q; r+=k*q*rw; rw=sat(q*1.6); k*=.5; P*=2.; }
 k=.6; P=5.; for(int o=0;o<3;o++){ vec3 g3=p*P,c=floor(g3); float m=9.; for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){ vec3 n=c+vec3(x,y,z); vec3 d=n+h43(mod(n,P)+37.).xyz-g3; m=min(m,dot(d,d)); } w+=k*(1.-sat(sqrt(m))); k*=.5; P*=2.; }
 O=vec4(a*1.25+.5,b*1.25+.5,r*1.15,w); }`;
S0.noise2 = `
float g(vec2 i,vec2 f,float P,float s){ float a=h12(mod(i,P)+s*37.7)*6.2832; return dot(vec2(cos(a),sin(a)),f); }
float pn(vec2 p,float P,float s){ vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(g(i,f,P,s),g(i+vec2(1,0),f-vec2(1,0),P,s),u.x),mix(g(i+vec2(0,1),f-vec2(0,1),P,s),g(i+vec2(1,1),f-vec2(1,1),P,s),u.x),u.y); }
void main(){ vec2 p=gl_FragCoord.xy/uRes; float a=0.,b=0.,r=0.,c=0.,k=.5,P=4.,rw=1.;
 for(int i=0;i<8;i++){ a+=k*pn(p*P,P,1.+float(i)); b+=k*pn(p*P,P,31.+float(i)); float q=max(1.-abs(pn(p*P,P,61.+float(i)))*1.7,0.); q*=q; r+=k*q*rw; rw=sat(q*1.5); k*=.52; P*=2.; }
 k=.5; P=64.; for(int i=0;i<4;i++){ c+=k*pn(p*P,P,91.+float(i)); k*=.6; P*=2.; }
 O=vec4(a*1.2+.5,b*1.2+.5,r*1.1,c*1.2+.5); }`;

// ---- the physical sky: Rayleigh, Mie and ozone, with multiple scattering (after Hillaire 2020). Units: kilometres.
const ATM = `
uniform float uMie; uniform sampler2D uTr, uMs;
const float RG=6371., RT=6471.; const vec3 bR=vec3(5.802,13.558,33.1)*1e-3, bO=vec3(.65,1.881,.085)*1e-3; const float bM=3.996e-3;
vec3 dens(float h){ h=max(h,0.); return vec3(exp(-h/8.),exp(-h/1.2)*uMie,max(0.,1.-abs(h-25.)/15.)); }
vec3 ext(vec3 D){ return bR*D.x+vec3(bM*1.11)*D.y+bO*D.z; }
vec2 sph(vec3 o,vec3 d,float r){ float b=dot(o,d),c=dot(o,o)-r*r,D=b*b-c; if(D<0.) return vec2(1e9,-1e9); D=sqrt(D); return vec2(-b-D,-b+D); }
vec2 trUV(float h,float mu){ return vec2(.5+.5*sign(mu)*sqrt(abs(mu)),sqrt(sat(h/100.))); }
vec3 sunAt(float h,float mu){ return textureLod(uTr,trUV(h,mu),0.).rgb; }
vec3 msAt(float h,float mu){ return textureLod(uMs,vec2(mu*.5+.5,sqrt(sat(h/100.))),0.).rgb; }
`;
S0.atmTr = ATM + `
void main(){ vec2 u=gl_FragCoord.xy/uRes; float x=u.x*2.-1., mu=sign(x)*x*x, h=u.y*u.y*100.; vec3 o=vec3(0,RG+h+.001,0), d=vec3(sqrt(max(0.,1.-mu*mu)),mu,0.);
 float tb=sph(o,d,RT).y; vec3 od=vec3(0); for(int i=0;i<60;i++){ float f=(float(i)+.5)/60., t=f*f*tb, ds=2.*f*tb/60.; od+=ext(dens(length(o+d*t)-RG))*ds; }
 float hz=-sqrt(max(0.,1.-(RG*RG)/((RG+h)*(RG+h)))); O=vec4(exp(-od)*smoothstep(hz-.0046,hz+.0046,mu),1.); }`;
S0.atmMs = ATM + `
void main(){ vec2 u=gl_FragCoord.xy/uRes; float mu=u.x*2.-1., h=u.y*u.y*100.; vec3 o=vec3(0,RG+h+.01,0), s=vec3(sqrt(max(0.,1.-mu*mu)),mu,0.); vec3 L=vec3(0),F=vec3(0);
 for(int i=0;i<8;i++) for(int j=0;j<8;j++){ float a=(float(i)+.5)/8.*2.*PI, c=1.-2.*(float(j)+.5)/8., q=sqrt(1.-c*c); vec3 d=vec3(cos(a)*q,c,sin(a)*q); vec2 g=sph(o,d,RG); bool hit=g.x>0.&&g.x<1e8; float tm=hit?g.x:sph(o,d,RT).y; vec3 od=vec3(0);
  for(int k=0;k<20;k++){ float f=(float(k)+.5)/20., t=f*f*tm, ds=2.*f*tm/20.; vec3 p=o+d*t; float r=length(p); vec3 D=dens(r-RG), e=ext(D), sc=bR*D.x+vec3(bM)*D.y; vec3 T=exp(-od-e*ds*.5); od+=e*ds; L+=T*sc*sunAt(r-RG,dot(p,s)/r)/12.566*ds; F+=T*sc*ds; }
  if(hit){ vec3 p=o+d*tm; float m=dot(normalize(p),s); L+=exp(-od)*max(m,0.)*sunAt(0.,m)*.25/PI; } }
 L/=64.; F/=64.; O=vec4(L/(1.-F),1.); }`;
S0.atmDome = ATM + `
uniform float uGr; uniform vec3 uGrC;
void main(){ vec3 d=skyDir(gl_FragCoord.xy/uRes), o=vec3(0,RG+uAlt+.002,0); vec2 g=sph(o,d,RG); bool hit=g.x>0.&&g.x<1e8; float tm=hit?g.x:sph(o,d,RT).y; vec3 od=vec3(0),L=vec3(0); float c=dot(d,uSun), pr=.0596831*(1.+c*c), pm=mix(hg(c,.78),hg(c,-.1),.12);
 for(int i=0;i<56;i++){ float f=(float(i)+.5)/56., t=f*f*tm, ds=2.*f*tm/56.; vec3 p=o+d*t; float r=length(p), h=r-RG, mu=dot(p,uSun)/r; vec3 D=dens(h), e=ext(D); vec3 S=(bR*D.x*pr+vec3(bM)*D.y*pm)*sunAt(h,mu)+(bR*D.x+vec3(bM)*D.y)*msAt(h,mu); vec3 T=exp(-od); L+=T*S*(1.-exp(-e*ds))/max(e,vec3(1e-9)); od+=e*ds; }
 if(hit){ vec3 p=normalize(o+d*tm); float m=dot(p,uSun); L+=exp(-od)*uGrC*uGr*(max(m,0.)*sunAt(0.,m)/PI+msAt(0.,m)); }
 O=vec4(L*20.,1.); }`;

S0.copy = `uniform sampler2D uTex; uniform float uK; void main(){ vec3 c=texelFetch(uTex,ivec2(gl_FragCoord.xy),0).rgb; c=min(max(c,0.),vec3(900.)); if(any(isnan(c))||any(isinf(c))) c=vec3(0); O=vec4(c*uK,uK); }`;
S0.blit = `uniform sampler2D uTex; uniform float uK; void main(){ O=vec4(textureLod(uTex,gl_FragCoord.xy/uRes,0.).rgb*uK,uK); }`;
S0.over = `uniform sampler2D uTex; void main(){ O=textureLod(uTex,gl_FragCoord.xy/uRes,0.); }`;
// the same, averaging 3 x 3 source pixels: removes the dither weave from a picture drawn small
S0.overs = `uniform sampler2D uTex; void main(){ vec2 e=1./vec2(textureSize(uTex,0)),u=gl_FragCoord.xy/uRes; vec4 s=vec4(0); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) s+=textureLod(uTex,u+e*vec2(x,y),0.); O=s/9.; }`;
S0.blend = `uniform sampler2D uA,uB; uniform float uK; void main(){ ivec2 i=ivec2(gl_FragCoord.xy); vec4 a=texelFetch(uA,i,0),b=texelFetch(uB,i,0); if(any(isnan(b))) b=a; O=mix(a,b,uK); }`;
// disc blur
S0.bokeh = `
uniform sampler2D uTex; uniform float uRad;
void main(){ vec2 px=1./uRes, uv=gl_FragCoord.xy*px; vec3 c=vec3(0); float w=0., a=dither()*6.2832; const int N=HQ==1?110:60; float lod=max(0.,log2(uRad/(HQ==1?7.:5.)));
 for(int i=0;i<N;i++){ float r=sqrt((float(i)+.5)/float(N)); a+=2.3999632; vec2 o=vec2(cos(a),sin(a))*r*uRad*px; vec3 s=min(textureLod(uTex,uv+o,lod).rgb,vec3(60.)); float k=.75+.45*smoothstep(.6,1.,r); c+=s*k; w+=k; } O=vec4(c/w,1.); }`;
S0.down = `uniform sampler2D uTex; uniform float uFirst; void main(){ vec2 uv=gl_FragCoord.xy/uRes, h=1./vec2(textureSize(uTex,0));
 #define s(x,y) textureLod(uTex,uv+vec2(x,y)*h*.5,0.).rgb
 vec3 a=s(-2,-2),b=s(0,-2),c=s(2,-2),d=s(-2,0),e=s(0,0),f=s(2,0),g=s(-2,2),i=s(0,2),j=s(2,2),k=s(-1,-1),l=s(1,-1),m=s(-1,1),n=s(1,1); vec3 r;
 if(uFirst>.5){
  #define W(x) (1./(1.+max(max((x).r,(x).g),(x).b)))
  vec3 A=(k+l+m+n)*.25,B=(a+b+d+e)*.25,C=(b+c+e+f)*.25,D=(d+e+g+i)*.25,E=(e+f+i+j)*.25; float wa=W(A)*.5,wb=W(B)*.125,wc=W(C)*.125,wd=W(D)*.125,we=W(E)*.125; r=(A*wa+B*wb+C*wc+D*wd+E*we)/(wa+wb+wc+wd+we); }
 else r=e*.125+(a+c+g+j)*.03125+(b+d+f+i)*.0625+(k+l+m+n)*.125; O=vec4(max(r,0.),1.); }`;
S0.up = `uniform sampler2D uTex; uniform float uK; void main(){ vec2 uv=gl_FragCoord.xy/uRes, h=1./vec2(textureSize(uTex,0));
 #define s(x,y) textureLod(uTex,uv+vec2(x,y)*h,0.).rgb
 O=vec4((s(0,0)*4.+(s(-1,0)+s(1,0)+s(0,-1)+s(0,1))*2.+s(-1,-1)+s(1,-1)+s(-1,1)+s(1,1))/16.*uK,uK); }`;
S0.post = `
uniform sampler2D uTex, uBloom; uniform float uExp, uBl, uVig, uSat, uCon, uGrain, uDim; uniform vec3 uTint, uLift;
vec3 agx(vec3 v){ const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
  v=M*v; v=clamp((log2(max(v,1e-10))+12.47393)/16.5,0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
  v=pow(max(v*1.03,0.),vec3(1.34)); float l=dot(v,vec3(.2126,.7152,.0722)); v=l+(v-l)*uSat; v=I*v; return clamp(v,0.,1.); }
// Catmull-Rom in five taps: keeps a picture drawn smaller than the screen crisp
vec3 tap(vec2 uv){ vec2 T=vec2(textureSize(uTex,0)); if(T.x>=uRes.x-1.) return textureLod(uTex,uv,0.).rgb; vec2 p=uv*T, c=floor(p-.5)+.5, f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w12=w1+w2, t0=(c-1.)/T, t3=(c+2.)/T, t12=(c+w2/w12)/T;
  vec4 r=vec4(0); r+=vec4(textureLod(uTex,vec2(t12.x,t0.y),0.).rgb,1.)*w12.x*w0.y; r+=vec4(textureLod(uTex,vec2(t0.x,t12.y),0.).rgb,1.)*w0.x*w12.y; r+=vec4(textureLod(uTex,t12,0.).rgb,1.)*w12.x*w12.y; r+=vec4(textureLod(uTex,vec2(t3.x,t12.y),0.).rgb,1.)*w3.x*w12.y; r+=vec4(textureLod(uTex,vec2(t12.x,t3.y),0.).rgb,1.)*w12.x*w3.y; return max(r.rgb/r.a,0.); }
void main(){ vec2 uv=gl_FragCoord.xy/uRes, c=uv-.5; c.x*=min(uRes.x/uRes.y,1.78)/1.78; float r2=dot(c,c);
 vec3 col=tap(uv); col=mix(col,textureLod(uBloom,uv,0.).rgb,uBl); col=col*uTint+uLift;
 col*=uExp*(1.-uVig*smoothstep(.10,.60,r2*1.6)); col=agx(col); col=mix(col,col*col*(3.-2.*col),uCon);
 vec2 s=gl_FragCoord.xy+mod(uFrame,911.)*vec2(17.13,9.71); float n=h12(s)+h12(s+71.7)-1., l=dot(col,vec3(.3,.6,.1)); col+=n*(uGrain*(.0045+.013*sqrt(l)*(1.-l))+.0022); O=vec4(col*uDim,1.); }`;
// two finished pages side by side while a page is being turned
S0.turn = `
uniform sampler2D uA,uB; uniform float uX;
void main(){ vec2 u=gl_FragCoord.xy/uRes; vec3 c; if(u.x<1.-uX){ c=textureLod(uA,vec2(u.x+uX*.42,u.y),0.).rgb*(1.-.62*uX); float d=(1.-uX-u.x)*uRes.x/uRes.y; c*=1.-.55*exp(-d*16.)*smoothstep(0.,.08,uX); } else { c=textureLod(uB,vec2(u.x-(1.-uX),u.y),0.).rgb; } O=vec4(c,1.); }`;

// ------------------------------------------------------------------ engine
class Engine {
  constructor(canvas,opt={}){
    this.c=canvas; this.hq=!!opt.hq; this.opt=opt; const gl=this.gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,powerPreference:'high-performance',preserveDrawingBuffer:this.hq}); if(!gl)throw new Error('WebGL2 is not available');
    if(!gl.getExtension('EXT_color_buffer_float')||!gl.getExtension('OES_texture_float_linear'))throw new Error('This GPU cannot draw to float textures'); gl.getExtension('EXT_float_blend');
    this.par=gl.getExtension('KHR_parallel_shader_compile'); this.P={}; this.vao=gl.createVertexArray(); this.rt={}; this.frame=0; this.U={uShift:[0,0],uFov:.45,uCam:[0,0,0],uRot:M.I,uSun:[0,1,0],uSunC:[1,1,1],uV:0,uAlt:0}; this.lay={wide:true}; gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
    this.dummy3=this.tex(1,1,'rgba16f',{d:1}); this.dummy2=this.tex(1,1,'rgba16f'); this.add('',S0);
  }
  // ---- programs. A page's shaders are compiled in the background, without stopping the picture
  src(s,vert){ return s.startsWith('#version')?s:'#version 300 es\n#define HQ '+(this.hq?1:0)+'\n'+(vert?GL_V:GL_F)+s }
  add(id,S){const gl=this.gl; for(const k in S){const n=id?id+'.'+k:k; if(this.P[n])continue; const s=S[k],v=s.v?this.src(s.v,true):FULL_VS,f=this.src(s.f||s); const p=gl.createProgram(),mk=(ty,x)=>{const q=gl.createShader(ty);gl.shaderSource(q,x);gl.compileShader(q);gl.attachShader(p,q);return q}; const a=mk(gl.VERTEX_SHADER,v),b=mk(gl.FRAGMENT_SHADER,f); gl.linkProgram(p); this.P[n]={p,a,b,u:null}}}
  linked(n){const gl=this.gl,P=this.P[n]; if(P.u)return true; if(this.par&&!gl.getProgramParameter(P.p,this.par.COMPLETION_STATUS_KHR))return false; if(!gl.getProgramParameter(P.p,gl.LINK_STATUS))throw new Error('shader '+n+': '+(gl.getShaderInfoLog(P.a)||'')+(gl.getShaderInfoLog(P.b)||'')+(gl.getProgramInfoLog(P.p)||''));
    const u={},c=gl.getProgramParameter(P.p,gl.ACTIVE_UNIFORMS); let unit=0; for(let i=0;i<c;i++){const q=gl.getActiveUniform(P.p,i),samp=[gl.SAMPLER_2D,gl.SAMPLER_3D].includes(q.type); u[q.name.replace('[0]','')]={l:gl.getUniformLocation(P.p,q.name),t:q.type,n:q.size,u:samp?unit++:-1}} P.u=u; gl.deleteShader(P.a);gl.deleteShader(P.b); return true}
  async wait(id){const all=()=>Object.keys(this.P).filter(n=>id?n.startsWith(id+'.'):!n.includes('.')); for(;;){let ok=true; for(const n of all())if(!this.linked(n)){ok=false;break} if(ok)return; await new Promise(r=>setTimeout(r,20))}}
  ready(id){for(const n in this.P)if(n.startsWith(id+'.')&&!this.linked(n))return false;return true}
  // ---- textures and targets
  tex(w,h,fmt,{data=null,filter='linear',wrap='clamp',mip=false,d=0}={}){const gl=this.gl,t=gl.createTexture(),T=d?gl.TEXTURE_3D:gl.TEXTURE_2D; gl.bindTexture(T,t); const F={rgba16f:[gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT],rg16f:[gl.RG16F,gl.RG,gl.HALF_FLOAT],r16f:[gl.R16F,gl.RED,gl.HALF_FLOAT],rgba32f:[gl.RGBA32F,gl.RGBA,gl.FLOAT],r32f:[gl.R32F,gl.RED,gl.FLOAT],rg32f:[gl.RG32F,gl.RG,gl.FLOAT],rgba8:[gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE],r8:[gl.R8,gl.RED,gl.UNSIGNED_BYTE]}[fmt];
    if(d)gl.texImage3D(T,0,F[0],w,h,d,0,F[1],F[2],null);else gl.texImage2D(T,0,F[0],w,h,0,F[1],F[2],data);
    const W=k=>({clamp:gl.CLAMP_TO_EDGE,repeat:gl.REPEAT,mirror:gl.MIRRORED_REPEAT})[k],w2=Array.isArray(wrap)?wrap:[wrap,wrap]; gl.texParameteri(T,gl.TEXTURE_WRAP_S,W(w2[0]));gl.texParameteri(T,gl.TEXTURE_WRAP_T,W(w2[1]));if(d)gl.texParameteri(T,gl.TEXTURE_WRAP_R,W(w2[0]));
    const L=filter==='linear'; gl.texParameteri(T,gl.TEXTURE_MAG_FILTER,L?gl.LINEAR:gl.NEAREST); gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:L?gl.LINEAR:gl.NEAREST); return{t,w,h,d,T,mip}}
  mips(x){const gl=this.gl;gl.bindTexture(x.T,x.t);gl.generateMipmap(x.T)}
  target(name,w,h,fmt='rgba16f',o={}){w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h)); let r=this.rt[name]; if(r&&r.w===w&&r.h===h)return r; const gl=this.gl; if(r){gl.deleteTexture(r.t);gl.deleteFramebuffer(r.f)} r=this.tex(w,h,fmt,o); r.f=gl.createFramebuffer(); r.fresh=true; gl.bindFramebuffer(gl.FRAMEBUFFER,r.f); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,r.t,0); gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT); return this.rt[name]=r}
  own(n){return this.cur.id+'.'+n}
  // a heavy picture that changes slowly: live, every frame redraws one part of the pixels in a fine pattern and blends it into what is there
  slow(name,prog,w,h,U,{parts=2,k=.5,mip=false,jit=false}={}){const n=this.own(name),r=this.target(n,w,h,'rgba16f',{mip}); if(this.hq){this.pass(prog,r,U);return r} const st=(this.sl??={}),i=st[n]=(st[n]||0)+1; if(jit){const c=Math.floor(i/parts)%16+1;U={...U,uJit:[halton(c,2)-.5,halton(c,3)-.5]}} /* one shift per full round, so neighbouring pixels agree */ if(r.fresh||this.cut){r.fresh=false;this.pass(prog,r,U);return r} this.pass(prog,r,{...U,uPart:[parts,parts===4?[0,3,1,2][i%4]:i%parts]},{blend:'mix',k:this.turning?Math.max(k,.8):k}); return r}
  free(id){const gl=this.gl;for(const n in this.rt)if(n.startsWith(id+'.')){gl.deleteTexture(this.rt[n].t);gl.deleteFramebuffer(this.rt[n].f);delete this.rt[n]}}
  clear(dst,c=[0,0,0,0]){const gl=this.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f);gl.clearColor(...c);gl.clear(gl.COLOR_BUFFER_BIT)}
  set(P,U){const gl=this.gl; for(const k in P.u){const q=P.u[k]; let v=U[k]; if(v===undefined)v=this.U[k]; if(q.u>=0){v=v||(q.t===gl.SAMPLER_3D?this.dummy3:this.dummy2); gl.activeTexture(gl.TEXTURE0+q.u);gl.bindTexture(v.T,v.t);gl.uniform1i(q.l,q.u);continue} if(v===undefined)continue; if(q.t===gl.FLOAT){if(q.n>1)gl.uniform1fv(q.l,v);else gl.uniform1f(q.l,v)} else if(q.t===gl.INT)gl.uniform1i(q.l,v); else if(q.t===gl.FLOAT_VEC2)gl.uniform2fv(q.l,v); else if(q.t===gl.FLOAT_VEC3)gl.uniform3fv(q.l,v); else if(q.t===gl.FLOAT_VEC4)gl.uniform4fv(q.l,v); else if(q.t===gl.FLOAT_MAT3)gl.uniformMatrix3fv(q.l,false,v)}}
  blend(m,k=1){const gl=this.gl; gl.blendEquation(m==='max'?gl.MAX:gl.FUNC_ADD); if(!m){gl.disable(gl.BLEND);return} gl.enable(gl.BLEND); if(m==='over')gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); else if(m==='add')gl.blendFunc(gl.ONE,gl.ONE); else if(m==='mul')gl.blendFunc(gl.ZERO,gl.SRC_COLOR); else{gl.blendColor(0,0,0,k);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA)}}
  prog(n){return this.P[this.cur?this.cur.id+'.'+n:n]||this.P[n]}
  std(w,h){return{uN3:this.n3,uN2:this.n2,uSky:this.dome,uRes:[w,h],uJit:this.jit||[0,0],uT:this.t||0,uFrame:this.frame,uPart:[1,0]}}
  tick(n,t){const gl=this.gl,q=this._q??=new Float32Array(4); gl.readPixels(0,0,1,1,gl.RGBA,gl.FLOAT,q); const a=performance.now(); this.prof[n]=(this.prof[n]||0)+a-t}
  // full screen pass; tiles>1 splits a heavy shader into short draws
  pass(name,dst,U={},{blend=null,k=1,tiles=1,box=null}={}){const gl=this.gl,P=this.prog(name),t0=this.prof&&performance.now(); if(!P.u)this.linked(P===this.P[name]?name:this.cur.id+'.'+name); gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null); const w=dst?dst.w:this.c.width,h=dst?dst.h:this.c.height; gl.viewport(0,0,w,h); gl.useProgram(P.p); gl.bindVertexArray(this.vao); this.set(P,{...this.std(w,h),...U}); this.blend(blend,k); if(this.hq&&w*h>5e5)tiles=Math.max(tiles,Math.ceil(w*h/5e5));
    if(box){gl.enable(gl.SCISSOR_TEST);gl.scissor(...box);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST)} else if(tiles>1){gl.enable(gl.SCISSOR_TEST);for(let i=0;i<tiles;i++){const a=Math.floor(h*i/tiles),b=Math.floor(h*(i+1)/tiles);gl.scissor(0,a,w,b-a);gl.drawArrays(gl.TRIANGLES,0,3);if(this.hq)gl.flush()}gl.disable(gl.SCISSOR_TEST)} else gl.drawArrays(gl.TRIANGLES,0,3); if(this.prof&&dst&&dst.t)this.tick(name,t0)}
  // geometry without buffers: the vertex shader works everything out from the vertex and instance numbers
  draw(name,dst,U,{mode='strip',n=4,inst=1,blend=null,depth=false,write=true}={}){const gl=this.gl,P=this.prog(name); gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f); gl.viewport(0,0,dst.w,dst.h); gl.useProgram(P.p); gl.bindVertexArray(this.vao); this.set(P,{...this.std(dst.w,dst.h),...U}); this.blend(blend); if(depth){gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(write)} const m={strip:gl.TRIANGLE_STRIP,tri:gl.TRIANGLES,points:gl.POINTS,lines:gl.LINES}[mode]; if(inst>1)gl.drawArraysInstanced(m,0,n,Math.floor(inst));else gl.drawArrays(m,0,Math.floor(n)); if(depth){gl.disable(gl.DEPTH_TEST);gl.depthMask(true)}}
  // draw solid geometry with a depth buffer and smooth edges, then copy it into dst
  solid(dst,fn){const gl=this.gl,s=this.hq?0:(this.msN??=Math.min(4,...[gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)[0]||0])); let r=this.ms; if(!r||r.w!==dst.w||r.h!==dst.h||r.s!==s){if(r){gl.deleteFramebuffer(r.f);gl.deleteRenderbuffer(r.a);gl.deleteRenderbuffer(r.b)} r=this.ms={w:dst.w,h:dst.h,s,f:gl.createFramebuffer(),a:gl.createRenderbuffer(),b:gl.createRenderbuffer()}; gl.bindFramebuffer(gl.FRAMEBUFFER,r.f); gl.bindRenderbuffer(gl.RENDERBUFFER,r.a);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.RGBA16F,r.w,r.h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,r.a); gl.bindRenderbuffer(gl.RENDERBUFFER,r.b);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,r.w,r.h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r.b)}
    gl.bindFramebuffer(gl.FRAMEBUFFER,r.f);gl.depthMask(true);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); fn(r); gl.bindFramebuffer(gl.READ_FRAMEBUFFER,r.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,dst.f);gl.blitFramebuffer(0,0,r.w,r.h,0,0,r.w,r.h,gl.COLOR_BUFFER_BIT,gl.NEAREST)}
  // running average over frames: turns a grainy, cheap picture into a smooth one while nothing moves fast
  hist(name,src,k){if(this.hq)return src; const n=this.own(name),o={}; let a=this.target(n+'A',src.w,src.h,'rgba16f',o),b=this.target(n+'B',src.w,src.h,'rgba16f',o); const st=(this.hs??={}); if(a.fresh||b.fresh||this.cut){a.fresh=b.fresh=false;k=1} if(st[n])[a,b]=[b,a]; this.pass('blend',b,{uA:a,uB:src,uK:k}); st[n]=!st[n]; return b}
  // a list of numbers as a texture for vertex shaders, 1024 texels wide: read with texelFetch(uX,ivec2(i&1023,i>>10),0)
  list(a){const n=Math.ceil(a.length/4),h=Math.max(1,Math.ceil(n/1024)),f=new Float32Array(1024*h*4);f.set(a);return this.data(1024,h,'rgba32f',f)}
  // the same, for numbers that change every frame (up to 1024 texels)
  feed(name,arr){const gl=this.gl,n=this.own(name),F=(this.fd??={}); let x=F[n]; if(!x)x=F[n]={t:this.data(1024,1,'rgba32f',new Float32Array(4096)),a:new Float32Array(4096)}; x.a.fill(0);x.a.set(arr.length>4096?arr.slice(0,4096):arr); gl.bindTexture(gl.TEXTURE_2D,x.t.t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,1024,1,gl.RGBA,gl.FLOAT,x.a); return x.t}
  data(w,h,fmt,arr,o={}){return this.tex(w,h,fmt,{data:arr,filter:'nearest',...o})}
  // read one pixel of a target without making the picture wait for it
  probe(r,cb){const gl=this.gl,b=gl.createBuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,r.f); gl.bindBuffer(gl.PIXEL_PACK_BUFFER,b); gl.bufferData(gl.PIXEL_PACK_BUFFER,16,gl.STREAM_READ); gl.readPixels(0,0,1,1,gl.RGBA,gl.FLOAT,0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null); const s=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0); gl.flush(); const t=()=>{const k=gl.clientWaitSync(s,0,0); if(k===gl.TIMEOUT_EXPIRED){setTimeout(t,8);return} gl.deleteSync(s); const o=new Float32Array(4); gl.bindBuffer(gl.PIXEL_PACK_BUFFER,b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,o); gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null); gl.deleteBuffer(b); cb(o)}; setTimeout(t,8)}
  // the mountains: one valley, 15 km wide, used by two pages
  async terrain(){ if(this.ter)return this.ter; const d=this.bytes(await this.image('img/terrain.png')),n=1024*1024,a=new Float32Array(n*4); this.Hm=new Float32Array(n); for(let i=0;i<n;i++){const h=(d[i*4]*256+d[i*4+1])/65535*3.2-.1;this.Hm[i]=h;a[i*4]=h;a[i*4+1]=d[i*4+2]/255;a[i*4+3]=1} return this.ter=this.tex(1024,1024,'rgba32f',{data:a,wrap:'mirror'}) }
  hAt(x,z){const N=1024,m=q=>{q=q/15.424+.5;q=Math.abs(((q+1)%2+2)%2-1);return q*N-.5};const u=clamp(m(x),0,N-1.001),v=clamp(m(z),0,N-1.001),i=u|0,j=v|0,f=u-i,g=v-j,H=this.Hm;return(H[j*N+i]*(1-f)+H[j*N+i+1]*f)*(1-g)+(H[(j+1)*N+i]*(1-f)+H[(j+1)*N+i+1]*f)*g}
  // ---- loading
  async image(url){const im=new Image();im.src=(window.ASSETS&&window.ASSETS[url])||url;await im.decode();return im}
  bytes(im){const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);return x.getImageData(0,0,c.width,c.height).data}
  upload(i,o={}){const gl=this.gl,t=this.tex(i.naturalWidth||i.width,i.naturalHeight||i.height,'rgba8',{mip:true,...o}); gl.bindTexture(gl.TEXTURE_2D,t.t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,i); this.mips(t); return t}
  async load(){ const gl=this.gl; await this.wait('');
    { const N=128,t=this.tex(N,N,'rgba16f',{d:N,wrap:'repeat',mip:true}),f=gl.createFramebuffer(); for(let z=0;z<N;z++){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,t.t,0,z);this.pass('noise3',{f,w:N,h:N},{uZ:(z+.5)/N})} this.mips(t); this.n3=t }
    { const r=this.target('n2',1024,1024,'rgba16f',{wrap:'repeat',mip:true}); this.pass('noise2',r); this.mips(r); this.n2=r } return this }
  // a page's own preparation, once
  async open(page){ if(page.up)return; this.add(page.id,page.S||{}); await this.wait(page.id); const c=this.cur; if(page.init){const r=page.init(this);if(r)await r} page.up=true; this.cur=c }
  // ---- the sky for a given sun: elevation and azimuth in degrees (azimuth 0 = straight ahead)
  sunThrough(sinEl,h=0,mie=1){const RG=6371,RT=6471,r=RG+h+.001,b=r*sinEl,D=b*b-r*r+RT*RT,tb=-b+Math.sqrt(D),od=[0,0,0]; for(let i=0;i<60;i++){const f=(i+.5)/60,t=f*f*tb,ds=2*f*tb/60,y=Math.max(0,Math.sqrt(r*r+t*t+2*t*b)-RG),R=Math.exp(-y/8),m=Math.exp(-y/1.2)*mie*4.436e-3,o=Math.max(0,1-Math.abs(y-25)/15);od[0]+=(5.802e-3*R+m+.65e-3*o)*ds;od[1]+=(13.558e-3*R+m+1.881e-3*o)*ds;od[2]+=(33.1e-3*R+m+.085e-3*o)*ds}
    const hz=-Math.sqrt(Math.max(0,1-(RG/(RG+h))**2)),v=ss(hz-.0046,hz+.0046,sinEl); return od.map(x=>Math.exp(-x)*v)}
  atmos({el=30,az=0,mie=1,alt=0,ground=.18,gc=[1,1,1],gain=1}={}){const e=el*DEG,a=az*DEG,s=[Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e)]; this.U.uSun=s; this.U.uAlt=alt; this.U.uMie=mie; const T=this.sunThrough(s[1],alt,mie); this.U.uSunC=T.map(x=>x*20/Math.PI*gain); this.sunT=T;
    const k=[el,az,mie,alt,ground,gc].join(); if(k===this.domeK)return; const Tr=this.target('atmTr',256,64,'rgba16f'),Ms=this.target('atmMs',32,32,'rgba16f'); if(this.mieK!==mie){this.pass('atmTr',Tr,{uMie:mie});this.pass('atmMs',Ms,{uMie:mie,uTr:Tr});this.mieK=mie} const d=this.target('dome',384,256,'rgba16f',{wrap:['repeat','clamp'],mip:true}); this.pass('atmDome',d,{uMie:mie,uTr:Tr,uMs:Ms,uGr:ground,uGrC:gc}); this.mips(d); this.dome=d; this.domeK=k; this.U.uTr=Tr; this.U.uMs=Ms}
  // ---- camera. shift moves the picture's centre away from the text: [x,y] in half picture heights
  view({pos=[0,0,0],yaw=0,pitch=0,roll=0,fov=.45,dir=null,shift=[0,0],tall=null}){const y=yaw*DEG,p=pitch*DEG,f=dir||[Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p)]; const a=this.w/this.h; let s=shift; if(a<1.15&&tall){fov=tall.fov??fov;s=tall.shift??[0,0]} else if(a<1.5)s=[shift[0]*ss(.9,1.5,a),shift[1]]; this.U.uCam=pos;this.U.uRot=M.look(f,[0,1,0],roll*DEG);this.U.uFov=fov;this.U.uShift=s}
  get tall(){return this.w/this.h<1.15}
  // screen position (0..1, bottom left origin) of a direction
  screen(d){const v=M.v(M.T(this.U.uRot),d);if(v[2]>-.02)return null;const a=this.w/this.h;return[((v[0]/-v[2]/this.U.uFov+this.U.uShift[0])/a)*.5+.5,(v[1]/-v[2]/this.U.uFov+this.U.uShift[1])*.5+.5]}
  // ---- one finished picture of one page. dst=null draws to the screen
  render(page,t,v,{w=this.c.width,h=this.c.height,samples=1,shutter=.4,dt=1/60,dst=null,dim=1}={}){
    const gl=this.gl; this.cur=page; this.w=w;this.h=h; this.dt=dt; const lv=(this.lv??={}); this.turning=lv[page.id]!==v; lv[page.id]=v; this.U.uV=v; const A=samples>1?this.target('acc',w,h,'rgba32f'):null; if(A)this.clear(A);
    for(let i=0;i<samples;i++){ this.frame++; this.si=i; this.sn=samples; this.jit=samples>1?[(halton(i+1,2)-.5)*1.1,(halton(i+1,3)-.5)*1.1]:[0,0]; this.t=t+(samples>1?((i+.5)/samples-.5)*shutter/30:0); this.S=this.target(page.id+'.scene',w,h); page.draw(this,{t:this.t,v,w,h,dt,first:i===0,k:(i+.5)/samples}); if(A)this.pass('copy',A,{uTex:this.S,uK:1/samples},{blend:'add'}); if(this.hq)gl.flush() }
    let src=A; if(!A){src=this.target('clean',w,h);this.pass('copy',src,{uTex:this.S,uK:1})} this.cut=false;
    let bw=w,bh=h,prev=src; const L=[],NL=h>1500?8:h>500?7:6; for(let i=0;i<NL;i++){bw=Math.max(2,bw>>1);bh=Math.max(2,bh>>1);const r=this.target('b'+i,bw,bh);this.pass('down',r,{uTex:prev,uFirst:i===0?1:0});L.push(r);prev=r} for(let i=NL-2;i>=0;i--)this.pass('up',L[i],{uTex:L[i+1],uK:1},{blend:'mix',k:.62});
    const k=page.look?page.look(v,t,this):{}; this.pass('post',dst,{uTex:src,uBloom:L[0],uExp:k.exp??1,uBl:k.bloom??.08,uVig:k.vig??.35,uSat:k.sat??1.25,uCon:k.con??.5,uGrain:k.grain??1,uTint:k.tint??[1,1,1],uLift:k.lift??[0,0,0],uDim:dim});
  }
}
