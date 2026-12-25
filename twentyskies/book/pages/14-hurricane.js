// Page 14. Hurricane, from orbit: a height map of cloud wound into a spiral, lit by a low sun. Units: kilometres.
{
const CYC = `
uniform float uI, uEye, uSpin;     // how organised it is (0..1), radius of the eye, and the slow turn
`;
SKIES.add({
 id:'hurricane', title:'Hurricane', kind:'Heat of the sea', sym:'hurricane',
 text:'A hurricane is an engine that runs on warm water. Vapour rises from the sea, condenses around the centre and releases its heat; the pressure drops, and more wet air rushes in. The Earth\u2019s rotation bends that inflow into a spiral. Hurricane, typhoon and cyclone are three names for the same storm.',
 dial:{label:'Temperature of the sea',min:24,max:31,step:.02,start:29.4,low:'24 \u00b0C',high:'31 \u00b0C',read(v){const w=v<26.5?35+(v-24)*8:key(v,[[26.5,58],[27.5,95],[28.2,140],[29,195],[30,250],[31,295]]),c=w<63?-1:w<119?0:w<154?1:w<178?2:w<209?3:w<252?4:5;return{big:v.toFixed(1)+' \u00b0C',small:c<0?'A loose cluster of thunderstorms':c===0?'Tropical storm, '+Math.round(w/5)*5+' km/h':'Category '+c+', '+Math.round(w/5)*5+' km/h',note:v<26.5?'Below about 26.5 \u00b0C the sea cannot feed a hurricane.':c<1?'Bands begin to curl around a centre.':c<3?'An eye opens where dry air sinks through the middle.':'With calm winds higher up, water this warm can support a storm of this strength. Around the clear eye stands a ring of cloud 15 km high.'}}},
 S:{
 // height of the cloud tops (km), how solid they are, thin high cloud. One texel is about a kilometre
 map: CYC+`
 float tex(vec2 p,float f,float o){ return n2(p*f+o).r; }
 vec3 field(vec2 p,float tw){ float r=length(p), a=atan(p.y,p.x)+tw; vec2 q; float I=uI; 
  // wind the plane into a logarithmic spiral, more tightly the stronger the storm
  float k=mix(.35,2.55,I); float an=a+k*log(r+38.)*.92; vec2 s=vec2(cos(an),sin(an))*r; vec2 w=(n2l(s*.0011,1.).rg-.5)*mix(260.,90.,I); vec2 z=s+w;
  float big=n2l(z*.00135+.13,0.).r, mid=n2(z*.0046+.4).r, cel=n2(z*.0135).g, fin=n2(z*.047+.2).r, bub=n2(z*.021+.7).b;
  // rain bands: two arms and their broken neighbours
  float arm=.5+.5*cos(2.*an+1.1*sin(an+1.)+(big-.5)*5.); float b2=.5+.5*cos(5.*an+(mid-.5)*4.+r*.006); float fall=smoothstep(860.,240.,r+260.*(big-.5)); float band=smoothstep(.60,.96,arm*.60+b2*.18+(mid-.5)*.95+(cel-.5)*.45+.16+.10*smoothstep(620.,200.,r))*fall; float hb=band*(3.5+9.5*smoothstep(.42,.72,cel*.6+mid*.5));
  // loose storms when nothing holds them together
  float loose=smoothstep(.57,.70,big*.42+mid*.46+cel*.22-.02)*smoothstep(620.,120.,length(p-vec2(-60.,40.))+190.*(mid-.5)); float hl=loose*(6.+9.*smoothstep(.45,.7,cel));
  float RC=mix(60.,265.,I)*(1.+.28*cos(an*1.+.8)*(1.-I*.45)+.35*(big-.5)); float cdo=smoothstep(RC,RC*.52,r+36.*(mid-.5)+16.*(cel-.5)); float hc=cdo*(12.4+2.6*smoothstep(RC*.8,uEye*2.,r)+1.5*(mid-.5)+.9*(bub-.5)*(1.-.5*I)); 
  float H=mix(max(hl,hb*.55),max(hb,hc),smoothstep(.05,.45,I)); H=max(H,hc*smoothstep(.0,.35,I)); H+=(fin-.5)*.80*smoothstep(1.,6.,H)+(bub-.42)*1.6*smoothstep(3.,9.,H)*(1.-.62*cdo);
  // fair-weather clouds in lines far from the centre
  float cu=smoothstep(.62,.78,fin*.50+cel*.42+mid*.20)*(.7+1.6*fin)*smoothstep(.47,.60,big*.6+mid*.42); H=max(H,cu);
  // the eye: the wall opens upward like a stadium
  float eye=smoothstep(uEye*.72,uEye*2.05+4.,r+1.2*(mid-.5)); if(uEye>1.) H=mix(min(H,.55+1.1*smoothstep(.5,.75,fin*.5+cel*.5)),H,eye);
  float ci=smoothstep(.40,.78,n2(vec2(an*.16*2.+a*.0,r*.00065+.3)).r*.75+n2(s*vec2(.0020,.0020)).b*.45)*smoothstep(1050.,430.,r)*smoothstep(160.,330.,r)*I; H*=smoothstep(1130.,930.,r); return vec3(max(H,0.),smoothstep(.30,1.6,H),ci); }
 void main(){ SLOW; vec2 p=(gl_FragCoord.xy/uRes*2.-1.)*1150.; float r=length(p); float om=.050/(1.+pow(r/70.,1.15))*mix(.25,1.,uI); float P=46., f=fract(uSpin/P), g=fract(uSpin/P+.5); vec3 a=field(p,om*(f-.5)*P), b=field(p*1.0,om*(g-.5)*P+0.); float w=abs(f*2.-1.); O=vec4(mix(a,b,w),1.); }`,
 main: CYC+`
 uniform sampler2D uMap; const float R=6371., EX=1.9;
 vec3 mp(vec3 p,float l){ return textureLod(uMap,p.xz/2300.+.5,l).rgb; }
 vec3 atm(vec3 c,float od,float mu){ return c*exp(-vec3(.16,.36,.86)*od*.42)+vec3(.115,.255,.60)*(1.-exp(-od*.62))*(.55+.45*mu)*1.05; }
 void main(){ SLOW; vec3 rd=viewDir(), ro=uCam; float px=pxs(); vec3 o=ro+vec3(0,R,0); float b=dot(o,rd), rr=dot(o,o); float TOP=17.*EX; float D=b*b-rr+R*R, DT=b*b-rr+(R+TOP)*(R+TOP); vec3 c; float al=sqrt(max(rr-b*b,0.))-R; vec3 cl=normalize(o-rd*b); float lm=sat(dot(cl,uSun)*1.4+.35);
  if(DT<0.||-b<0.){ float d=al/8.; c=vec3(.18,.42,1.)*exp(-max(al-6.,0.)/11.)*1.25*lm+vec3(.55,.75,1.)*exp(-pow((al-8.)/7.,2.))*.55*lm+vec3(.10,.22,.55)*exp(-max(al,0.)/34.)*.20*lm; O=vec4(c,1.); return; }
  float t0=-b-sqrt(DT), t1=D>0.?-b-sqrt(D):-b+sqrt(DT); float mu0=0.; vec3 P=vec3(0); float hit=0., t=t0; float dn=dither(); int N=HQ==1?150:62; float len=t1-t0; float st=len/float(N); float lod=clamp(log2(t0*px*2048./2300.*.9),0.,5.); vec3 m; float hp=TOP; float tp=t0;
  for(int i=0;i<=N;i++){ t=t0+(float(i)+dn*.9)*st; if(t>t1) t=t1; P=ro+rd*t; vec3 q=P+vec3(0,R,0); float h=length(q)-R; m=mp(P,lod); if(m.x>.35&&h<m.x*EX){ float a=tp, z=t; for(int j=0;j<6;j++){ float k=.5*(a+z); vec3 Q=ro+rd*k; float hh=length(Q+vec3(0,R,0))-R; if(hh<max(mp(Q,lod).x,.0)*EX) z=k; else a=k; } t=z; P=ro+rd*t; hit=1.; break; } tp=t; if(t>=t1) break; }
  vec3 up=normalize(P+vec3(0,R,0)); float mu=dot(up,uSun); vec3 sunC=mix(vec3(1.,.55,.28),vec3(1.,.93,.84),smoothstep(-.02,.30,mu))*smoothstep(-.10,.10,mu)*3.3; vec3 sk=vec3(.20,.34,.62)*(.35+.65*smoothstep(-.1,.4,mu))*.62;
  if(D<=0.&&hit<.5){ c=vec3(.18,.42,1.)*exp(-max(al-6.,0.)/11.)*1.25*lm+vec3(.55,.75,1.)*exp(-pow((al-8.)/7.,2.))*.55*lm; O=vec4(c,1.); return; }
  float fp=t*px; float e=max(1.3,fp*.9); m=mp(P,lod); float hx=(mp(P+vec3(e,0,0),lod).x-mp(P-vec3(e,0,0),lod).x)*EX/(2.*e), hz=(mp(P+vec3(0,0,e),lod).x-mp(P-vec3(0,0,e),lod).x)*EX/(2.*e); vec3 n=normalize(vec3(-hx*1.15,1.,-hz*1.15)); float hf=n2l(P.xz*.021,lod).a*.6+n2l(P.xz*.0092,lod).b*.4; n=normalize(n+vec3(n2l(P.xz*.031,lod).r-.5,0.,n2l(P.xz*.031+.4,lod).g-.5)*.30);
  // shadow of the higher clouds
  float sh=1., H0=m.x*EX+.25; vec2 sd=uSun.xz/length(uSun.xz); float tn=uSun.y/length(uSun.xz); float s=2.; for(int i=0;i<(HQ==1?34:16);i++){ float hh=mp(P+vec3(sd.x,0,sd.y)*s,lod+.5).x*EX; sh=min(sh,.5+(H0+s*tn-hh)/(.7+s*.055)); if(sh<0.) break; s*=HQ==1?1.14:1.30; s+=.6; } sh=smoothstep(0.,1.,sh); float ao=sat(.55+.45*(m.x-mp(P,lod+4.).x)/3.+.25);
  // sea: deep blue, brighter where the sun glints
  vec3 v=-rd, hv=normalize(v+uSun); float fr=.02+.98*pow(1.-sat(dot(up,v)),5.); float rough=.16; float g=pow(sat(dot(up,hv)),150.)*.30*(.55+.9*n2(P.xz*.0031+.2).r); vec3 sea=vec3(.0055,.024,.060)*(sunC*.35+sk)*1.1+sunC*g*vec3(.95,.86,.70)*sh*(.7+.6*n2(P.xz*.004).a)+sk*fr*.5; sea*=mix(.55,1.,sh);
  vec3 cd=vec3(.96,.97,.985)*(sunC*(max(dot(n,uSun),0.)*.78*sh+.022+.045*sh)+sk*(.34+.34*n.y)*mix(.50,1.,ao)*(.72+.5*hf)); float cv=hit>0.?smoothstep(.30,1.5,m.x):m.y*.9; float far=smoothstep(880.,1080.,length(P.xz)); { vec2 z=P.xz+(n2l(P.xz*.0006,1.).rg-.5)*300.; float a=n2l(z*.0011+.2,1.).r*.5+n2l(z*.0041,lod).r*.34+n2l(z*.013,lod).a*.26; cv=max(cv,far*smoothstep(.55,.68,a)*.85); } c=mix(sea,cd,cv); float ci=m.z*(1.-.5*cv); c=mix(c,vec3(.96)*(sunC*(mu*.40+.14)+sk*.6),ci*.52);
  float cosv=max(dot(up,v),.02); float am=min(1./(cosv+.05*exp(-cosv*9.)),14.)*exp(-m.x*cv/8.); c=atm(c,am*.36,sat(mu*1.6+.3)); O=vec4(max(c,0.),1.); }` },
 draw(E,{t,v,w,h}){ const I=ss(25.4,29.6,v),eye=v<27.6?0:key(v,[[27.6,0],[28.2,16],[29.2,22],[30.2,19],[31,15]]); const sp=(E.hq?18+t*.1:t)*1.0; const az=-62*DEG,el=21*DEG; E.U.uSun=[Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)]; const dr=Math.sin(t*.045)*3.5; E.view({pos:[120+dr*9,1010,980],yaw:-6+dr*.6,pitch:-39.5,roll:-3,fov:.47,shift:[.16,.02],tall:{fov:.66,shift:[-.10,.26]}}); const S=E.hq?2560:1280; const U={uI:I,uEye:eye,uSpin:sp}; const Mp=E.slow('map','map',S,S,U,{parts:4,k:.8,mip:true}); E.mips(Mp); if(E.hq)E.pass('main',E.S,{...U,uMap:Mp}); else E.pass('copy',E.S,{uTex:E.slow('m','main',w,h,{...U,uMap:Mp},{parts:3,k:.40,jit:true}),uK:1}); },
 look:v=>({exp:.92,bloom:.07,sat:1.28,vig:.28,con:.65}),
});
}
