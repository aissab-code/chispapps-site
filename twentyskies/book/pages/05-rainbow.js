// Page 5. Rainbow: green hills in full sun, a storm behind them, and a bow placed by angle alone.
{
// ---- the colours of the bow, from the physics: Airy's theory for a range of drop sizes, 41 wavelengths, the width of the sun, and the eye's response
function bowTable(){
  const N=2048,A0=8,A1=60,out=new Float32Array(N*4),X=[]; // angle from the point opposite the sun, in degrees
  const ai=new Float32Array(9000); { let y=6.6e-6*1.6,x=7.2,d=-y*Math.sqrt(x); const h=-.01; const f=(x,y,d)=>[d,x*y]; for(let i=0;i<9000;i++){ai[i]=y;const a=f(x,y,d),b=f(x+h/2,y+a[0]*h/2,d+a[1]*h/2),c=f(x+h/2,y+b[0]*h/2,d+b[1]*h/2),e=f(x+h,y+c[0]*h,d+c[1]*h);y+=h/6*(a[0]+2*b[0]+2*c[0]+e[0]);d+=h/6*(a[1]+2*b[1]+2*c[1]+e[1]);x+=h} } const Ai=x=>{const i=(7.2-x)/.01;return i<0?0:i>=8998?.399/Math.pow(Math.abs(x),.25)*aiK:ai[i|0]}; const aiK=(()=>{let m=0;for(let i=700;i<1100;i++)m=Math.max(m,ai[i]);return m/.5357})(), n0=.5357*aiK;
  const G=(x,m,a,b)=>{const t=(x-m)*(x<m?a:b);return Math.exp(-.5*t*t)}; const cie=l=>[1.056*G(l,599.8,.0264,.0323)+.362*G(l,442,.0624,.0374)-.065*G(l,501.1,.0490,.0382),.821*G(l,568.8,.0213,.0247)+.286*G(l,530.9,.0613,.0322),1.217*G(l,437,.0845,.0278)+.681*G(l,459,.0385,.0725)];
  const acc=[new Float64Array(N),new Float64Array(N),new Float64Array(N)]; let W=[0,0,0]; const radii=[[.28,.5],[.34,1],[.40,1],[.47,.7],[.56,.4]];
  for(let l=390;l<=700;l+=7.5){ const n=1.31848+6.878e-3/(l*l*1e-6)*1e0-1.132e-3/(l**4*1e-12)*1e0*.1; const i1=Math.asin(Math.sqrt((4-n*n)/3)),r1=Math.asin(Math.sin(i1)/n),a1=(4*r1-2*i1)/DEG,i2=Math.acos(Math.sqrt((n*n-1)/8)),r2=Math.asin(Math.sin(i2)/n),a2=(Math.PI+2*i2-6*r2)/DEG,c=cie(l); for(let k=0;k<3;k++)W[k]+=c[k];
    for(const[a,w]of radii){const x=2*Math.PI*a*1e-3/(l*1e-9),k1=Math.pow(x,2/3)/Math.cbrt(4.89)*DEG,k2=Math.pow(x,2/3)/Math.cbrt(27.86)*DEG; for(let i=0;i<N;i++){const ang=A0+(A1-A0)*(i+.5)/N; const p=(Ai(-k1*(a1-ang))/n0)**2,s=(Ai(-k2*(ang-a2))/n0)**2*.13; const v=(p+s)*w*Math.pow(l/550,-.33); for(let k=0;k<3;k++)acc[k][i]+=c[k]*v}} }
  const px=N/(A1-A0),R=.265*px,B=acc.map(a=>{const o=new Float64Array(N);for(let i=0;i<N;i++){let s=0,w=0;for(let j=-Math.ceil(R);j<=R;j++){const q=Math.sqrt(Math.max(0,1-(j/R)**2)),t=clamp(i+j,0,N-1);s+=a[t]*q;w+=q}o[i]=s/w}return o});
  let mx=0; for(let i=0;i<N;i++){const x=B[0][i]/W[0]*.95,y=B[1][i]/W[1],z=B[2][i]/W[2]*1.09; let r=3.2406*x-1.5372*y-.4986*z,g=-.9689*x+1.8758*y+.0415*z,b=.0557*x-.2040*y+1.0570*z; X.push([r,g,b]); mx=Math.max(mx,y)}
  for(let i=0;i<N;i++){const c=X[i].map(v=>v/mx),m=Math.min(...c);out.set([Math.max(c[0]-Math.min(m,0)*.35,0),Math.max(c[1]-Math.min(m,0)*.35,0),Math.max(c[2]-Math.min(m,0)*.35,0),1],i*4)} return out }
const LAND = `
uniform sampler2D uBow;
float hills(vec2 p){ float a=sin(p.x*2.1+1.2*sin(p.y*1.3+.5)+.4), b=sin(p.y*2.9+1.1*sin(p.x*1.7+1.9)+.2), c=sin(p.x*5.3-p.y*3.7+2.*a), d=sin(p.x*3.3+p.y*6.1+1.5*b); return .052*a*b+.040*b+.017*c*(.6+.4*a)+.011*d; }
float H(vec2 p){ float r=length(p-vec2(0,.05)); float h=hills(p)*smoothstep(.15,1.6,r)-.055*smoothstep(.02,.9,r); float m=smoothstep(6.,12.5,-p.y+abs(p.x)*.12); if(m>0.) h+=m*(.10+.85*max(n2l(p*vec2(.036,.030)+vec2(.72,.1),1.5).r-.36,0.)); return h; }
// fields: an irregular grid with hedges along its lines
vec3 field(vec2 p){ vec2 w=p+(n2l(p*.13,1.).rg-.5)*.62; vec2 g=w*vec2(5.2,3.4), i=floor(g); g.x+=.5*mod(i.y,2.); i=floor(g); vec2 f=fract(g); float e=min(min(f.x,1.-f.x)/5.2,min(f.y,1.-f.y)/3.4); return vec3(h12(i+3.),e,h12(i*1.7+9.)); }
float wood(vec2 p){ return smoothstep(.565,.60,n2l(p*.19+.63,1.).r+(n2l(p*.9,1.).g-.5)*.10); }
// tree tops in km above the ground: woods, and single trees along the hedges
float trees(vec2 p,out float k){ vec2 tc=p*52., ti=floor(tc), th=h22(ti); float w=wood(p); vec3 f=field((ti+.5)/52.); float on=max(w,step(f.y,.013)*step(.42,th.y)); on*=step(.40,length((ti+.5)/52.)); vec4 n=n2(p*17.); float r=length(fract(tc)-.5-(th-.5)*.40)/(.25+.20*th.x)*(.72+.62*n.r); k=on*step(r,1.); return k*sqrt(max(0.,1.-r*r))*(.0075+.0080*th.x)*(.62+.72*n2(p*41.).g); }
vec3 bow(float ang){ return textureLod(uBow,vec2(max(ang-14.,0.)/52.+6./52.,.5),0.).rgb*smoothstep(60.,58.,ang); }
`;
SKIES.add({
 id:'rainbow', title:'Rainbow', kind:'Light', sym:'rainbow',
 text:'Each raindrop bends sunlight in, bounces it off its back wall and bends it out again, 42 degrees from the point opposite the sun. So a rainbow is not a thing in a place. It is a direction, and it has its centre at the shadow of your own head.',
 dial:{label:'Height of the sun',min:0,max:50,step:.1,start:9,low:'On the horizon',high:'50\u00b0',read(v){const top=42.4-v;return{big:Math.round(v)+'\u00b0 above the horizon',small:top>1?'Top of the bow: '+Math.round(top)+'\u00b0 up':top>-3?'The bow is slipping under the horizon':'No rainbow in the sky',note:v<2.5?'Only red light survives the long way through the air, so the bow is red too.':top>8?'Look between the two bows: the sky there is darker. It is called Alexander\u2019s band.':top>1?'The higher the sun climbs, the lower the bow sinks.':'With the sun above 42\u00b0, the whole circle lies below the horizon. That is why summer noons have no rainbows.'}}},
 S:{
 main: LAND+`
 uniform float uRain;
 float shadow(vec3 p){ float s=1., t=.006; for(int i=0;i<(HQ==1?44:20);i++){ vec3 q=p+uSun*t; float k, d=q.y-H(q.xz); if(d<.02&&t<.6) d-=trees(q.xz,k); s=min(s,.5+18.*d/t); if(s<0.||t>3.) break; t+=max(.0045+t*.05,d*.7); } return smoothstep(0.,1.,s); }
 void main(){ SLOW; vec3 rd=viewDir(); vec3 sunC=uSunC; vec3 amb=(skyB(vec3(0,1,0),5.)*.75+skyB(vec3(0,.3,-1.),5.)*.35)*vec3(.72,.76,.80)*mix(2.0,1.,smoothstep(.02,.13,uSun.y)); float t=.004, hit=0., k=0., th=0.; vec3 p;
  if(rd.y<.17) for(int i=0;i<(HQ==1?300:150);i++){ p=uCam+rd*t; float d=p.y-H(p.xz); if(d<.017&&t<7.){ th=trees(p.xz,k); if(d-th<.00035*t){ hit=1.; break; } t+=max(min((d-th)*.5,(HQ==1?.0035:.0050)+.0012*t),(HQ==1?.0009:.0017)*t+.00012); continue; } if(d<.0004*t){ hit=1.; k=0.; break; } t+=max(d*(HQ==1?.55:.70),.0010*t+.0002); if(t>26.) break; }
  if(rd.y<.17&&hit==0.&&t<26.&&p.y-H(p.xz)<.03){ hit=1.; k=0.; }
  // the storm: a curtain of rain cloud lit from the front
  vec2 sp=vec2(atan(rd.x,-rd.z),rd.y); float n=n2l(vec2(sp.x*.16+uT*.0007,sp.y*.34+.1),1.).r, m=n2l(vec2(sp.x*.52-uT*.001,sp.y*1.05+.4),0.).g, q=n2(vec2(sp.x*1.6+sp.y*.5,sp.y*2.9+.2)).r; float body=smoothstep(.22,.80,n*.62+m*.30+q*.14); float lit=smoothstep(.0,.60,rd.y);
  vec3 s0=mix(vec3(.085,.105,.140),vec3(.20,.215,.245),body*lit+.12); vec3 c=s0*(sunC*.20+amb*1.35); float veil=n2l(vec2(sp.x*2.1+sp.y*.32,sp.y*.045+uT*.002),0.).r; c*=mix(1.,.80+.42*veil,smoothstep(.34,.02,rd.y)); float gap=smoothstep(.16,.0,rd.y+.05*(n-.5)); c+=(sunC*.030+amb*.20)*gap; vec3 back=c;
  if(hit>0.){ float e=.0012*t+.0006; vec3 nn=normalize(vec3(H(p.xz-vec2(e,0))-H(p.xz+vec2(e,0)),2.*e,H(p.xz-vec2(0,e))-H(p.xz+vec2(0,e))));
    vec3 f=field(p.xz); float near=smoothstep(1.6,.1,t); vec4 r=n2(p.xz*2.3), r2=n2(p.xz*19.), r3=n2(p.xz*.7); float fw=max(fwidth(p.x)+fwidth(p.z),1e-5); float an=f.z*6.28; float row=sin(dot(p.xz,vec2(cos(an),sin(an)))*1700.)*smoothstep(.0016,.0004,fw);
    vec3 g=f.x<.46?mix(vec3(.080,.150,.034),vec3(.125,.190,.050),f.z):f.x<.66?vec3(.300,.250,.095):f.x<.80?vec3(.215,.205,.080):f.x<.90?vec3(.150,.108,.070):vec3(.055,.105,.030); g*=.70+.42*r.a+.30*r.r; g*=1.+row*.16+(r2.a-.5)*.55*near; g=mix(g,vec3(.085,.150,.036),.30*r3.g+.35*smoothstep(.55,.2,t)); float hg_=smoothstep(.0062,.0026,f.y+(r2.a-.5)*.004); g=mix(g,vec3(.030,.060,.018),hg_*.85);
    if(k>0.||(t>=7.&&wood(p.xz)>.5)){ vec2 tc=p.xz*52., ti=floor(tc), tr=h22(ti); vec2 o=(fract(tc)-.5-(tr-.5)*.40)/(.27+.20*tr.x); g=mix(vec3(.030,.066,.016),vec3(.075,.110,.026),tr.x)*(.55+.9*n2(p.xz*31.).a); if(k>0.) nn=normalize(vec3(o.x*1.3,sqrt(max(.05,1.-dot(o,o)))*.8,o.y*1.3)+(n2(p.xz*23.+p.y*40.).rgb-.5)*1.1); g*=mix(1.,.45+.55*sat(th/.010),k); }
    float cs=smoothstep(.43,.60,n2l(p.xz*.062+vec2(uT*.0014,.27),2.).r+.05*smoothstep(.0,1.2,t)-.02); float sh=shadow(p+vec3(0,.0006,0))*mix(1.,.16,cs); float dl=max(dot(nn,uSun),0.); c=g*(sunC*(dl*sh*1.45+.05*sh)+amb*(.40+.60*nn.y)); float fog=1.-exp(-t*.050); c=mix(c,back*.90+(sunC*.018+amb*.10),fog); }
  // the bow is light from every drop between you and whatever is behind them
  float ang=degrees(acos(clamp(dot(rd,-uSun),-1.,1.))), dist=hit>0.?t:16.; float dense=1.-exp(-max(dist-.35,0.)*.17); float patch_=.62+.60*n2l(vec2(sp.x*.31+.2+uT*.0011,rd.y*.45),1.).r; float I=dense*patch_*uRain*smoothstep(-.20,-.03,rd.y+.02); vec3 b=bow(ang); b=max(mix(vec3(lum(b)),b,1.02),0.)*vec3(1.,1.,1.75); c*=1.-.10*I*smoothstep(42.4,43.4,ang)*smoothstep(51.,50.,ang); c+=sunC*I*b*.150;
  O=vec4(max(c,0.),1.); }`,
 // the last drops of the shower, catching the light
 drops:{ v:`
 out vec2 vP; out float vA;
 void main(){ float id=float(gl_InstanceID); vec4 r=h41(id*1.7+3.); vec3 B=vec3(9.,5.,8.); vec3 p=vec3(r.x*B.x-uT*.5,r.y*B.y-uT*(7.+2.*r.w),r.z*B.z); p=mod(p,B)-vec3(B.x*.5,B.y*.5,B.z+.7); float D=-p.z; float px=2.*uFov/uRes.y*D, w=max(.0016,px*.55), len=.075; float e=float(gl_VertexID>>1)*2.-1., s=float(gl_VertexID&1)*2.-1.; vec3 q=uRot*vec3(p.x,p.y,p.z); vec3 ax=normalize(vec3(-.06,-1.,0.)); vec3 W=q+ax*e*len*(.6+.6*r.w)+uRot[0]*s*w; gl_Position=projN(W+uCam,.05); vP=vec2(s,e); vA=.0016/w*.5*smoothstep(.7,1.6,D); }`,
  f:`uniform float uRain; in vec2 vP; in float vA; void main(){ float a=exp(-vP.x*vP.x*2.)*(1.-vP.y*vP.y)*vA*uRain; O=vec4((uSunC*.16+skyB(vec3(0,1,0),5.)*.5)*a,a*.15); }` },
 },
 init(E){ this.bow=E.tex(2048,1,'rgba32f',{data:bowTable()}); },
 draw(E,{t,v,w,h}){ const el=Math.max(v,1.5); E.atmos({el,az:180-6,mie:key(v,[[0,1.5],[10,1.0],[50,.8]]),ground:.15}); const lift=key(v,[[0,14.5],[10,13.5],[30,8.5],[50,5]]); E.view({pos:[0,.031,0],yaw:-3,pitch:lift,fov:.66,shift:[.24,-.02],tall:{fov:1.02,shift:[-.0,.22]}}); const U={uBow:this.bow,uRain:key(v,[[0,1],[40,1],[50,.8]])}; if(E.hq)E.pass('main',E.S,U); else E.pass('copy',E.S,{uTex:E.slow('m','main',w,h,U,{parts:4,k:.30,jit:true}),uK:1}); E.draw('drops',E.S,U,{n:4,inst:E.hq?1500:900,blend:'over'}); },
 look:v=>({exp:key(v,[[0,1.75],[3,1.25],[9,.92],[25,.64],[50,.56]]),bloom:.07,sat:key(v,[[0,1.05],[6,1.28],[50,1.15]]),vig:.34,con:.5}),
});
}
