// Page 11. Hail: a hailstone cut in half and placed between two crossed polarising filters. Every coloured patch is one crystal of ice. Units: millimetres.
{
const R0=[0,2.2,4.6,7.6,11.5,15,21.5,26,34,40,51,58,70,79,90,97,112];   // where the layers begin
const THINGS=[[0,'A grain of rice'],[7,'A pea'],[13,'A blueberry'],[19,'A grape'],[27,'A walnut'],[38,'A golf ball'],[47,'A hen\u2019s egg'],[60,'A tennis ball'],[82,'A baseball or an orange'],[108,'A grapefruit'],[150,'A small melon'],[190,'A volleyball']];
SKIES.add({
 id:'hail', title:'Hail', kind:'Ice, falling', sym:'hail',
 text:'This is a hailstone sliced in half and lit through two polarising filters, which give every ice crystal its own colour. The stone grew while a storm\u2019s updraft held it aloft. In very wet, milder air it froze slowly into large clear crystals; in colder, drier air it froze at once, trapping bubbles in fine white ones.',
 dial:{label:'Diameter',min:5,max:200,step:.5,start:62,low:'5 mm',high:'20 cm',log:true,read(v){const kmh=v<12?9*3.6*Math.pow(v/5,.62):Math.min(182,30*Math.pow(v/10,.60)),up=key(v,[[5,36],[19,56],[43,103],[102,166],[200,250]]);let n='';for(const[a,b]of THINGS)if(v>=a)n=b;return{big:v<100?Math.round(v)+' mm':(v/10).toFixed(1)+' cm',small:n,note:v>185?'The largest ever measured fell on Vivian, South Dakota, in 2010: 20.3 cm across and 0.88 kg.':v<25?'Too light to do much harm. Most hail is this size.':'To hold it up, the storm needs an updraft of roughly '+Math.round(up/10)*10+' km/h.'}}},
 S:{ main: `
 uniform sampler2D uLut; uniform float uD, uZ, uPol; uniform float uR0[17];
 // knobs: big stones grow lobes, and the inner layers already show where
 float lobes(float a){ vec2 u=vec2(cos(a),sin(a)); return .60-n2l(u*.150+.37,3.).b*1.05-n2l(u*.36+.11,2.5).b*.38; }
 float age(vec2 q){ float r=length(q), a=atan(q.y,q.x); float g=smoothstep(9.,62.,r); return r/(1.+lobes(a)*.40*g+.13*(n2l(vec2(cos(a),sin(a))*.13+.6,1.).r-.5)*2.+.045*sin(a*2.+1.)*smoothstep(1.,9.,r)+.075*cos(a-.7)*smoothstep(3.,20.,r)); }
 vec3 grain(float ph,float ti,float pol,float th){ float s=sin(2.*(ph-pol)); float G=ti*ti*th; return textureLod(uLut,vec2(G,.5),0.).rgb*s*s; }
 void main(){ vec2 s=pix(); vec2 q=s*uZ; float px=uZ*2./uRes.y; float A=age(q), R=uD*.5; float r=length(q), th=atan(q.y,q.x); vec3 bg=vec3(.0065,.0070,.0105)*(1.25-.35*length(s))+vec3(.012,.010,.020)*exp(-dot(s,s)*.9); vec3 c=bg; float gl=exp(-max(A-R,0.)/uZ*7.); c+=vec3(.050,.042,.070)*gl*gl;
  if(A<R+px*2.){ int k=0; for(int i=1;i<17;i++) if(A>uR0[i]) k=i; float a0=uR0[k], a1=k<16?uR0[k+1]:130.; bool clear=(k&1)==1; if(k==0) clear=false; float mid=.5*(a0+a1);
   float gt=clear?mix(1.3,6.6,smoothstep(3.,60.,mid)):mix(.42,1.5,smoothstep(3.,70.,mid)); float gr=gt*(clear?2.3:1.1); float nu=max(5.,floor(6.2832*mid/gt)), nv=max(1.,floor((a1-a0)/gr+.5)); vec2 u=vec2((th/6.2832+.5)*nu,(A-a0)/(a1-a0)*nv);
   vec2 wob=(n2(q*.05/gt+float(k)*.17).rg-.5)*.95+(n2(q*.19/gt+.3).gr-.5)*.32; u+=wob*vec2(1.,.55); if(k==0){ gt=.62; gr=.62; nu=1e6; nv=1e6; u=q/gt+500.+wob*.6; } vec2 i0=floor(u); float d1=1e9, d2=1e9; vec2 id=vec2(0); vec2 best=vec2(0); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 j=i0+vec2(x,y); if(j.y<0.||j.y>=nv) continue; vec2 w=vec2(mod(j.x,nu),j.y); vec2 o=h22(w+float(k)*17.3+.5); vec2 e=(j+.12+.76*o-u)*vec2(gt,gr); float d=dot(e,e); if(d<d1){ d2=d1; d1=d; id=w; best=e; } else if(d<d2) d2=d; }
   d1=sqrt(d1); d2=sqrt(d2); vec4 h=h43(vec3(id,float(k)*3.1+1.)); 
   // neighbours in a fan of crystals often share a direction
   vec4 h2=h43(vec3(floor(id.x*.34),floor(id.y*.5),float(k)*1.7+9.)); float ph=(mix(h.x,h2.x,step(.72,h.w)))*PI, ti=sqrt(1.-pow(h.y,1.55)*.985); float thick=.82+.34*n2l(q*.0045+.2,1.).r-.10*smoothstep(R*.75,R,A); ph+=.10*(n2(q*.02/gt).r-.5);
   vec3 g=grain(ph,ti,uPol,thick); float edge=(d2-d1)*.5; float w=max(px*.9,gt*.018); float line=smoothstep(w*.3,w*1.5,edge); vec3 col=g*mix(.16,1.,line); 
   // grain borders catch a little light
   col+=vec3(.10,.11,.13)*(1.-line)*.35; 
   float bub=0.; if(!clear){ vec2 b=q*(1.9/gt); vec2 bi=floor(b); vec4 z=h43(vec3(bi,5.)); float bd=length(fract(b)-.5-(z.xy-.5)*.6); float br=.10+.16*z.z*z.z; float ba=smoothstep(br+px*1.9/gt,br-px*1.9/gt,bd)*step(z.w,.62); bub=ba; col=mix(col,col*.16+vec3(.050,.055,.065)+vec3(.30,.32,.36)*smoothstep(br*.65,br*.2,length(fract(b)-.5-(z.xy-.5)*.6-vec2(-.35,.35)*br))*.7,ba*.80); col=mix(col,vec3(lum(col))*vec3(.92,.97,1.08)+.030,.20); }
   else { float rays=n2(vec2(th*3.8*floor(mid*.3+3.)*.1592,A*.013+float(k)*.3)).b; float tube=smoothstep(.80,.95,rays)*smoothstep(a0,a0+gr*.6,A)*.38; col=mix(col,vec3(.16,.17,.19)+col*.35,tube); }
   // layer borders: thin lines of tiny bubbles
   float lb=smoothstep(.030*gt+px*1.2,0.,min(A-a0,a1-A)); col=mix(col,vec3(.13,.14,.16),lb*.45*step(1.,float(k)));
   // the cut face is polished but not perfect
   float sc=n2(vec2(q.x*.016+q.y*.045,q.y*.004)).a; col*=.90+.20*sc; float rim=smoothstep(R*.90,R,A); col*=1.-.42*rim*rim; col+=vec3(.55,.62,.75)*.16*smoothstep(px*4.+.012*R,0.,abs(A-R+.010*R)); float cov=smoothstep(R+px,R-px,A); c=mix(c,col*1.55,cov); }
  O=vec4(max(c,0.),1.); }` },
 init(E){ const N=512,a=new Float32Array(N*4); for(let i=0;i<N;i++){const G=1420*(i+.5)/N/1.0,c=spectrumRGB(l=>Math.sin(Math.PI*G/l)**2,6);a.set([Math.max(0,c[0]),Math.max(0,c[1]),Math.max(0,c[2]),1],i*4)} this.lut=E.tex(N,1,'rgba32f',{data:a}); },
 draw(E,{t,v}){ E.view({fov:1,shift:[.26,.13],tall:{fov:1,shift:[0,.42]}}); const z=v*.5/key(v,[[5,.36],[60,.68],[200,.82]])/(E.tall?Math.min(.62,E.w/E.h*1.12):1); E.pass('main',E.S,{uLut:this.lut,uD:v,uZ:z,uPol:t*.055+.35,uR0:R0}); },
 look:v=>({exp:1.32,bloom:.07,sat:1.28,vig:.30,con:.6}),
});
}
