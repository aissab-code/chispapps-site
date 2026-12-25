// Page 18. Ice storm: one twig with red berries, dressed in as much ice as the dial says. Light is bent into the ice and out again.
{
const seg=[[17,1.0,0,.46, 9,2.1,.3,.35],[9,2.1,.3,.35, 2,1.5,-.2,.27],[2,1.5,-.2,.27, -4.6,2.7,.2,.19],[-4.6,2.7,.2,.19, -10.4,3.5,0,.09],[2,1.5,-.2,.18, .3,3.9,.4,.15],[.3,3.9,.4,.15, -1.9,8.6,.9,.08],[9,2.1,.3,.21, 7.3,4.6,-.6,.16],[7.3,4.6,-.6,.16, 7.9,9.4,-1.2,.10],[-4.6,2.7,.2,.12, -6.3,.6,.5,.07],[7.3,4.6,-.6,.11, 4.5,6.6,-.4,.06],[.3,3.9,.4,.10, 2.3,6.2,1.0,.06]];
const stem=[[2,1.4,-.2, 1.1,-1.5,.5],[2.2,1.4,-.2, 3.1,-1.9,-.3],[1.6,1.4,0, -.5,-.9,1.1],[2,1.4,0,2.0,-2.9,.9],[9,2,.3, 8.2,-.9,.7],[9.1,2,.3, 9.9,-1.3,0],[8.8,2,.3,8.9,-2.5,.6]];
const berry=[[1.05,-1.95,.5,.62],[3.15,-2.35,-.3,.60],[-.62,-1.32,1.15,.56],[2.05,-3.45,.95,.64],[8.15,-1.35,.75,.61],[9.95,-1.8,0,.57],[8.95,-3.05,.6,.60],[-6.45,.15,.52,.50]];
const SG=new Float32Array([...seg.map(s=>s),...stem.map(s=>[s[0],s[1],s[2],.050,s[3],s[4],s[5],.045])].flat()), BR=new Float32Array(berry.flat());
const SDF=`
uniform float uIce, uSag, uHang;     // ice in cm, how far the tip hangs down, icicles
float smn(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float drop0(float x){ float s=(17.-x)/27.; return uSag*s*s; }
void cp(vec3 p,vec3 a,vec3 b,float r1,float r2,inout vec2 d,float k){ vec3 pa=p-a, ba=b-a; float h=sat(dot(pa,ba)/dot(ba,ba)); vec3 r=pa-ba*h; float l=length(r); d.x=min(d.x,l-mix(r1,r2,h)); d.y=smn(d.y,l-mix(r1,r2,h)-uIce*(.80+.42*sat(-r.y/max(l,.001))),k); }
// x: wood and berries, y: the ice around them
uniform vec4 uSg[36], uBr[8]; uniform int uZero;
vec2 sd(vec3 p){ p.y+=drop0(p.x)+.11*sin(p.x*1.15+.6)+.05*sin(p.x*2.9+p.y); p.x+=.09*sin(p.y*1.7+1.); vec2 d=vec2(1e3); float k=.12+uIce*.55; bool low=p.y<2.6&&p.y>-6.;
 for(int i=uZero;i<(low?18:11);i++) cp(p,uSg[i*2].xyz,uSg[i*2+1].xyz,uSg[i*2].w,uSg[i*2+1].w,d,k);
 if(low) for(int i=uZero;i<8;i++){ vec3 r=p-uBr[i].xyz; float l=length(r); d.x=min(d.x,l-uBr[i].w); d.y=smn(d.y,l-uBr[i].w-uIce*(.48+.40*sat(-r.y/max(l,.001))),k); }
 // icicles along the underside
 if(uHang>.01){ float c=p.x/1.32; for(int j=uZero-1;j<2;j++){ float id=floor(c)+float(j); vec4 r=h41(id*1.7+5.); float x=(id+.5+(r.x-.5)*.6)*1.32; if(x<-9.8||x>17.||r.y<.18) continue; float y=x>9.?mix(1.3,2.1,(17.-x)/8.):x>2.?mix(2.1,1.5,(9.-x)/7.):x>-4.6?mix(1.5,2.7,(2.-x)/6.6):mix(2.7,4.1,(-4.6-x)/5.8); float L=uHang*(.7+5.2*r.z*r.z*r.z+1.6*r.w); vec3 q=p-vec3(x,y-.25-uIce*.7,(r.w-.5)*.3); float h=sat(-q.y/L); q.xz+=vec2(.05*sin(h*L*2.4+r.x*6.),.04*sin(h*L*3.1)); d.y=smn(d.y,length(q+vec3(0,h*L,0))-mix(.12+.36*uIce,.045,pow(h,.75))*(1.+.10*sin(q.y*5.+r.x*9.)),.10+uIce*.75); } }
 return d; }
`;
const ENV=`
const vec3 SUN=vec3(.366,.105,-.925);
// a frozen wood at sunrise
vec3 dawn(vec3 d){ float y=d.y, az=d.x; float g=exp(-dot(d-normalize(SUN),d-normalize(SUN))*3.2); vec3 c=mix(vec3(.78,.50,.52),vec3(.17,.33,.66),smoothstep(-.04,.50,y)); c=mix(c,vec3(1.05,.50,.20),g*.85); c+=vec3(1.5,.70,.24)*exp(-dot(d-normalize(SUN),d-normalize(SUN))*26.)*.9; vec3 gr=mix(vec3(.13,.19,.34),vec3(.66,.42,.34),g); return mix(gr,c,smoothstep(-.10,.03,y)); }
`;
SKIES.add({
 id:'icestorm', title:'Ice storm', kind:'Rain that freezes on touch', sym:'glaze',
 text:'Sometimes rain falls through a thin layer of freezing air near the ground. The drops arrive colder than 0 \u00b0C and still liquid, and turn to ice the moment they touch something. By morning every twig is in a glass case.',
 dial:{label:'Ice around the twig',min:0,max:15,step:.1,start:5.5,low:'None',high:'15 mm',read(v){return{big:v<.15?'No ice yet':(v<10?v.toFixed(1):v.toFixed(0))+' mm',small:v<.15?'':v<2.5?'Glaze':v<6?'Branches begin to bend':v<12?'Branches begin to break':'Power lines come down',note:v<.15?'Turn the dial and let it rain.':v<2.5?'The same clear film on a road is called black ice, because you see the road through it.':v<6?'The film runs down before it freezes, so the ice is thicker underneath and icicles start.':v<12?'Clear ice is almost as heavy as water, and the twig now carries many times its own weight.':'About 13 mm of ice can add 225 kg to one span of cable.'}}},
 S:{
 env: ENV+`void main(){ vec2 q=gl_FragCoord.xy/uRes*2.-1.; float r=dot(q,q); vec3 d=vec3(2.*q,-(1.-r))/(1.+r); d=normalize(vec3(d.xy,-abs(d.z))); vec3 c=dawn(d)*mix(1.,.55,smoothstep(.75,1.,r)); float s=length(d-normalize(SUN)); c+=vec3(1.,.78,.50)*smoothstep(.050,.030,s)*90.;
  // twigs and glints of the other trees
  float tr=n2l(vec2(q.x*2.6,q.y*.16+.3),0.).b; c*=mix(1.,.62+.5*smoothstep(.35,.62,tr),smoothstep(-.12,.02,d.y)*smoothstep(.75,.25,d.y)*.8); for(int k=0;k<2;k++){ vec2 g=q*(k==0?16.:31.); vec2 id=floor(g); vec4 h=h43(vec3(id,float(k)+2.)); float a=length(fract(g)-.2-.6*h.xy); c+=mix(vec3(1.,.70,.38),vec3(.75,.88,1.1),h.z*h.z)*smoothstep(.13,.05,a)*step(.72,h.w)*(3.+16.*h.z)*smoothstep(-.2,.0,d.y)*smoothstep(.8,.4,d.y); } O=vec4(c,1.); }`,
 bg: ENV+`void main(){ vec3 d=viewDir(); vec3 c=dawn(d); vec2 q=pix(); float tr=0.; for(int k=0;k<3;k++){ float f=float(k); float x=q.x*(1.1+.8*f)+f*1.7+.10*sin(q.y*1.3+f); float n=n2l(vec2(x*.21,f*.31+.05*q.y),2.).r; tr=mix(tr,1.,smoothstep(.56,.70,n)*(.55-.12*f)); } c*=1.-tr*.55*smoothstep(-.9,-.2,q.y)*smoothstep(1.5,.2,q.y); O=vec4(c,1.); }`,
 bok:{v:`uniform float uAsp; flat out vec3 vC; out vec2 vP; void main(){ int id=gl_InstanceID; vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; vec4 r=h41(float(id)*1.37+3.1), s=h41(float(id)*2.11+17.7); vec2 p=vec2((r.x*2.-1.)*(uAsp+.1),-.45+1.55*pow(r.y,1.15)+.25*(s.x-.5)); float R=mix(.020,.078,s.y*s.y); float g=exp(-pow(length(p-vec2(.62*uAsp,.35))/1.15,2.)); float tw=.55+.45*sin(uT*(.35+.9*s.z)+s.w*6.3); vC=mix(vec3(.55,.70,1.0),vec3(1.25,.74,.34),sat(g*1.5+.25*(r.z-.3)))*(.030+.40*r.w*r.w*r.w+.30*g*r.z)*tw; vP=k*1.04; gl_Position=vec4((p+k*R*1.04)*vec2(1./uAsp,1.),0.,1.); }`,
  f:`flat in vec3 vC; in vec2 vP; void main(){ float r=length(vP); float a=smoothstep(1.,.93,r)*(.62+.38*smoothstep(.55,.95,r)); O=vec4(vC*a,1.); }`},
 main: SDF+ENV+`
 uniform sampler2D uBg, uEnv; uniform float uWet;
 vec3 env(vec3 d,float l){ vec2 q=d.xy/(1.+abs(d.z)); vec3 c=textureLod(uEnv,q*.5+.5,l).rgb; return d.z>0.?c*vec3(.55,.66,.85)*.75:c; }
 vec3 nN(vec3 p,float e,float w){ vec3 n=vec3(0); for(int i=uZero;i<4;i++){ vec3 q=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.); vec2 a=sd(p+q*e); n+=q*mix(a.x,a.y,w); } return normalize(n); }
 vec3 nI(vec3 p,float e){ return nN(p,e,1.); }
 vec3 nC(vec3 p){ return nN(p,.02,0.); }
 vec3 body(vec3 q,vec3 rd){ vec3 n=nC(q); vec3 o=q; o.y+=drop0(q.x)+.11*sin(q.x*1.15+.6)+.05*sin(q.x*2.9+q.y); o.x+=.09*sin(o.y*1.7+1.); vec3 L=normalize(SUN+vec3(0,.10,0)); vec3 sc=vec3(3.4,2.0,.95); float b=0., cr=0.; for(int i=0;i<8;i++){ float l=length(o-uBr[i].xyz); b=max(b,smoothstep(.03,.0,l-uBr[i].w)); cr=max(cr,smoothstep(.17,.10,length(o-uBr[i].xyz+vec3(0,uBr[i].w,0)))); }
  vec3 am=env(n,6.5)*.85+env(vec3(n.x,abs(n.y),n.z),7.)*.25; float df=max(dot(n,L),0.); if(b>.5){ float w=sat(dot(n,L)*.5+.5); float rim=pow(1.-sat(dot(n,-rd)),2.); vec3 a=mix(vec3(.50,.0070,.0080),vec3(.62,.035,.012),n2(o.xy*.7).r); vec3 c=a*(am*1.25+sc*(df*.75+.14*w*w))+vec3(.70,.035,.010)*rim*sc*.07; vec3 r=reflect(rd,n); c+=env(r,3.)*(.03+.25*pow(1.-sat(dot(n,-rd)),5.))*(1.-cr); return mix(c,vec3(.020,.012,.010)*(am+sc*df),cr); }
  float bk=n2(vec2(o.x*.55+o.y*.3,o.y*1.7+o.z*1.7)).b, b2=n2(o.xy*vec2(2.2,3.1)).a; vec3 a=mix(vec3(.040,.022,.015),vec3(.185,.105,.068),bk)*(.6+.8*b2); vec3 c=a*(am*1.1+sc*df*.9); vec3 r=reflect(rd,n); c+=env(r,4.)*.05*uWet; return c; }
 void main(){ SLOW; vec3 rd=viewDir(), ro=uCam; vec2 uv=gl_FragCoord.xy/uRes; vec3 bg=textureLod(uBg,uv,0.).rgb; float t=(ro.z-3.4)/-rd.z, tE=(ro.z+3.2)/-rd.z; float px=pxs(); bool hit=false; float mn=1e3; for(int i=0;i<(HQ==1?110:52);i++){ vec2 d=sd(ro+rd*t); mn=min(mn,d.y/t); if(d.y<.0016*t*.05+.002){ hit=true; break; } t+=d.y*.86; if(t>tE) break; }
  if(!hit){ O=vec4(bg,1.); return; }
  vec3 p=ro+rd*t; vec3 n=nI(p,.03); // slow ripples on the surface of the ice
  vec3 q0=p*1.; float am=smoothstep(.05,.5,uIce); n=normalize(n+(vec3(n3(q0*.16).r,n3(q0*.16+.4).r,n3(q0*.16+.7).r)-.5)*.17*am+(vec3(n3(q0*.55).g,n3(q0*.55+.4).g,n3(q0*.55+.7).g)-.5)*.10*am);
  float cs=sat(-dot(rd,n)); float fr=.02+.98*pow(1.-cs,5.); vec3 r=reflect(rd,n); vec3 rf=env(r,2.2)*1.0; vec3 c;
  vec3 d=refract(rd,n,1./1.31); float s=.015; int m=0; vec3 q=p; float path=0., bn=1.; for(int b=0;b<(HQ==1?3:2);b++){ s=.02; m=0; for(int i=0;i<(HQ==1?70:30);i++){ q=p+d*s; vec2 e=sd(q); if(e.x<.006){ m=1; break; } if(e.y>-.004&&s>.04){ m=2; break; } s+=clamp(min(e.x,-e.y)*.92,.012,2.); } path+=s; if(m!=2) break; vec3 n2_=nI(q,.03); vec3 o=refract(d,-n2_,1.31); if(dot(o,o)>.5){ vec3 c2; c2.r=env(refract(d,-n2_,1.300),1.4).r; c2.g=env(o,1.4).g; vec3 ob=refract(d,-n2_,1.322); c2.b=env(dot(ob,ob)>.5?ob:o,1.4).b; float f2=.02+.98*pow(1.-sat(dot(o,n2_)),5.); c=c2*(1.-f2)+env(reflect(d,-n2_),3.)*f2*.6; m=3; break; } d=reflect(d,-n2_); p=q; m=4; bn=.28; }
  if(m==1) c=body(q,d)*bn; else if(m!=3) c=env(d,3.)*.85; c*=exp(-path*vec3(.085,.030,.016)*1.2);
  // tiny bubbles near the wood
  { vec3 w=(p+d*min(s,.35)*.6); vec3 g=w*4.6; vec4 h=h43(floor(g)); float a=smoothstep(.16*h.w+.03,.02,length(fract(g)-.25-.5*h.xyz)); c+=vec3(.75,.80,.95)*a*step(.80,h.x)*.30*am; float cl=smoothstep(.42,.66,n3(w*vec3(.10,.30,.30)).r*.6+n3(w*.9).a*.4); c=mix(c,env(n,6.)*.55+env(vec3(0,1,0),7.)*.55,.20*am*cl); }
  c=mix(c,rf,fr); O=vec4(c,1.); }`,
 // the last of the rain
 rain:{v:`uniform float uAsp; out vec2 vP; flat out float vA; void main(){ int id=gl_InstanceID; vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; vec4 r=h41(float(id)*1.37+3.1), s=h41(float(id)*2.11+17.7); float z=.4+1.6*r.z; float L=.055*z; vec2 p=vec2((r.x*2.-1.)*(uAsp+.1),1.2-fract(r.y+uT*(.85+.5*s.x)*z*.62)*2.4); vP=k; vA=(.10+.22*r.w)*min(1.,z); gl_Position=vec4((p+k*vec2(.0013+.0007*z,L))*vec2(1./uAsp,1.),0.,1.); }`,
  f:`in vec2 vP; flat in float vA; uniform float uAmt; void main(){ float a=(1.-abs(vP.x))*smoothstep(1.,.2,abs(vP.y))*vA*uAmt; O=vec4(vec3(1.0,.86,.76)*a,a*.6); }`},
 },
 draw(E,{t,v,w,h}){ const T=Math.max(.012,v/10), sag=3.6*Math.pow(v/15,1.25); E.view({pos:[1.0,.55-.12*sag,40],yaw:0,pitch:0,fov:.198,shift:[.16,.04],tall:{fov:.24,shift:[0,.42]}}); const V=E.target('icestorm.env',512,512,'rgba16f',{mip:true}); if(V.fresh||this.ev!==V){ E.pass('env',V); E.mips(V); this.ev=V; V.fresh=false }
  const B=E.target(E.own('b'),w/2,h/2); E.pass('bg',B); E.draw('bok',B,{uAsp:w/h},{inst:190,blend:'add'}); const U={uIce:T,uSag:sag,uHang:T*ss(.8,4,v),uSg:SG,uBr:BR,uZero:0,uBg:B,uEnv:V,uWet:1}; if(E.hq)E.pass('main',E.S,U); else E.pass('copy',E.S,{uTex:E.slow('m','main',w,h,U,{parts:4,k:.30,jit:true}),uK:1});
  E.draw('rain',E.S,{uAsp:w/h,uAmt:1-ss(9,15,v)*.6},{inst:150,blend:'over'}); },
 look:v=>({exp:.78,bloom:.15,sat:1.10,vig:.32,con:.52}),
});
}
