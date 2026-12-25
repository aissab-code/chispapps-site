// Page 13. The great winds: forty thousand specks of air carried by a simplified model of the average winds near the ground, month by month.
{
const WIND = `
uniform float uS, uDay;       // season: +1 mid July, -1 mid January
float dl(float a,float b){ return mod(a-b+540.,360.)-180.; }
// a turning wind around a centre: x, y, radius (degrees), strength (m/s, + = with the sun's path, clockwise), pull toward the centre
vec2 eddy(vec2 p,vec2 c,float r,float s,float pull){ vec2 d=vec2(dl(p.x,c.x)*cos(radians(c.y)),p.y-c.y); float q=length(d)/r; if(q>4.) return vec2(0); vec2 t=vec2(d.y,-d.x)/max(length(d),.2); return s*q*exp(.5*(1.-q*q))*(t-pull*abs(1.)*d/max(length(d),.2)*sign(1.)); }
vec2 wind(vec2 p){ float la=p.y, N=smoothstep(-6.,6.,la)*2.-1.; float asia=exp(-pow(dl(p.x,88.)/42.,2.)), afr=exp(-pow(dl(p.x,8.)/28.,2.)); float it=5.+(5.+13.*asia+6.*afr)*uS-3.*asia*(1.-uS)*.5; float f=la-it; vec2 w=vec2(0);
 float a=abs(f); w+=vec2(-7.6,0.)*exp(-pow((a-14.)/9.,2.)); w.y+=-sign(f)*3.4*exp(-pow((a-10.)/8.,2.))*smoothstep(0.,2.,a);
 w.x+=(9.2-2.6*uS)*exp(-pow((la-(46.+4.*uS))/11.,2.))+13.5*exp(-pow((la+50.)/10.,2.)); w.x-=3.8*exp(-pow((abs(la)-74.)/7.,2.)); w.y+=1.3*exp(-pow((la-46.)/11.,2.))-1.3*exp(-pow((la+50.)/10.,2.));
 // the lasting highs over the oceans
 w+=eddy(p,vec2(-36.,31.+4.*uS),17.,6.6,-.18)+eddy(p,vec2(-146.,32.+5.*uS),19.,6.6,-.18); w-=eddy(p,vec2(-10.,-28.+2.*uS),16.,6.2,.18)+eddy(p,vec2(82.,-31.+2.*uS),19.,6.0,.18)+eddy(p,vec2(-98.,-29.+2.*uS),17.,6.4,.18);
 // winter: cold high over Siberia, deep lows near Iceland and the Aleutians. Summer: the heat low that pulls in the monsoon
 float wi=max(-uS,0.)*.85+.15, su=max(uS,0.); w+=eddy(p,vec2(98.,48.),20.,7.5*wi,-.45); w-=eddy(p,vec2(-30.,61.),12.,9.5*wi,.30)+eddy(p,vec2(-178.,53.),14.,9.5*wi,.30); w-=eddy(p,vec2(70.,30.),17.,5.0*su,.5)+eddy(p,vec2(2.,22.),12.,4.0*su,.6); w+=su*(vec2(-1.,8.)*exp(-pow(dl(p.x,43.)/9.,2.)-pow((la+2.)/9.,2.))+vec2(8.5,9.)*exp(-pow(dl(p.x,53.)/9.,2.)-pow((la-9.)/7.,2.))+vec2(12.5,4.5)*exp(-pow(dl(p.x,65.)/12.,2.)-pow((la-14.)/7.,2.))+vec2(11.,2.5)*exp(-pow(dl(p.x,83.)/14.,2.)-pow((la-14.)/7.,2.))+vec2(6.,5.5)*exp(-pow(dl(p.x,110.)/13.,2.)-pow((la-14.)/8.,2.))); w+=vec2(5.,-3.4)*wi*exp(-pow(dl(p.x,72.)/20.,2.)-pow((la-13.)/9.,2.));
 // travelling storms of the middle latitudes
 for(int i=0;i<5;i++){ float k=float(i); float x=k*72.+uDay*9.5+20.*sin(k*3.1); w-=eddy(p,vec2(x-180.,50.+5.*sin(k*2.3+uDay*.21)-3.*uS),7.5,(10.5-4.5*uS),.25); w+=eddy(p,vec2(x*1.08+30.,-54.+4.*sin(k*1.7+uDay*.17)),8.,12.,-.25); }
 return w; }
`;
const lite=matchMedia('(pointer: coarse)').matches; // phones carry a smaller map of the trails
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const SAY=['Cold, heavy air flows out of Siberia. India and Southeast Asia are dry.','The strongest westerlies of the northern winter drive storms toward Europe.','The Sun is over the equator and the two halves of the world look alike.','The belt of tropical rain starts to move north.','The wind over the Indian Ocean is about to turn around.','The monsoon reaches India. The wind now blows from the sea to the land.','Peak of the monsoon. It brings India about three quarters of its yearly rain.','The rain belt stands at its northern limit, on the edge of the Sahara.','The monsoon pulls back. The Atlantic is at the height of its hurricane season.','The winds over India fade and prepare to reverse.','Winter storms wake up near Iceland and the Aleutians.','The trade winds of the Atlantic strengthen. Sailors cross to the Caribbean on them.'];
SKIES.add({
 id:'winds', title:'The great winds', kind:'Air, moving', sym:'winds', grab:'Drag the globe to turn it',
 text:'The Sun heats the tropics more than the poles, and wind is the planet evening that out. Because the Earth turns, moving air curves: to the right in the northern half, to the left in the southern. The result is a pattern sailors relied on for centuries: trade winds, westerlies, monsoons.',
 dial:{label:'Month',min:0,max:11.98,step:.02,start:6.4,low:'January',high:'December',read(v){const m=Math.floor(v)%12;return{big:MON[m],small:v>4.9&&v<8.6?'Monsoon: sea to land':v>10.4||v<2.6?'Winter monsoon: land to sea':'Between the monsoons',note:SAY[m]}}},
 S:{
 step: WIND+`
 uniform sampler2D uPos; uniform float uDt, uSeed;
 void main(){ ivec2 i=ivec2(gl_FragCoord.xy); vec4 p=texelFetch(uPos,i,0); vec2 h=h22(gl_FragCoord.xy+vec2(uSeed*17.3,uSeed*5.1)), g=h22(gl_FragCoord.yx*1.7+uSeed*3.1+9.); if(p.w<=0.||uDt==0.){ float la=degrees(asin(g.x*1.98-.99)); O=vec4(h.x*360.-180.,la,0.,uDt==0.?g.y*70.:28.+52.*g.y); return; } vec2 w=wind(p.xy); vec2 q=p.xy+w*uDt*vec2(1./max(cos(radians(p.y)),.09),1.); vec2 w2=wind(q); q=p.xy+.5*(w+w2)*uDt*vec2(1./max(cos(radians(p.y)),.09),1.); q.x=mod(q.x+540.,360.)-180.; O=vec4(q,length(w),abs(q.y)>87.?0.:p.w-1.); }`,
 fade:`uniform float uK; void main(){ O=vec4(uK); }`,
 line:{ v:`
 uniform sampler2D uPos, uOld; out vec3 vC;
 void main(){ int w=textureSize(uPos,0).x; ivec2 i=ivec2(gl_InstanceID%w,gl_InstanceID/w); vec4 a=texelFetch(uOld,i,0), b=texelFetch(uPos,i,0); if(b.z<=0.||abs(a.x-b.x)>30.||a.w<=0.){ gl_Position=vec4(2,2,2,1); return; } vec2 d=(b.xy-a.xy)/vec2(180.,90.); vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1); vec2 n=normalize(vec2(-d.y,d.x*2.)*vec2(1.,1.)+1e-9); vec2 pr=2.*1.0/uRes; vec2 c=mix(a.xy,b.xy,q.y)/vec2(180.,90.); float co=1./max(cos(radians(b.y)),.16); c+=n*vec2(co*.5+.5,1.)*pr*(q.x*2.-1.)*.62; gl_Position=vec4(c,0.,1.); float s=b.z; float f=smoothstep(0.,14.,b.w)*smoothstep(0.,6.,s+1.); float wt=.35+.65*fract(float(gl_InstanceID)*.618); f*=wt; vC=vec3(f*(.30+.70*smoothstep(0.,15.,s)),smoothstep(4.,17.,s)*f,f); }`,
  f:`in vec3 vC; void main(){ O=vec4(vC,1.); }` },
 globe: STARS+`
 uniform sampler2D uTrail, uEa; uniform mat3 uGeo; uniform float uS;
 vec4 geo(vec3 g,float fp){ vec3 w=(n3(g*3.7).rgb-.5)*.012+(n3(g*10.3+.3).gbr-.5)*.009+(n3(g*29.).brg-.5)*.005; g=normalize(g+w); vec2 u=vec2(atan(g.x,g.z)/(2.*PI)+.5,.5-asin(clamp(g.y,-1.,1.))/PI); return textureLod(uEa,u,log2(max(fp*4096./6.2832,1.))); }
 void main(){ vec3 ro=uCam, rd=viewDir(); float px=pxs(); vec3 c=stars(rd)*.34+vec3(.0016,.0022,.0040); float b=dot(ro,rd), cc=dot(ro,ro)-1., D=b*b-cc; vec3 L=uSun; float R=length(ro-rd*b); float mid=sqrt(max(0.,dot(ro,ro)-b*b)); vec3 cl=normalize(ro-rd*b);
  float lim=dot(cl,L); if(D<0.){ float a=(mid-1.); c+=vec3(.16,.40,.95)*exp(-a*42.)*(.10+.90*smoothstep(-.35,.65,lim))*.34+vec3(.55,.78,1.)*exp(-a*150.)*(.08+.9*smoothstep(-.2,.6,lim))*.34; }
  else { float t=-b-sqrt(D); vec3 n=normalize(ro+rd*t); vec3 g=uGeo*n; float fc=max(-dot(n,rd),0.); float fp=t*px/max(fc,.12); vec4 M=geo(g,fp); float la=asin(clamp(g.y,-1.,1.)), lo=atan(g.x,g.z); float land=smoothstep(.35,.65,M.r); float d=dot(n,L), day=smoothstep(-.22,.75,d); float dry=sat(M.b*1.5-.30); float nh=degrees(la); float snow=smoothstep(.62,.86,M.b)*land*smoothstep(52.,62.,abs(nh)); snow=max(snow,land*smoothstep(48.+16.*uS,62.+12.*uS,nh+8.*(n3(g*3.).r-.5))*.75);
   vec3 sea=mix(vec3(.0050,.0140,.0330),vec3(.010,.036,.075),day); vec3 ld=mix(mix(vec3(.016,.023,.024),vec3(.032,.030,.026),dry),mix(vec3(.052,.076,.046),vec3(.170,.128,.078),dry),day)*(.72+.6*n3(g*9.).b); ld=mix(ld,mix(vec3(.05,.065,.085),vec3(.38,.44,.50),day),snow); c=mix(sea,ld,land*.92); float co=smoothstep(.0,.5,M.r)*smoothstep(1.,.5,M.r); c+=vec3(.10,.17,.22)*co*.35*(.35+.65*day); vec3 hv=normalize(L-rd); c+=(1.-land)*vec3(.55,.62,.62)*pow(sat(dot(n,hv)),46.)*.20*day;
   // the wind, drawn as light
   vec2 u=vec2(lo/(2.*PI)+.5,la/PI+.5); float l=log2(max(t*px/max(fc,.30)*float(textureSize(uTrail,0).x)/6.2832,1.)); vec4 w=textureLod(uTrail,u,max(l-.35,0.)); float s=sat(w.g/max(w.b,.02)); vec3 k=mix(vec3(.20,.52,.78),vec3(.80,.95,1.),smoothstep(0.,.45,s)); k=mix(k,vec3(1.,.74,.40),smoothstep(.45,.95,s)); float I=w.r; c+=k*(I*.62+I*I*1.5)*smoothstep(.02,.30,fc)*(.62+.38*day);
   c=mix(c,vec3(.10,.27,.60)*(.10+.90*day),pow(1.-fc,3.2)*.62); }
  O=vec4(c,1.); }` },
 init(E){ return E.image('img/earth.webp').then(i=>{this.ea=E.upload(i,{wrap:['repeat','clamp']});this.lon=62;this.lat=14}) },
 // carry the specks one small step and draw the pieces of their paths
 step1(E,v,dt,seed){ const hq=E.hq,W=hq?256:192,H=hq?150:104; const A=E.target('winds.p0',W,H,'rgba32f',{filter:'nearest'}),B=E.target('winds.p1',W,H,'rgba32f',{filter:'nearest'}),T=E.target('winds.map',hq?6144:lite?2048:4096,hq?3072:lite?1024:2048,'rgba16f',{wrap:['repeat','clamp'],mip:true}); this.T=T; const U={uS:Math.cos((v+.5-6.5)/12*2*Math.PI),uDay:this.day||0}; if(A.fresh||B.fresh||T.fresh){A.fresh=B.fresh=T.fresh=false;this.f=0;E.pass('step',A,{...U,uPos:B,uDt:0,uSeed:1})} const a=this.f?B:A,b=this.f?A:B; E.pass('step',b,{...U,uPos:a,uDt:dt,uSeed:seed}); this.f=!this.f; E.pass('fade',T,{uK:hq?.950:.952},{blend:'mul'}); E.draw('line',T,{uPos:b,uOld:a},{n:4,inst:W*H,blend:'max'}); this.day=(this.day||0)+dt*.42 },
 warm(E,v){ E.cur=this; const n=E.hq?120:110; if(E.hq||!this.warmed){for(let i=0;i<n;i++){this.step1(E,v,.085,i*1.31+v);if(i%24===0)E.gl.flush()}} this.warmed=true; if(E.hq)this.moved=true },
 drag(E,dx,dy){ this.lon=(this.lon??62)-dx*75; this.lat=clamp((this.lat??14)+dy*60,-70,70); this.held=9 },
 draw(E,{t,v,w,h,dt}){ if(!E.hq){this.step1(E,v,.085*Math.min(2,dt*60),t);} if(!E.hq||this.moved){E.mips(this.T);this.moved=false} if(!E.hq){this.held=(this.held||0)-dt; if(!(this.held>0))this.lon+=dt*1.6} const lo=(E.hq?62:this.lon)*DEG,la=(this.lat??14)*DEG;
  E.U.uSun=V.norm([-.62,.46,.64]); E.view({pos:[0,0,4.6],yaw:0,pitch:0,fov:.285,shift:[.30,.10],tall:{fov:.262*Math.max(1,.98/(w/h)),shift:[0,.36]}}); const g=M.mul(M.ry(lo),M.rx(-la)); E.pass('globe',E.S,{uTrail:this.T,uEa:this.ea,uGeo:g,uS:Math.cos((v+.5-6.5)/12*2*Math.PI)}); },
 look:v=>({exp:1.55,bloom:.10,sat:1.18,vig:.26,con:.5}),
});
}
