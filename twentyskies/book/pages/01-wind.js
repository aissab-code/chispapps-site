// Page 1. Wind: a meadow of about a hundred thousand grass blades, a lone tree, and Beaufort's scale.
{
const WIND = `
uniform float uU, uWay, uB; // wind speed in m/s, distance the gusts have travelled, Beaufort number
float gust(vec2 p){ vec2 q=(p-vec2(uWay,uWay*.12)); return sat(n2l(q*.0125,1.).r*1.25-.12)*.72+n2l(q*.047+.3,1.).g*.40-.06; }
float hill(vec2 p){ vec2 d=p-vec2(8.2,-20.5); return .55*sin(p.x*.083+1.1)*sin(p.y*.071+.4)+.16*sin(p.x*.31+p.y*.17)+2.05*exp(-dot(d,d)/150.)-.0009*p.x*p.x*step(p.x,0.); }
float lean(float g){ float u=uU*(.35+1.15*g); return 1.42*u*u/(u*u+95.); }
`;
SKIES.add({
 id:'wind', title:'Wind', kind:'Moving air', sym:'wind',
 text:'Wind is air on its way from high pressure to low. You never see it, only what it moves, so in 1805 the naval officer Francis Beaufort began to sort winds by what they did to a ship. This is the version for people on land.',
 dial:{label:'Wind force',min:0,max:12,step:.05,start:4.2,low:'Calm',high:'Hurricane',read(v){const b=Math.round(v),n=['Calm','Light air','Light breeze','Gentle breeze','Moderate breeze','Fresh breeze','Strong breeze','Near gale','Gale','Strong gale','Storm','Violent storm','Hurricane force'][b],e=['Smoke rises straight up','Smoke drifts, but vanes stand still','You feel it on your face; leaves rustle','Leaves and twigs never stop moving','Dust and loose paper lift off','Small trees begin to sway','Large branches move; umbrellas fight back','Whole trees move; walking is hard work','Twigs snap off; you lean to walk','Roof tiles go','Trees come down','Damage is widespread','Devastation'][b],k=Math.round(3.01*Math.pow(v,1.5));return{big:'Force '+b,small:n+', about '+k+' km/h',note:e+'.'}}},
 S:{
 sky: CLOUD+WIND+`
 void main(){ vec3 rd=viewDir(); float dn=dither(); vec3 c, amb=skyB(vec3(0,1,0),5.)*1.05+skyB(uSun,4.)*.16;
  if(rd.y>-.004){ c=sky(rd); float st=smoothstep(3.,11.,uB);
   { vec2 q=rd.xz/(rd.y+.10); float n=n2(q*vec2(.030,.085)+vec2(-uWay*.00010,.2)).r*.6+n2(q*vec2(.09,.32)+vec2(-uWay*.00016,.6)).b*.42; float a=smoothstep(.50,.98,n)*smoothstep(.02,.22,rd.y)*(1.-st*.8); c+=a*(uSunC*(.030+.34*hg(dot(rd,uSun),.80))+amb*.20); }
   vec4 k=cloudLayer(rd,1.1,1.1+mix(.75,1.25,st),mix(.415,.565,smoothstep(1.,11.5,uB)),vec3(-uWay*.0011,uWay*.0002,-uWay*.00013),mix(.105,.13,st),mix(7.,10.,st),uSunC,amb*mix(1.,.62,st),HQ==1?40:14,dn); c=c*(1.-k.a)+k.rgb; c+=sunDisc(rd,.0062)*(1.-k.a)*(1.-k.a); }
  else c=sky(vec3(rd.x,.003,rd.z));
  // far hills, one behind the other, paler with distance
  float az=atan(rd.x,-rd.z); for(int i=0;i<4;i++){ float f=float(i); float h=.052-f*.0145+(n2l(vec2(az*(.21+f*.09)+f*.37,.1+f*.23),2.).r-.5)*(.085-f*.008)+(n2(vec2(az*(1.7+f)+f*.2,.6)).g-.5)*.007*(1.+f*.3); float w=pxs()*1.2; float a=smoothstep(h+w,h-w,rd.y); vec3 hz=sky(vec3(rd.x,.028,rd.z)); vec3 g=mix(vec3(.030,.045,.026)*(uSunC*.25+amb),hz,exp(-f*.62)*.90); c=mix(c,g,a); }
  O=vec4(min(c,vec3(260.)),1.); }`,
 // the ground under and beyond the blades
 ground: WIND+`
 uniform sampler2D uTex;
 void main(){ vec3 rd=viewDir(); vec2 uv=gl_FragCoord.xy/uRes, e_=1.1/vec2(textureSize(uTex,0)); vec3 c=textureLod(uTex,uv,0.).rgb; if(HQ==0) c=c*.28+.18*(textureLod(uTex,uv+vec2(e_.x,e_.y*.4),0.).rgb+textureLod(uTex,uv+vec2(-e_.x*.4,e_.y),0.).rgb+textureLod(uTex,uv-vec2(e_.x,e_.y*.4),0.).rgb+textureLod(uTex,uv-vec2(-e_.x*.4,e_.y),0.).rgb); gl_FragDepth=.99999;
  float t=.5, hit=0.; for(int i=0;i<70;i++){ vec3 p=uCam+rd*t; float d=p.y-hill(p.xz); if(d<.004*t){ hit=1.; break; } t+=max(d*.8,.02*t); if(t>420.) break; }
  if(hit>0.){ vec3 p=uCam+rd*t; float g=gust(p.xz), l=lean(g); float e=.8; vec3 n=normalize(vec3(hill(p.xz-vec2(e,0))-hill(p.xz+vec2(e,0)),2.*e,hill(p.xz-vec2(0,e))-hill(p.xz+vec2(0,e))));
   float f=n2(p.xz*vec2(.9,.35)).a, m=n2l(p.xz*.021,1.).g; vec3 al=mix(vec3(.13,.20,.045),vec3(.33,.27,.10),sat(m*1.9-.55)); vec3 amb=skyB(vec3(0,1,0),5.);
   float mu=max(dot(rd,uSun),0.); vec3 col=al*(uSunC*(.16+.62*pow(mu,3.))*(.45+.55*f)*(1.+1.15*l*smoothstep(4.,40.,t))+amb*.75); col*=mix(.32,1.,smoothstep(6.,34.,t));
   float fog=1.-exp(-t*.0019); col=mix(col,sky(normalize(vec3(rd.x,.03,rd.z)))*.92,fog); c=col; gl_FragDepth=clamp(.5+.5*(1.-2.*.05/(t*dot(rd,-uRot[2]))),0.,1.); }
  O=vec4(c,1.); }`,
 grass:{ v:WIND+`
 uniform float uNum, uHalf; out vec3 vC; 
 void main(){ float id=float(gl_InstanceID); vec4 r=h43(vec3(id,1.7,3.1)), q=h43(vec3(id,9.2,5.5)); float u=(id+r.x)/uNum; const float K=5.;
  float R=mix(1.15*pow(46./1.15,u),1.15+sqrt(u)*30.,.42); float a=(r.y*2.-1.)*uHalf; vec2 b=uCam.xz+vec2(sin(a),-cos(a))*R; float g=gust(b), ph=r.z*6.283;
  float head=step(.74,q.x); float L=mix(.26,.52,r.w)*(1.+.42*head)*(.70+.7*n2l(b*.021,1.).g); float l=lean(g)*(.8+.4*q.y); float sh=uU*.010*(1.-smoothstep(9.,26.,uU)*.5); l+=sin(uT*(3.2+3.*q.z+uU*.22)+ph)*sh+sin(uT*(7.+uU*.4)+ph*2.7)*sh*.45; float idle=mix(.22,1.15,q.w*q.w)*(1.-.35*head); vec2 wv=vec2(1.,.16)*l+vec2(cos(ph),sin(ph))*idle*(1.-.75*sat(l)); l=max(length(wv),.03); vec2 wd=wv/l; float s=floor(float(gl_VertexID)*.5)/K, sd=float(gl_VertexID&1)*2.-1.;
  float an=l*(.35+.65*s)*s*1.25; vec3 p=vec3(b.x,hill(b),b.y); p.xz+=wd*L*(1.-cos(an))/max(l*1.05,.02)*1.; p.y+=L*sin(an)/max(l*1.05*(.35+.65*s),.02)*(.35+.65*s)*.95;
  vec3 vd=p-uCam; float D=length(vd); vec3 side=normalize(cross(vec3(wd.x*.6,1.,wd.y*.6),vd)); float px=2.*uFov/uRes.y*D; float W=.0033*(.6+.9*q.y); float prof=mix(1.-s*s*.92,mix(.24,1.9*sin(PI*sat((s-.50)/.54)),step(.55,s)),head); W=max(W*prof,px*.62*mix(1.,.35,s*(1.-head)));
  p+=side*sd*W; gl_Position=projN(p,.05);
  float mu=max(dot(vd/D,uSun),0.); vec3 amb=skyB(vec3(0,1,0),5.); float dry=sat(q.z*.55+(n2l(b*.021,1.).g-.42)*1.5); vec3 al=mix(mix(vec3(.085,.17,.028),vec3(.17,.24,.045),r.w),vec3(.40,.31,.12),dry*.75); al=mix(al,vec3(.58,.44,.24),head*smoothstep(.45,.6,s)); float ao=mix(.05,1.,pow(s,1.35));
  float tr=(.10+1.25*pow(mu,5.)+.35*mu)*(.55+.45*sin(ph)); float sheen=sin(l)*.5; vC=al*ao*(uSunC*(tr+sheen*.34)+amb*(.55+.5*s))+uSunC*sheen*.02*ao; float fog=1.-exp(-D*.0019); vC=mix(vC,sky(normalize(vec3(vd.x,.03*D,vd.z)))*.92,fog); }`,
  f:`in vec3 vC; void main(){ O=vec4(vC,1.); }` },
 limb:{ v:WIND+`
 uniform sampler2D uSeg; uniform vec3 uBase; uniform float uTH; out vec3 vN; out vec3 vP; out float vS; flat out vec3 vX;
 vec3 sway(vec3 p,float ph){ float k=p.y/uTH, g=gust(uBase.xz+p.xz*.4), u=uU*(.45+.95*g), b=1.15*u*u/(u*u+900.)*k; vec3 q=p; float c=cos(b), s=sin(b); q.x=p.x*mix(1.,.86,smoothstep(8.,30.,uU)*k)+s*p.y; q.y=p.y*c-p.x*s*.55; float w=length(p.xz)*.35+k; q+=vec3(sin(uT*2.1+ph+p.y*.7),.6*sin(uT*2.7+ph*1.7+p.x),.7*cos(uT*1.7+ph+p.z))*u*.0042*w; return q; }
 void main(){ int i=gl_InstanceID*2; vec4 a=texelFetch(uSeg,ivec2(i&1023,i>>10),0), b=texelFetch(uSeg,ivec2((i+1)&1023,(i+1)>>10),0); vec3 p=uBase+sway(a.xyz,0.), q=uBase+sway(b.xyz,0.); float e=float(gl_VertexID>>1), sd=float(gl_VertexID&1)*2.-1.; vec3 w=mix(p,q,e), vd=normalize(w-uCam), ax=normalize(q-p+1e-5), s=normalize(cross(ax,vd)); w+=ax*(e*2.-1.)*mix(a.w,b.w,e)*.25; vX=s; vS=sd; vN=-normalize(vd-ax*dot(vd,ax)); vP=w; gl_Position=projN(w+s*sd*max(mix(a.w,b.w,e),2.*uFov/uRes.y*length(w-uCam)*.45),.05); }`,
  f:`in vec3 vN; in vec3 vP; in float vS; flat in vec3 vX;
 void main(){ vec3 n=normalize(vX*vS+vN*sqrt(max(0.,1.-vS*vS))); vec3 amb=skyB(n,5.); float b=n2(vec2(vP.y*1.3,vS*.12+vP.x*.4)).b; O=vec4(vec3(.085,.062,.046)*(.6+.8*b)*(uSunC*max(dot(n,uSun)*.8+.1,0.)+amb),1.); }` },
 leaf:{ v:WIND+`
 uniform sampler2D uSeg; uniform vec3 uBase; uniform float uTH, uSize, uCount; out vec3 vC;
 vec3 sway(vec3 p,float ph){ float k=p.y/uTH, g=gust(uBase.xz+p.xz*.4), u=uU*(.45+.95*g), b=1.15*u*u/(u*u+900.)*k; vec3 q=p; float c=cos(b), s=sin(b); q.x=p.x*mix(1.,.86,smoothstep(8.,30.,uU)*k)+s*p.y; q.y=p.y*c-p.x*s*.55; float w=length(p.xz)*.35+k; q+=vec3(sin(uT*2.1+ph+p.y*.7),.6*sin(uT*2.7+ph*1.7+p.x),.7*cos(uT*1.7+ph+p.z))*u*.0042*w; return q; }
 void main(){ int i=gl_InstanceID; vec4 a=texelFetch(uSeg,ivec2(i&1023,i>>10),0); vec4 r=h41(float(i)*1.37+2.), z=h41(float(i)*2.91+7.); vec3 p=uBase+sway(a.xyz,0.); float gone=step(1.-smoothstep(8.2,12.,uB)*.72,r.w);
  float f=uU*.055+.12; vec3 x=normalize(r.xyz-.5+vec3(smoothstep(5.,22.,uU)*1.6,0.,0.)), y=normalize(cross(x,z.xyz-.5+vec3(0,.001,0))); float tw=sin(uT*(4.+z.w*7.)+a.w*40.)*f; y=normalize(y+cross(x,y)*tw); vec2 c=gl_VertexID==0?vec2(-1,0):gl_VertexID==1?vec2(0,-.55):gl_VertexID==2?vec2(0,.55):vec2(1,0);
  float sz=uSize*(.6+.9*z.x)*(1.-gone); vec3 w=p+(x*c.x+y*c.y)*sz; gl_Position=projN(w,.05); vec3 n=cross(x,y), vd=normalize(w-uCam); if(dot(n,vd)>0.) n=-n; vec3 lc=normalize(a.xyz-vec3(0,uTH*.62,0)); float in0=smoothstep(.2,1.,length((a.xyz-vec3(0,uTH*.62,0))/vec3(uTH*.50,uTH*.40,uTH*.50))); float mu=max(dot(vd,uSun),0.);
  float edge=sat(.35+.65*dot(lc,uSun)); vec3 al=mix(vec3(.075,.13,.026),vec3(.20,.21,.045),z.y); float thr=abs(dot(n,uSun)); vC=al*(uSunC*((.12+1.35*pow(mu,6.)*thr)*mix(.10,1.,in0*edge)+.35*max(dot(n,uSun),0.)*in0)+skyB(n,5.)*(.18+.62*in0)); }`,
  f:`in vec3 vC; void main(){ O=vec4(vC,1.); }` },
 // seeds and torn leaves carried by the wind, drawn as the streak they make while the shutter is open
 mote:{ v:WIND+`
 out vec2 vQ; out vec3 vC; 
 void main(){ float id=float(gl_InstanceID); vec4 r=h41(id*1.91+3.), z=h41(id*3.17+8.); vec3 B=vec3(26.,7.5,20.); float sp=.75+.5*z.x; vec3 p=vec3(r.x*B.x+uWay*sp,r.y*B.y+sin(uT*(.7+z.y)+id)*.5*(.3+uU*.05),r.z*B.z+uWay*.12*sp); p=mod(p,B); p+=uCam+vec3(-B.x*.45,-1.2,-B.z-.8); p.y+=.35*sin(uT*2.2*z.z+z.w*6.); float tornLeaf=step(.72,z.w);
  vec3 vel=vec3(uU*sp,(z.y-.5)*uU*.25+.2*cos(uT+id),uU*.12); float ex=.011; vec3 a=p-vel*ex*.5, b=p+vel*ex*.5; vec3 vd=normalize(p-uCam); vec3 ax=normalize(vel+vec3(1e-4)), s=normalize(cross(ax,vd)); float D=length(p-uCam), px=2.*uFov/uRes.y*D; float sz=mix(.007,.030*(.35+.65*abs(sin(uT*9.*z.x+id))),tornLeaf), w=max(sz,px*.8); float e=float(gl_VertexID>>1), sd=float(gl_VertexID&1)*2.-1.; vec3 q=mix(a-ax*w,b+ax*w,e)+s*sd*w; gl_Position=projN(q,.05); vQ=vec2(sd,e*2.-1.);
  float mu=max(dot(vd,uSun),0.); float show=step(r.w,mix(.10,1.,smoothstep(1.,10.,uB)))*step(tornLeaf*smoothstep(6.,8.5,uB)+ (1.-tornLeaf),1.)*(tornLeaf>0.?smoothstep(5.5,8.5,uB):1.); float cover=sz/w*sz*2./(length(b-a)+2.*w)*w/sz; cover=(sz/w)*(2.*sz+1e-4)/(length(b-a)+2.*sz); vC=(mix(vec3(1.,.93,.78)*(uSunC*(.10+3.2*pow(mu,18.))+skyB(vd,4.)*.25),vec3(.10,.11,.03)*uSunC*.5,tornLeaf))*show; vC*=1.; vQ*=1.; gl_Position.z*=1.; vC=vC; vCov=sat(cover*3.)*show*smoothstep(.8,1.8,D); }`.replace('out vec3 vC; ','out vec3 vC; out float vCov;'),
  f:`in vec2 vQ; in vec3 vC; in float vCov; void main(){ float a=exp(-vQ.x*vQ.x*2.)*smoothstep(1.,.6,abs(vQ.y))*vCov; O=vec4(vC*a,a*.9); }` },
 },
 init(E){ const T=growTree({seed:11,height:8.6,trunk:.34,levels:7,spread:.66,up:.10,shrink:.80,leaves:E.hq?16:10,leafR:.52,first:.24}); this.nL=T.limbs.length;this.nF=T.leaf.length; this.limbs=E.list(T.limbs.flat()); this.leaves=E.list(T.leaf.flat()); this.way=40; },
 draw(E,{t,v,w,h,dt,first}){ const U=.836*Math.pow(v,1.5); if(E.hq)this.way=40+t*U*.8+v*37; else this.way+=U*dt*.8; const hq=E.hq;
  E.atmos({el:key(v,[[0,7.5],[6,9],[12,12]]),az:19,mie:key(v,[[0,1.6],[6,1.1],[12,1.7]]),ground:.2,gain:key(v,[[0,1],[6.5,1],[12,.52]])}); E.view({pos:[0,1.42,0],yaw:5,pitch:6.2,fov:.47,shift:[.10,.03],tall:{fov:.62,shift:[-.34,.34]}});
  const W={uU:U,uWay:this.way,uB:v}, base=[8.2,0,-20.5]; const q=hq?1:.46,K=E.target(E.own('sky'),w*q,h*q); E.pass('sky',K,W); const sky=E.hist('h',K,E.turning?.4:.12);
  const half=Math.atan(E.U.uFov*(w/h+Math.abs(E.U.uShift[0])))*1.06; const X=8.2,Z=-20.5; base[1]=.55*Math.sin(X*.083+1.1)*Math.sin(Z*.071+.4)+.16*Math.sin(X*.31+Z*.17)+2.05-.06;
  E.solid(E.S,g=>{ E.pass('ground',g,{...W,uTex:sky}); const gl=E.gl; E.draw('limb',g,{...W,uSeg:this.limbs,uBase:base,uTH:8.6},{n:4,inst:this.nL,depth:true}); E.draw('leaf',g,{...W,uSeg:this.leaves,uBase:base,uTH:8.6,uSize:hq?.105:.13},{n:4,inst:this.nF,depth:true}); const n=hq?210000:70000*(E.q??1); E.draw('grass',g,{...W,uNum:n,uHalf:half},{n:12,inst:n,depth:true}); E.draw('mote',g,W,{n:4,inst:900,blend:'over',depth:true,write:false}) }); },
 look:v=>({exp:key(v,[[0,.50],[5,.52],[9,.60],[12,.66]]),bloom:.11,sat:key(v,[[0,1.35],[8,1.2],[12,1.0]]),vig:.38,con:.55}),
});
}
