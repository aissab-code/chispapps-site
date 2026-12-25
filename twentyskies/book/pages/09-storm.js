// Page 9. Thunderstorm: one cumulonimbus, forty-seven kilometres away across a lake, from its first tower to its last scrap of anvil. Units: kilometres.
{
const STORM = `
uniform vec4 uTow[6], uAnv, uL[3]; uniform float uBase, uFray;     // towers: x, z, radius, top. Anvil: radius, height, drift, thickness
const vec3 C=vec3(1.5,0.,-47.);
float smx(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return max(a,b)+h*h*k*.25; }
float storm(vec3 p,bool fine){ vec3 q=p-C; float y=q.y; if(y<.6||y>16.5) return -1.2; float d=-9.; float bend=y*y*.016;
 for(int i=0;i<6;i++){ vec4 w=uTow[i]; if(w.z<=.01) continue; vec2 o=q.xz-w.xy-vec2(bend,0.); float r=w.z*(.86+.30*y/max(w.w,1.)); float yy=y-min(y,w.w-r); float k=r-length(vec3(o.x,yy,o.y)); d=smx(d,k,1.1); }
 float an=0.; if(uAnv.x>.5){ vec2 o=q.xz-vec2(uAnv.z,0.); float a=atan(o.y,o.x); float rr=length(o*vec2(1.,1.12))*(1.+.22*(n2l(vec2(a*.12,.31),2.).r-.5)*2.); float x=rr/uAnv.x; float th=uAnv.w*(1.-.78*smoothstep(.10,1.,x)); float ya=uAnv.y-.55*smoothstep(.1,1.,x)*0.+.35*x; float k=min(th-abs(y-ya)*(y>ya?1.5:1.),(1.-x)*uAnv.x*.10); an=smoothstep(-.6,.5,k-d); d=smx(d,k,1.3); }
 float cut=(y-uBase)*1.6; d=min(d,cut); if(d<-1.5) return d+.35; vec3 r=q; r.y-=uT*.016*(1.-an); r.x-=uT*.006*an;
 float n=n3l(r*.058+.2,0.).a*.42+n3l(r*.142+.5,0.).a*.36+n3(r*.36).a*.24; n+=fine?n3(r*.92+.3).a*.12+n3(r*2.3).a*.05:.080; float m=n3l(r*vec3(.030,.10,.05)+.4,0.).r*.9+n3(r*vec3(.085,.3,.16)).r*.35; return d+mix((n-.60)*3.0,(m-.60)*1.25,an)-uFray*(1.-an)*1.1*n3l(r*.11,0.).r; }
`;
SKIES.add({
 id:'storm', title:'Thunderstorm', kind:'Heat, rising', sym:'storm',
 text:'Warm wet air rises, its water condenses, and the heat that sets free makes it rise faster still. The tower climbs until it meets the stratosphere, a lid of warmer air, and spreads out flat like an anvil. About two thousand of these are at work somewhere on Earth right now.',
 dial:{label:'Age of the storm',min:0,max:60,step:.2,start:31,low:'First minute',high:'One hour',read(v){const top=key(v,[[0,3.2],[8,5.5],[20,11.5],[28,13.6],[60,12.6]]);return{big:Math.round(v)+' min',small:v<12?'Towering cumulus':v<20?'The tower reaches ice':v<42?'Mature: updraft and downpour side by side':'Dying',note:v<12?'Only rising air. The top climbs at the speed of a lift in a skyscraper.':v<20?'Ice and soft hail collide inside, and charge begins to separate.':v<42?'Top at '+top.toFixed(0)+' km, higher than airliners fly. Lightning flickers inside.':'The falling rain has cooled the ground and cut off its own supply. Only the anvil is left.'}}},
 S:{
 vol: ATM+STORM+`
 void main(){ SLOW; vec3 rd=viewDir(), ro=uCam; float dn=dither(); if(rd.y<-.012||rd.z>-.1){ O=vec4(0); return; } vec3 amb=skyB(vec3(0,1,0),5.), glow=skyB(normalize(vec3(uSun.x,.10,uSun.z)),3.), low=skyB(vec3(rd.x,.03,rd.z),3.); float T=1.; vec3 c=vec3(0); float t=12., tm=min(96.,16.4/max(rd.y,.001)); t+=dn*.3; float b=dot(ro.xz-C.xz,rd.xz);
  for(int i=0;i<(HQ==1?360:116);i++){ if(t>tm||T<.02) break; vec3 p=ro+rd*t; p.y+=t*t/12742.; float d=storm(p,true); if(d<=0.){ t+=max(HQ==1?.09:.20,-d*.62); continue; } float ds=HQ==1?.06:.17; float de=sat(d*mix(5.,2.2,smoothstep(9.,11.5,p.y))); float mu=dot(normalize(p+vec3(0,RG,0)),uSun); vec3 sc=sunAt(max(p.y,0.),mu)*6.366; float od=0., l=.22; if(lum(sc)>.001) for(int j=0;j<(HQ==1?6:4);j++){ od+=sat(storm(p+uSun*l,false)*1.8)*l; l*=HQ==1?1.75:2.2; }
   float lam=exp(-od*2.6)*.72+exp(-od*.62)*.28; float cav=smoothstep(0.,1.1,d); float hh=sat(p.y/13.); vec3 s=sc*lam*(.36-.10*cav)+(amb*(.42+.70*hh)+glow*.10*(.4+hh))*(1.-.42*cav);
   for(int k=0;k<3;k++){ vec3 v=uL[k].xyz-p; float r2=dot(v,v); s+=vec3(.62,.70,1.)*uL[k].w*exp(-sqrt(r2)*.40)/(r2+2.6)*(.45+.55*de); }
   s=mix(low,s,exp(-t*.0062)); float a=1.-exp(-de*mix(6.5,3.2,smoothstep(9.,11.5,p.y))*ds); c+=T*a*s; T*=1.-a; t+=ds; }
  O=vec4(c,1.-T); }`,
 main: STARS+WATER+STORM+`
 uniform sampler2D uTex, uBolt; uniform float uRain, uStar, uFlash;
 vec4 V4(vec2 u){ if(HQ==1) return textureLod(uTex,u,0.); vec2 e=1./vec2(textureSize(uTex,0)); return textureLod(uTex,u,0.)*.36+.16*(textureLod(uTex,u+e*vec2(.8,.3),0.)+textureLod(uTex,u-e*vec2(.8,.3),0.)+textureLod(uTex,u+e*vec2(-.3,.8),0.)+textureLod(uTex,u+e*vec2(.3,-.8),0.)); }
 vec3 up_(vec3 rd,float bl){ rd.y=max(rd.y,.0006); vec3 c=skyB(rd,bl); if(bl<.5) c+=stars(rd)*uStar*smoothstep(.10,.55,rd.y)*1.0; 
  // rain falling from the base, seen against the glow
  float k=47./max(-rd.z,.1); vec2 q=vec2(rd.x*k-1.5,rd.y*k); float cu=smoothstep(5.2,2.0,abs(q.x+.6-.22*(1.3-q.y)))*smoothstep(1.75,1.0,q.y); float sr=n2l(vec2(q.x*.085+q.y*.020,q.y*.010+uT*.004),1.).r*.65+n2(vec2(q.x*.33+q.y*.07,q.y*.03+uT*.012)).g*.35; float ra=sat(cu*(.25+1.5*sr))*uRain; c=mix(c,skyB(vec3(rd.x,.05,rd.z),4.)*.34+skyB(vec3(0,1,0),5.)*.35+vec3(.5,.6,1.)*uFlash*.05,ra*.82);
  vec2 u=scr(rd); vec4 v=V4(clamp(u,.001,.999)); c=c*(1.-v.a)+v.rgb; c+=textureLod(uBolt,clamp(u,0.,1.),bl).rgb; return c; }
 float shore(float az){ return .0026+.030*max(n2l(vec2(az*.42+.16,.4),1.).r-.42,0.)+.0016*n2(vec2(az*3.1,.2)).a+.0010*n2(vec2(az*11.,.6)).r; }
 vec3 land(vec3 rd,vec3 c,float k){ float az=atan(rd.x,-rd.z), h=shore(az), e=abs(rd.y); float w=pxs(); c=mix(c,skyB(vec3(rd.x,.03,rd.z),4.)*.055+vec3(.0015,.002,.004),smoothstep(h+w,h-w,e)*.985); for(int i=0;i<16;i++){ vec4 r=h41(float(i)*2.3+5.); float x=-.33+.052*float(i)+.04*r.x; if(r.w>.72) continue; vec2 q=vec2(az-x,(e-.0009-.0013*r.y)*1.); float s=max(w*.62,.00042); c+=mix(vec3(1.,.55,.20),vec3(1.,.82,.58),r.z)*k*(.35+1.4*r.w)*exp(-dot(q,q)/(s*s)); } return c; }
 void main(){ vec3 rd=viewDir(); vec3 c; if(rd.y>0.){ c=up_(rd,0.); c=land(rd,c,1.); } else { float t=uCam.y/-rd.y; vec2 p=(uCam.xz+rd.xz*t)*1000.; vec2 n=waves(p,t*1000.,atan(rd.x,-rd.z),-rd.y); float calm=smoothstep(.40,.62,n2l(vec2(atan(rd.x,-rd.z)*1.1,-log2(-rd.y+.01)*.35+uT*.0015),0.).r); n*=mix(.40,1.25,calm)*mix(1.,.55,smoothstep(.1,6.,t)); vec3 N=normalize(vec3(n.x,1.,n.y*1.6)); vec3 r=reflect(rd,N); r.y=abs(r.y); float fr=.02+.98*pow(1.-sat(-dot(rd,N)),5.); vec3 k=up_(r,.51); k=land(r,k,.55); c=mix(vec3(.0018,.0035,.0065)+skyB(vec3(0,1,0),5.)*.035,k,mix(fr,1.,.10)); }
  O=vec4(c,1.); }`,
 bolt:{ v:STORM+`
 uniform sampler2D uSeg; uniform float uI; out vec2 vP; out float vW;
 void main(){ vec4 a=texelFetch(uSeg,ivec2((gl_InstanceID*2)&1023,(gl_InstanceID*2)>>10),0), b=texelFetch(uSeg,ivec2((gl_InstanceID*2+1)&1023,(gl_InstanceID*2+1)>>10),0); vec3 A=a.xyz+C, B=b.xyz+C; float D=dot(uCam-A,uRot[2]), px=2.*uFov/uRes.y*D; vec3 d=normalize(B-A), s=normalize(cross(d,A-uCam)); vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; float w=px*3.6; vec3 P=mix(A,B,q.y*.5+.5)+s*q.x*w+d*q.y*px*.4; vP=vec2(q.x*4.5,q.y); vW=a.w*(a.w>.995?1.:.6); gl_Position=projN(P,.05); }`,
  f:`uniform float uI; in vec2 vP; in float vW; void main(){ float x=vP.x; float g=exp(-x*x*2.6)*15.*vW*vW+.16*vW/(1.+x*x*2.)*smoothstep(4.5,2.,abs(x)); O=vec4(vec3(.80,.84,1.)*g*uI,1.); }` },
 // reeds on our own bank
 reed:{ v:`
 out float vK; out float vH;
 void main(){ int id=gl_InstanceID; vec4 r=h41(float(id)*1.37+2.), z=h41(float(id)*2.9+8.); bool R=r.w>.30; float x=R?mix(1.05,5.2,pow(r.x,.75)):-mix(2.6,6.2,r.x); float D=4.6+3.6*r.y; vec3 b=vec3(x*D*.22,-3.0,-D); float H=(R?1.45+1.25*z.x+.28*(x-1.):1.0+1.2*z.x)+1.25; int s=gl_VertexID>>1; float t=float(s)/11., sd=float(gl_VertexID&1)*2.-1.; bool cat=z.y>.70; float lean=(z.z-.5)*.40+.045*sin(uT*.8+x*1.3)+.02*sin(uT*2.1+float(id)); vec3 p=b+vec3(lean*t*t*H*.6,H*t*(1.-.10*lean*lean),0.); if(!cat) p+=vec3(sign(lean)*.30*pow(t,4.)*H*.5,-.20*pow(t,5.)*H,0.); float w=cat?(t>.80&&t<.95?.017:.0042):mix(.011,.0012,t)*(.7+.6*z.w); p.x+=sd*w; vK=sd; vH=t; vec3 W=vec3(p.x,p.y+3.,p.z)*.001+vec3(0,.0004,0)+vec3(uCam.x,0,uCam.z); gl_Position=projN(W,.0002); }`,
  f:`uniform float uFlash; in float vK; in float vH; void main(){ vec3 a=skyB(vec3(0,1,0),5.), g=skyB(vec3(uSun.x,.06,uSun.z),3.); O=vec4(vec3(.040,.046,.030)*(a*.55+g*.40*smoothstep(-.2,1.,vK))+vec3(.02,.025,.04)*uFlash*.25,1.); }` },
 },
 init(E){ this.next=1.2; this.fl=[[0,0,0,-9,0],[0,0,0,-9,0],[0,0,0,-9,0]]; this.bT=-9; this.bN=6; this.sg=null; },
 strike(E,seed){ const R=rng(seed),sd=R()<.5?-1:1,x=sd*(3.6+R()*1.6)+.4,y=3.4+R()*2.6,z=5.2+R(); const s=growBolt({seed,from:[x-sd*1.2,y,z-1.4],to:[x+sd*(1.5+3.*R()),.02,z+1.5],rough:.27,levels:7,branches:9}).flat(); if(this.sg)E.gl.deleteTexture(this.sg.t); this.sg=E.list(s); this.nS=s.length/8 },
 draw(E,{t,v,w,h}){ const el=key(v,[[0,4.6],[18,1.0],[31,-.9],[45,-2.3],[60,-3.3]]); E.atmos({el,az:-104,mie:1.5,ground:.08}); E.view({pos:[0,.0031,0],yaw:0,pitch:11.4,fov:.315,shift:[.13,-.02],tall:{fov:.40,shift:[-.16,.14]}});
  const top=key(v,[[0,3.0],[8,5.6],[20,11.4],[28,13.7],[40,13.2],[60,12.4]]),die=ss(40,57,v),gr=ss(0,20,v); const tow=[[0,0,mix(1.55,3.7,gr),top],[-3.6,.8,mix(1.0,2.7,gr),mix(1.9,8.6,ss(2,24,v))],[3.4,1.4,mix(.9,2.8,gr),mix(1.6,9.8,ss(4,24,v))],[-6.6,1.6,mix(.8,1.9,ss(6,26,v)),mix(1.4,5.0,ss(8,30,v))],[-9.0,2.2,mix(0,1.4,ss(10,30,v)),mix(1.3,3.2,ss(12,34,v))],[1.2,2.6,mix(.9,2.4,gr),mix(1.8,7.4,ss(1,22,v))]]; for(const q of tow){q[2]*=1-.55*die;q[3]=mix(q[3],q[3]*(q===tow[0]?1:.8),die)} const an=ss(17,46,v),U={uTow:tow.flat(),uAnv:[an>0?mix(2,27,Math.pow(an,.8)):0,mix(11.3,12.4,an),mix(0,9.5,an),mix(.35,1.55,ss(17,30,v))],uBase:mix(1.05,mix(1.05,8.6,ss(46,60,v)),die),uFray:die*.9,uRain:ss(20,30,v)*(1-ss(44,58,v))};
  // lightning inside the cloud: a new flash every second or so while the storm is ripe
  const act=ss(14,24,v)*(1-ss(42,56,v)); if(E.hq){ const g=.8*act; this.fl=[[-1.2,6.2,1.6,t-.04,g*1.25],[2.9,9.0,2.6,t-.05,g*.62],[-4.4,3.6,2.4,t-.05,g*.5]]; if(this.hqS!==1){this.strike(E,41);this.hqS=1} this.bT=t-.03 } else { if(t>this.next||t<this.next-9){ const R=Math.random; this.fl.shift(); this.fl.push([(R()-.55)*8,2.6+R()*7.5,1+R()*2.4,t,(.5+.8*R())*act]); this.next=t+.75+R()*1.7; if(--this.bN<=0&&act>.4){this.strike(E,1+R()*1e6|0);this.bT=t;this.bN=3+R()*3|0} } }
  const F=a=>{const d=t-a;return d<0?0:Math.exp(-d/.16)*(d<.02?d/.02:1)*(.72+.28*Math.cos(d*34))}; const L=this.fl.flatMap(f=>[f[0]+1.5,f[1],f[2]-47,5.2*f[4]*F(f[3])]); const bi=this.sg?F(this.bT)*act:0,fl=this.fl.reduce((s,f)=>s+f[4]*F(f[3]),0)+bi*2; U.uL=L; const q=E.hq?1:.45,k=E.slow('v','vol',w*q,h*q,U,{parts:3,k:.6}); const B=E.target(E.own('b'),w,h,'rgba16f',{mip:true}); E.clear(B); if(bi>.01){E.draw('bolt',B,{...U,uSeg:this.sg,uI:bi},{n:4,inst:this.nS,blend:'max'})} E.mips(B);
  E.solid(E.S,g=>{E.pass('main',g,{...U,uTex:k,uBolt:B,uStar:.55*ss(-.9,-3.0,el),uFlash:fl}); E.draw('reed',g,{uFlash:fl},{n:24,inst:230,depth:true})}); },
 look:v=>({exp:key(v,[[0,.95],[18,1.65],[31,3.3],[45,5.6],[60,7.0]],true),bloom:.10,sat:1.22,vig:.36,con:.55}),
});
}
