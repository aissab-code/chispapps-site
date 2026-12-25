// Page 10. Lightning over the sea. Every bolt is grown from scratch: a rough path that forks on its way down. Units: kilometres.
{
const SEA = `
uniform vec4 uB; uniform vec2 uFl;     // where the bolt leaves the cloud; how bright it is now, and how bright the far-off flicker is
const float BASE=1.02;
vec3 night(vec3 rd){ return mix(vec3(.0105,.0165,.0270),vec3(.0042,.0066,.0135),smoothstep(0.,.35,rd.y)); }
`;
SKIES.add({
 id:'lightning', title:'Lightning', kind:'Electricity', sym:'lightning', touch:'Tap the sky to call one down',
 text:'A channel of air about as wide as your thumb is heated to around 30,000 \u00b0C, five times hotter than the surface of the Sun. It expands faster than sound can travel, and that shock is thunder. Light reaches you at once. Sound needs three seconds for every kilometre.',
 dial:{label:'Distance of the strike',min:0,max:20,step:.1,start:3.6,low:'Right here',high:'20 km',read(v){const d=Math.max(.35,v),s=d/.34;return{big:d<1?Math.round(d*20)*50+' m':d.toFixed(1)+' km',small:s<3?'Flash and bang together':v>15.5?'Probably too far to hear':'Thunder after '+Math.round(s)+' seconds',note:s<30?'Less than 30 seconds between flash and thunder: you are within its reach. Go indoors.':v>15.5?'Beyond about 15 km the sound usually bends up and passes over your head. People call it heat lightning.':'Count the seconds and divide by three. That is the distance in kilometres.'}}},
 S:{
 // the underside of the storm, lit from within
 cloud: SEA+`
 float D(vec3 p){ vec3 q=p+vec3(uT*.010,0.,uT*.004); float hh=(p.y-BASE)/1.25; float n=n3l(q*vec3(.150,.26,.150),0.).r*.56+n3(q*vec3(.46,.62,.46)+.3).g*.29+n3(q*1.45+.7).r*.15+(n3(q*vec3(.33,.4,.33)).a-.45)*.16; return n-.545+.50*smoothstep(-.28,.75,hh); }
 void main(){ SLOW; vec3 rd=viewDir(); float k=max(rd.y,.0); vec3 c=vec3(0); float T=1., dn=dither(); vec3 nt=night(rd); if(rd.y<.004){ O=vec4(0); return; } float R=6371.; float t0=-R*k+sqrt(R*R*k*k+2.*R*(BASE-.30)), t1=-R*k+sqrt(R*R*k*k+2.*R*(BASE+1.15)); if(t0>70.){ O=vec4(0); return; } t1=min(t1,t0+11.); int N=HQ==1?64:22; float ds=(t1-t0)/float(N); vec2 fx=normalize(uB.xz+1e-4);
  for(int i=0;i<N;i++){ float t=t0+(float(i)+dn)*ds; vec3 p=uCam+rd*t; p.y+=t*t/12742.; float d=D(p); if(d<.0) continue; float e=sat(d*5.)*4.6; vec3 v=uB.xyz-p; float r=length(v); vec3 l=v/r; float g=D(p+l*.24); float dl=sat(.62-(g-d)*3.2-(g>0.?.10:0.)); vec3 s=vec3(.0125,.0175,.0275)*(.35+.9*sat(-(D(p-vec3(0,.22,0))-d)*2.4+.35)); s+=vec3(.70,.76,1.)*uFl.x*(1.9*exp(-r*.60)/(r*r+.10)+.36*exp(-r*.22)/(r+.6))*(.20+.95*dl); vec3 w=vec3(-9.,2.1,-17.)-p; float r2=dot(w,w); s+=vec3(.72,.70,1.)*uFl.y*1.1*exp(-sqrt(r2)*.16)/(r2*.10+1.); float f=exp(-t*.075); s=mix(nt*1.1+vec3(.55,.62,.95)*uFl.x*.020/(1.+r*.35),s,f); float a=1.-exp(-e*ds); c+=T*a*s; T*=1.-a; if(T<.02) break; }
  O=vec4(c,1.-T); }`,
 main: WATER+SEA+`
 uniform sampler2D uTex, uBolt; uniform float uLamp; uniform vec3 uBeam;
 vec4 cl(vec2 u,float l){ if(HQ==1) return textureLod(uTex,u,l); vec2 e=1.2/vec2(textureSize(uTex,0)); return textureLod(uTex,u,l)*.36+.16*(textureLod(uTex,u+e*vec2(.8,.3),l)+textureLod(uTex,u-e*vec2(.8,.3),l)+textureLod(uTex,u+e*vec2(-.3,.8),l)+textureLod(uTex,u+e*vec2(.3,-.8),l)); }
 vec3 up_(vec3 rd,float bl,bool b){ rd.y=max(rd.y,.001); vec3 c=night(rd); vec2 u=clamp(scr(rd),.002,.998); vec4 v=cl(u,bl); c=c*(1.-v.a)+v.rgb; vec2 q=vec2(rd.x/max(-rd.z,.05),0.); // rain-filled air glows around the channel
  float d=length(uB.xz), x=(rd.x/max(-rd.z,.02)-uB.x/-uB.z)*-uB.z; float cur=n2l(vec2(rd.x/max(-rd.z,.05)*1.7+rd.y*.25,rd.y*.10+uT*.01),1.).r; c+=vec3(.50,.60,1.)*uFl.x*.085/(abs(x)*.9+.22)*exp(-d*.055)*(.45+1.1*cur)*smoothstep(1.15/d*1.6,.0,rd.y)*min(1.,d*.7); if(b) c+=textureLod(uBolt,scr(rd),bl).rgb; return c; }
 // the headland and its lighthouse, 700 metres away, as angles
 float rock(float a){ float x=a-.165; if(x<0.) return -.01; float h=.052*smoothstep(0.,.20,x)+.030*smoothstep(.12,.62,x); h+=.012*(n2(vec2(a*1.6,.31)).b-.5)*smoothstep(0.,.05,x)+.0045*(n2(vec2(a*7.,.7)).b-.4); return h-.004; }
 const vec2 LH=vec2(.285,.036);
 void main(){ vec3 rd=viewDir(); vec3 c; float az=atan(rd.x,-rd.z), el=rd.y, px=pxs(); vec3 fl=vec3(.72,.78,1.)*uFl.x;
  if(rd.y>0.) c=up_(rd,0.,true); else { float t=uCam.y/-rd.y; vec2 p=(uCam.xz+rd.xz*t)*1000.; float tm=t*1000.; vec2 n=waves(p,tm,az,-rd.y)*2.1; vec2 sw=vec2(sin(dot(p,vec2(.031,.085))+uT*.8+3.*n2l(p*.0011,0.).r*6.),0.); n+=vec2(.018,.052)*sw.x*smoothstep(900.,40.,tm); vec3 N=normalize(vec3(n.x,1.,n.y*1.5)); vec3 r=reflect(rd,N); r.y=abs(r.y)+.004; float fr=.02+.98*pow(1.-sat(-dot(rd,N)),5.); c=vec3(0); float W=0.; for(int i=0;i<(HQ==1?9:5);i++){ float f=(float(i)+dither())/(HQ==1?9.:5.); vec3 q=normalize(vec3(r.x,r.y+f*f*.16,r.z)); float w=1.-.6*f; c+=up_(q,HQ==1?1.2:2.,true)*w; W+=w; } c=c/W*mix(fr,1.,.07); c+=vec3(.0022,.0050,.0075); float d=length(uCam.xz+rd.xz*t-uB.xz); c+=vec3(.026,.042,.052)*fl*(.55/(d*d*2.2+.55)+.030); 
   float fo=n2l(p*vec2(.020,.045)+vec2(uT*.012,0.),clamp(log2(tm*.03),0.,6.)).b*.6+n2l(p*.16,clamp(log2(tm*.12),0.,7.)).a*.55; float foam=smoothstep(.78,.98,fo+.13*sw.x)*smoothstep(700.,30.,tm); c+=foam*(vec3(.012,.016,.022)+fl*(.30/(d*d*1.6+.5)+.055)+vec3(1.,.78,.45)*uLamp*.012); 
   // the lamp on the water
   float lx=az-LH.x; c+=vec3(1.,.72,.36)*uLamp*.55*exp(-lx*lx/(.0009+.010*-rd.y))*(.25+1.6*smoothstep(.0,.05,n.y+.02))*exp(-(-rd.y)*7.); c=mix(c,night(rd)+fl*.012,1.-exp(-t*.11)); }
  // land
  float h=rock(az), ld=smoothstep(h+px,h-px,el)*step(-.0215-.012*smoothstep(.17,.5,az)+.004*n2(vec2(az*3.,.1)).r,el)*step(.165,az); if(ld>0.){ float n=.35+.65*n2(vec2(az*5.,el*9.+az*2.)).b, m=.30+.5*n2(vec2(az*23.,el*41.)).a; float side=sat(.5-(rock(az+.004)-rock(az-.004))*40.*sign(LH.x-uB.x/-uB.z)); vec3 k=vec3(.0052,.0066,.0088)*(.4+n)+vec3(.070,.072,.075)*fl*(.16+1.1*side*n*m*2.)/(1.+.10*uB.z*uB.z*.6)+vec3(1.,.74,.42)*uLamp*.018*exp(-length(vec2(az,el)-LH)*22.); c=mix(c,k,ld); }
  { vec2 p=vec2(az,el)-LH; float H=.066; float y=p.y/H; float w=mix(.0088,.0056,sat(y)); float a=smoothstep(w+px,w-px,abs(p.x))*step(-.15,y)*step(y,1.); float x=p.x/w; vec3 t=mix(vec3(.75,.74,.72),vec3(.42,.060,.045),step(.5,fract(y*2.5+.02))*step(y,.985)); float lt=sat(.5+.5*x*sign(uB.x/-uB.z-LH.x)); vec3 k=t*(vec3(.014,.018,.026)+fl*(.05+.62*lt)/(1.+.07*uB.z*uB.z)*.62); float win=smoothstep(.0011,.0004,abs(p.x))*smoothstep(.05,.02,abs(fract(y*3.+.3)-.5)); k+=vec3(1.,.62,.26)*win*.16; c=mix(c,k,a);
   float g=smoothstep(.0088+px,.0088-px,abs(p.x))*smoothstep(.0012+px,.0012-px,abs(p.y-H)); c=mix(c,vec3(.006)+fl*.06,g); float lr=smoothstep(.0046+px,.0046-px,abs(p.x))*step(H,p.y)*step(p.y,H+.0125); c=mix(c,vec3(1.,.70,.34)*(.35+2.8*uLamp),lr); float cap=smoothstep(px,-px,p.y-(H+.0125+.0062*(1.-abs(p.x)/.0056)))*step(H+.0125,p.y)*step(abs(p.x),.0056); c=mix(c,vec3(.008)+fl*.07,cap);
   vec2 o=p-vec2(0,H+.0065); float r=length(o); c+=vec3(1.,.72,.38)*uLamp*(.0016/(r*r+.00006)*.030+.055*exp(-r*22.)); 
   // two turning beams, seen because of the rain in the air
   vec3 L=vec3(sin(LH.x)*.7,uCam.y+.7*(LH.y+H+.0065),-cos(LH.x)*.7); for(int i=0;i<2;i++){ vec3 b=uBeam*(i==0?1.:-1.); vec3 w0=uCam-L; float B=dot(rd,b), D=dot(rd,w0), E=dot(b,w0), q=max(1.-B*B,0.); float s=(E-B*D)/max(q,1e-4), tt=(B*E-D)/max(q,1e-4); if(s>0.&&tt>0.&&(rd.y>-.02||tt<uCam.y/-rd.y)){ float d=length(w0+rd*tt-b*s); float wd=.0035+s*.060; c+=vec3(1.,.82,.55)*.0075*exp(-d*d/(wd*wd))/(wd*sqrt(q)+.004)*exp(-s*1.1)*(rd.y<0.?.5:1.)*.55; } } }
  O=vec4(c,1.); }`,
 bolt:{ v:SEA+`
 uniform sampler2D uSeg; uniform vec2 uGo; out vec2 vP; out float vW; out float vH;
 void main(){ ivec2 i=ivec2((gl_InstanceID*2)&1023,(gl_InstanceID*2)>>10); vec4 a=texelFetch(uSeg,i,0), b=texelFetch(uSeg,i+ivec2(1,0),0); vec3 A=a.xyz, B=b.xyz; float D=max(dot(uCam-A,uRot[2]),.02), px=2.*uFov/uRes.y*D; if(b.w>uGo.x){ gl_Position=vec4(2,2,2,1); return; } vec3 d=normalize(B-A), s=normalize(cross(d,A-uCam)); vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; float cw=max(px*mix(1.05,.72,smoothstep(3.,12.,D)),.00052)*mix(.62,1.25,a.w); float w=cw*6.; vec3 P=mix(A,B,q.y*.5+.5)+s*q.x*w+d*q.y*px*.4; vP=vec2(q.x*6.,q.y); bool M=a.w>.995; float tip=smoothstep(.10,0.,uGo.x-b.w); vW=a.w*(M?uGo.y:uGo.y*.42)+(1.-smoothstep(0.,.3,uGo.y))*(.012+.10*tip)*(M?1.:.8); vH=exp(-D*.045)*smoothstep(1.34,.98,A.y); gl_Position=projN(P,.01); }`,
  f:`in vec2 vP; in float vW; in float vH; void main(){ float x=vP.x; float g=exp(-x*x*1.5)*95.*vW+1.5*vW/(1.+x*x*1.6)*smoothstep(6.,2.5,abs(x)); O=vec4(mix(vec3(.62,.62,1.),vec3(.92,.94,1.),exp(-x*x))*g*vH,1.); }` },
 rain:{ v:SEA+`
 uniform float uLamp; out vec2 vP; out vec3 vC;
 void main(){ vec4 r=h41(float(gl_InstanceID)*1.7+3.); vec3 B=vec3(13.,7.5,11.); vec3 p=vec3(r.x*B.x-uT*1.6,r.y*B.y-uT*(8.+2.*r.w),r.z*B.z); p=mod(p,B)-vec3(B.x*.5,B.y*.5,B.z+.8); float D=-p.z, px=2.*uFov/uRes.y*D, w=max(.0011,px*.55); vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; vec3 ax=normalize(vec3(-.17,-1.,0.)); vec3 a=p+ax*q.y*.115*(.7+.6*r.w)+vec3(1,.0,0)*q.x*w; gl_Position=projN(uRot*a*.001+uCam,.0002); vP=q; vC=(vec3(.013,.017,.024)+vec3(.72,.80,1.)*uFl.x*.16/(1.+.16*uB.z*uB.z)+vec3(1.,.7,.4)*uLamp*.010)*min(1.,.0011/w*1.6)*smoothstep(.8,2.,D); }`,
  f:`in vec2 vP; in vec3 vC; void main(){ float a=exp(-vP.x*vP.x*2.)*(1.-vP.y*vP.y); O=vec4(vC*a,0.); }` },
 },
 init(E){ this.t0=-99; this.next=.9; this.far=-9; this.nf=3; this.hk=''; },
 // a new bolt: where (compass angle), how far, which one
 strike(E,az,km,seed){ const d=Math.max(.35,km),x=Math.sin(az)*d,z=-Math.cos(az)*d,R=rng(seed),dr=()=>(R()-.5)*.62*Math.min(1,d*.7); this.at=[x,1.30,z]; const s=growBolt({seed,from:[x+dr()*.4,1.36,z],to:[x+dr(),0,z+dr()*.5],rough:.25,levels:7,branches:15}).flat(); if(this.sg)E.gl.deleteTexture(this.sg.t); this.sg=E.list(s); this.nS=s.length/8; this.km=d },
 tap(E,x,y){ const a=E.w/E.h,px=((x*2-1)*a-E.U.uShift[0])*E.U.uFov; this.want=Math.atan(px); },
 draw(E,{t,v,w,h}){ E.view({pos:[0,.0165,0],yaw:0,pitch:9.5,fov:.47,shift:[.05,0],tall:{fov:.62,shift:[-.30,.16]}});
  const LEAD=.20; if(E.hq){const k=v+'';if(this.hk!==k){this.strike(E,v<1?-.16:-.055,v,v<1?5:19);this.hk=k} this.t0=t-LEAD-.012;this.far=-9} else { if(this.lt!==undefined&&t<this.lt-1){this.next=t+.8;this.t0=-99} this.lt=t; if(this.want!==undefined||t>this.next){const R=Math.random; this.strike(E,this.want??((R()-.5)*.62-.05),v,1+R()*1e7|0); this.want=undefined; this.t0=t; this.next=t+6.2+R()*4.5; SKIES.onStrike?.(this.km,LEAD)} if(t>this.nf){this.far=t;this.nf=t+2.4+Math.random()*4} }
  const d=t-this.t0-LEAD, st=x=>x<0?0:Math.exp(-x/.075)*Math.min(1,x/.008), I=d<0?0:Math.min(1.1,st(d)+.55*st(d-.17))+.05*Math.exp(-d/.35)*(d>0?1:0), go=d<0?clamp((d+LEAD)/LEAD):9, lead=d<0&&d>-LEAD; const f2=t-this.far,F=f2<0||f2>1.5?0:Math.exp(-f2/.22)*Math.min(1,f2/.05); const ang=E.hq?-1.22:t*.62; const bm=V.norm([Math.sin(ang),-.012,-Math.cos(ang)]),face=Math.max(0,Math.abs(bm[0]*Math.sin(.285)*-1+bm[2]*Math.cos(.285))); const lamp=.22+1.5*Math.pow(face,26);
  const U={uB:[...(this.at||[0,1.3,-4]),0],uFl:[I,F],uLamp:lamp,uBeam:bm}; const q=E.hq?1:.45,K=E.slow('c','cloud',w*q,h*q,U,{parts:2,k:.75,mip:true}); E.mips(K); const B=E.target(E.own('b'),w,h,'rgba16f',{mip:true}); E.clear(B); if(this.sg&&(lead||I>.004))E.draw('bolt',B,{...U,uSeg:this.sg,uGo:[lead?go:9,I]},{n:4,inst:this.nS,blend:'max'}); E.mips(B); E.pass('main',E.S,{...U,uTex:K,uBolt:B}); E.draw('rain',E.S,U,{n:4,inst:E.hq?3200:1900,blend:'add'}); },
 look:v=>({exp:1.75,bloom:.13,sat:1.12,vig:.38,con:.5}),
});
}
