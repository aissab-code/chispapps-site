// Page 3. Fog: ten rows of spruce forest, one behind the other, and a morning that slowly warms.
{
const FOG = `
uniform float uVis, uTime2;  // visibility in metres, fog drift
`;
SKIES.add({
 id:'fog', title:'Fog', kind:'Water, floating', sym:'fog',
 text:'Fog is a cloud that touches the ground. Its droplets are so small that a spoonful of air holds hundreds of them, and they hardly fall at all. Forecasters call it fog when you can see less than one kilometre. Above that, it is mist.',
 dial:{label:'Time of morning',min:6,max:10.5,step:.01,start:7.55,low:'06:00',high:'10:30',read(v){const m=Math.round(v*60),vis=key(v,[[6,55],[7,170],[8,700],[9,3600],[10.5,42000]],true),f=vis<1000?Math.round(vis/10)*10+' m':(vis/1000).toFixed(vis<10000?1:0)+' km';return{big:String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),small:'You can see '+f,note:vis<200?'Dense fog. Roads slow down, airports stop.':vis<1000?'Fog. The sun is a pale disc you can look past.':vis<5000?'Now it counts as mist: more than 1 km.':'The sun has warmed the ground and the droplets are gone.'}}},
 S:{
 main: FOG+CLOUD+`
 // one spruce: x across in tree heights, y up from 0 to 1. Each branch droops, lifts at its tip and carries hanging twigs
 vec2 spruce(vec2 q,float id,float px,float fine){ if(q.y<-.03||q.y>1.03||abs(q.x)>.30) return vec2(0); float lt=.25; float s=q.x<0.?0.:1., ax=abs(q.x+.008*sin(q.y*7.+id*6.)); float N=21.+12.*h11(id*7.+.3), k=(1.-q.y)*N, a=smoothstep(.0075*(1.15-q.y)+px,.0075*(1.15-q.y)-px*.3,ax)*step(q.y,1.); float e=max(px,.0012);
  for(int j=-3;j<2;j++){ float i=floor(k)+float(j); if(i<0.) continue; vec2 r=h22(vec2(i+s*37.,id*77.)); float v=(i+r.x*.8)/N; if(v>.97) continue; float w=(.010+.205*pow(v,.78))*(.46+.74*r.y); float x=ax/w; if(x>1.) continue; float yb=1.-v-w*(.16*x+.50*x*x)+w*.24*smoothstep(.62,1.,x); float n=n2l(vec2(q.x*1.9+id*3.1+i*.137,i*.371+q.y*.5),fine).a; float hang=(1.75/N)*(.18+.82*sqrt(max(0.,1.-x)))*(.30+1.25*n); float dy=yb-q.y; float b=smoothstep(-.22/N-e,.10/N+e*.5,dy)*smoothstep(hang+e*1.5,hang-e,dy)*smoothstep(1.,.90,x); if(b>.01){ a=max(a,b); lt=mix(lt,(.25+.95*smoothstep(.75/N,-.05/N,dy))*(.55+.9*n)*(.6+.5*x),b); } } return vec2(a,lt); }
 float ridge(float x,float f,float d){ return (n2l(vec2(x*(.10+.012*f)+f*.371,f*.173+.05),2.).r-.5)*(.13+.030*f)+(n2l(vec2(x*(.47+.05*f)+f*.71,f*.31),2.).g-.5)*(.030+.007*f); }
 void main(){ vec3 rd=viewDir(); vec2 p=vec2(rd.x,rd.y)/max(-rd.z,.05); float px=pxs(); vec3 amb=skyB(vec3(0,1,0),5.); float mu=dot(rd,uSun);
  float beta=3.0/uVis; vec3 fogC=amb*1.35+uSunC*(.052+.55*hg(mu,.72)+.10*hg(mu,.2)); vec3 c=vec3(0); float T=1.;
  float lit=smoothstep(60.,5000.,uVis);
  for(int i=0;i<10;i++){ float f=float(i); float d=26.*pow(1.86,f); float base=-.40+.335*sqrt(f)*.60+.0062*f*f*.55; float y=base+ridge(p.x,f,d); float H=20./d; float cw=H*(i==0?.62:i==1?.38:.27); float a=0., sh=.55; 
   // fog in front of this row: thicker low down, torn into drifting banks
   float dl=i==0?d:d-d/1.86; float low=exp(-max(p.y-y+.02,0.)/(.045+.020*f)*.55); float n=n2l(vec2(p.x*(.33+.02*f)+f*.37+uTime2*(.013+.004*f),p.y*(.95)+f*.21-uTime2*.003),1.).r*.7+n2l(vec2(p.x*(1.1)-uTime2*.021+f*.5,p.y*2.6+f*.4),1.).g*.45; float den=mix(1.,low*1.5+.25,sat(lit*1.8+.12))*(.22+2.1*smoothstep(.36,.86,n)); float tr=exp(-min(dl*beta*den,30.)); c+=T*fogC*(1.-tr)*(.86+.22*n); T*=tr; if(T<.004) break;
   if(p.y<y+H*1.12){ float fine=log2(max(1.,px*1024./H*2.)); a=smoothstep(y+px,y-px,p.y); if(p.y>y-.35*H&&i<8){ float g=p.x/cw, j=floor(g); for(int k=-1;k<2;k++){ vec2 r=h22(vec2(j+float(k),f*13.+3.)); if(i==0&&r.x>.62) continue; if(i==1&&r.x>.90) continue; float cx=(j+float(k)+.5+(r.x-.5)*.8)*cw; float hh=H*(.52+.60*r.y); float gy=base+ridge(cx,f,d)-.02*H; vec2 z=spruce(vec2(p.x-cx,p.y-gy)/hh,r.x+f,px/hh,fine); sh=mix(sh,z.y,z.x); a=max(a,z.x); } } else if(i>=8) a=max(a,smoothstep(px,-px,p.y-y-H*(.35+.9*n2(vec2(p.x*9.,f)).a)));
    if(a>0.){ float up=sat((p.y-y)/H); vec3 g=mix(vec3(.030,.050,.034),vec3(.075,.105,.045),n2(p*vec2(5.,7.)+f).a)*(1.+.22*min(f,5.))*mix(1.,.35+1.25*sh,sat(lit*3.))*vec3(1.,.93,1.); vec3 tc=g*(amb*(.65+.75*up)*1.5+uSunC*(.13+.9*pow(max(mu,0.),9.))*(.30+.75*up)); c+=T*tc*a; T*=1.-a; if(T<.004) break; } }
  }
  if(T>.003){ vec3 s=sky(vec3(rd.x,max(rd.y,.002),rd.z)); float q=1.-exp(-7000.*beta*.09); s=mix(s,fogC,q); float w=n2(rd.xz/(rd.y+.12)*vec2(.05,.16)+uTime2*.0006).r; s+=smoothstep(.5,.95,w)*(uSunC*(.03+.3*hg(mu,.8))+amb*.15)*lit*smoothstep(0.,.2,rd.y); float disc=1.-smoothstep(.0062,.0071,acos(clamp(mu,-1.,1.))); s+=disc*min(uSunC*mix(1.1,60.,pow(lit,1.6)),vec3(240.))*(1.-q*.9); c+=T*s; }
  O=vec4(min(c,vec3(240.)),T); }`,
 // light shafts: what the trees leave open around the sun, smeared away from it
 rays: `
 uniform sampler2D uTex; uniform vec2 uSp;
 void main(){ vec2 u=gl_FragCoord.xy/uRes, d=(uSp-u); const int N=HQ==1?72:36; float a=dither(), s=0., w=0.; float as=uRes.x/uRes.y; for(int i=0;i<N;i++){ float k=(float(i)+a)/float(N); vec2 q=u+d*k*.96; float o=length((q-uSp)*vec2(as,1.)); float g=exp(-o*2.4)*(1.-.35*k); s+=textureLod(uTex,q,1.).a*g; w+=1.; } float r=length(d*vec2(as,1.)); O=vec4(vec3(s/w)*exp(-r*.55),1.); }`,
 mix: `
 uniform sampler2D uTex,uRay; uniform vec2 uSp; uniform float uAmt;
 void main(){ vec2 u=gl_FragCoord.xy/uRes, e=1./vec2(textureSize(uRay,0)); vec3 c=textureLod(uTex,u,0.).rgb; float r=0.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) r+=textureLod(uRay,u+e*vec2(x,y)*1.5,0.).r; r/=9.; O=vec4(c*(1.-.10*uAmt*r)+uSunC*r*uAmt,1.); }`,
 },
 draw(E,{t,v,w,h}){ const vis=key(v,[[6,55],[7,170],[8,700],[9,3600],[10.5,42000]],true),el=key(v,[[6,4.2],[7.5,8.5],[9,16],[10.5,25]]); E.atmos({el,az:15,mie:key(v,[[6,2.2],[9,1.3],[10.5,.8]]),ground:.12}); E.view({pos:[0,0,0],yaw:0,pitch:key(v,[[6,3],[8,4],[10.5,5.5]]),fov:.46,shift:[.16,.0],tall:{fov:.56,shift:[-.26,.30]}});
  const U={uVis:vis,uTime2:t+v*40}; const q=E.hq?1:.8,R=E.target(E.own('r'),w*q,h*q,'rgba16f',{mip:true}); E.pass('main',R,U); E.mips(R); const sp=E.screen(E.U.uSun)||[.6,1.2]; const Y=E.target(E.own('y'),w/2,h/2); E.pass('rays',Y,{uTex:R,uSp:sp}); E.pass('mix',E.S,{uTex:R,uRay:Y,uSp:sp,uAmt:key(v,[[6,.10],[7,.34],[8,.46],[9,.30],[10.5,.06]])}); },
 look:v=>({exp:key(v,[[6,.80],[7.5,.62],[9,.60],[10.5,.60]]),bloom:.10,sat:key(v,[[6,.92],[7.4,1.15],[10.5,1.25]]),vig:.30,con:.5,tint:[key(v,[[6,.80],[7.2,1]]),key(v,[[6,.96],[7.2,1]]),key(v,[[6,1.30],[7.2,1.04],[9,1]])]}),
});
}
