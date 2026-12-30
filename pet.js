/* A-M-T PET on the home page: the same characters and motion as in the program. */
(()=>{
const COMMON=`precision highp float;uniform vec2 R;uniform float T,Y,I,H,B;uniform int K;uniform int S;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float el(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cp(vec3 p,vec3 a,vec3 b,float r){vec3 u=p-a,v=b-a;float h=clamp(dot(u,v)/dot(v,v),0.,1.);return length(u-v*h)-r;}
float cy(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xz)-r+e,abs(p.y)-h+e);return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sx(float a,float b,float k){return -sm(-a,-b,k);}
void U(inout vec2 r,float d,float m){if(d<r.x)r=vec2(d,m);}
vec3 hx(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
float ang(float s){
 if(H>0.&&s>0.)return mix(.45+.07*sin(T*2.),2.38+.48*B,H);
 if(S==3)return s>0.?2.5+.3*sin(T*9.):.4;
 if(S==2)return 1.15+.4*sin(T*10.+s*1.57);
 if(S==4)return 2.5+.15*sin(T*12.);
 if(S==5)return .15;
 float base=.45+.07*sin(T*2.);
 if(K==0&&s>0.)base+=I*(1.68+.36*sin(T*9.));
 if(K==4&&s>0.)base+=I*(.9+.42*sin(T*8.));
 return base;}
float limb(vec3 p,vec3 s,float l,float r){float d=p.x<0.?-1.:1.;p.x=abs(p.x);float a=ang(d);vec3 e=s+l*vec3(sin(a),-cos(a),S==2?.7:.15);return cp(p,s,e,r);}
float hat(vec3 p,float r){
 float d=sx(el(p,vec3(r,r*.9,r*1.06)),-p.y,.04);
 d=min(d,cy((p-vec3(0,.01,.07))*vec3(1,1,.93),r*1.2,.035,.03));
 return min(d,max(sx(el(p,vec3(r*1.09,r*1.0,r*1.15)),-p.y,.04),abs(p.x)-.08));}
vec3 loc(vec3 p){
 p.y-=.065*H;
 p.xy*=rot(-.075*H+.035*H*B);
 if(S==4)p.y-=abs(sin(T*5.))*.2;else if(S==2)p.y-=.02*sin(T*20.);else p.y-=.025*sin(T*2.);
 if(K==0)p.y-=I*.11*abs(sin(T*4.));
 if(K==1){p.y-=I*.12;p.xz*=rot(I*.55*sin(T*2.));}
 if(K==4)p.xy*=rot(.09*I*sin(T*4.));
 p.y+=1.;
 if(S==1)p.xy*=rot(.09+.03*sin(T*1.5));
 if(S==5)p.xy*=rot(-.07+.025*sin(T*16.)*step(.75,fract(T*.4)));
 p.y-=1.;return p;}
`;
// Ends every shader: face painting, light, camera
const TAIL=`
float seg(vec2 p,vec2 a,vec2 b){vec2 u=p-a,v=b-a;return length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.));}
void face(inout vec3 c,inout float glow,vec3 p){
 vec2 q=p.xy-FC.xy;float s=SZ,w=s*.3,aa=.012;vec2 e=vec2(abs(q.x)-GAP,q.y);
 float d,hl=1.;vec2 k=e;
 if(S==4){d=abs(length(e-vec2(0,-s*.5))-s)-w;d=max(d,-(e.y+s*.1));}
 else if(S==5){vec2 a=abs(e);d=seg(a,vec2(0),vec2(s*.8))-w;}
 else{float z=S==3?1.2:1.,bl=S==2?.72:1.-.9*smoothstep(.96,.98,fract(T*.23))*(1.-smoothstep(.985,1.,fract(T*.23)));
  if(S==1)k=vec2(abs(q.x-s*.35)-GAP,q.y-s*.45);
  d=(length(k/vec2(s*.85*z,s*1.2*z*bl))-1.)*s*.8;
  vec2 g=vec2(S==1?q.x-s*.35:q.x,k.y);g.x=g.x-sign(g.x)*GAP;
  hl=S==2?1.:smoothstep(0.,aa,length(g-vec2(s*.28,s*.45))-s*.28);}
 float a=1.-smoothstep(0.,aa,d);
 vec3 ink=INK;if(GLOW>.5){if(S==3)ink=hx(255.,192.,77.);if(S==4)ink=hx(95.,227.,161.);if(S==5)ink=hx(255.,125.,115.);}
 float bsh=(1.-smoothstep(s*.2,s*1.1,length(vec2(abs(q.x)-GAP*1.55,q.y+s*1.75))))*BLUSH;
 c=mix(c,hx(255.,110.,110.),bsh*.6);
 c=mix(c,mix(vec3(1.),ink,hl),a);glow=max(glow,a*GLOW);
 if(S==2&&GLOW<.5){float b=seg(vec2(abs(q.x),q.y),vec2(GAP-s*.7,s*1.42),vec2(GAP+s*.7,s*1.5))-w*.6;c=mix(c,ink,1.-smoothstep(0.,aa,b));}
 if(MY>-9.){vec2 m=q-vec2(0,MY);float mw=s*1.15,o;
  if(S==4){o=max(length(m-vec2(0,s*.35))-mw,m.y-s*.35);}
  else if(S==3)o=length(m)-s*.5;
  else if(S==5){o=abs(length(m+vec2(0,mw))-mw)-w*.8;o=max(o,-m.y-mw*.55);}
  else if(S==2)o=seg(m,vec2(-mw*.5,0),vec2(mw*.5,0))-w*.8;
  else{o=abs(length(m-vec2(0,mw*.8))-mw)-w*.8;o=max(o,m.y-mw*.05);}
  float ma=1.-smoothstep(0.,aa,o);c=mix(c,ink,ma);glow=max(glow,ma*GLOW);}}
vec3 W(vec3 p){p.xz*=rot(Y);return loc(p);}
float D(vec3 p){return map(W(p)).x;}
void main(){
 vec2 uv=(2.*gl_FragCoord.xy-R)/R.y;vec3 ro=vec3(0,1.15,6.),rd=normalize(vec3(uv*.256,-1.));rd.yz*=rot(-.17);
 float t=4.3,d;bool hit=false;
 for(int i=0;i<90;i++){d=D(ro+rd*t);if(d<.0015){hit=true;break;}t+=d*.8;if(t>8.4)break;}
 if(!hit){gl_FragColor=vec4(0);return;}
 vec3 p=ro+rd*t;vec2 h=vec2(1,-1)*.0015;
 vec3 n=normalize(h.xyy*D(p+h.xyy)+h.yyx*D(p+h.yyx)+h.yxy*D(p+h.yxy)+h.xxx*D(p+h.xxx));
 vec3 q=W(p);float m=map(q).y;vec3 c=col(m,q);float glow=0.;
 vec3 nf=n;nf.xz*=rot(Y);
 if(abs(m-FM)<.5&&nf.z>.12&&q.z>FC.z)face(c,glow,q);
 if(m>19.)glow=1.;
 vec3 L=normalize(vec3(-.55,.85,.75));
 float df=pow(clamp(dot(n,L)*.5+.5,0.,1.),1.6),ao=0.,sc=1.;
 for(int i=1;i<5;i++){float g=.05*float(i);ao+=(g-D(p+n*g))*sc;sc*=.75;}ao=clamp(1.-1.5*ao,0.,1.);
 float sh=1.,st=.05;for(int i=0;i<18;i++){float g=D(p+L*st);sh=min(sh,9.*g/st);st+=clamp(g,.03,.15);if(sh<.01)break;}sh=mix(.5,1.,smoothstep(0.,1.,clamp(sh,0.,1.)));
 vec3 li=vec3(1.5,1.42,1.32)*df*sh+vec3(.2,.26,.36)*(.6+.4*n.y);
 vec3 o=c*li*mix(.45,1.,ao);
 float f=pow(1.-max(dot(n,-rd),0.),3.);o+=f*vec3(.16,.22,.28)*ao;
 o+=pow(max(dot(reflect(rd,n),L),0.),40.)*.3*sh;
 o=mix(o,c*1.15,glow);o=o/(1.+.12*o);
 gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(1./2.2)),1.);}
`;
const cfg=(fc,gap,sz,my,ink,fm,o={})=>`#define FC vec3(${fc})\n#define GAP ${gap}\n#define SZ ${sz}\n#define MY ${my}\n#define INK hx(${ink})\n#define FM ${fm}\n#define GLOW ${o.glow||'0.'}\n#define BLUSH ${o.blush||'1.'}\n`;
const DARK='34.,26.,30.';
const PETS=[

{id:'block',yaw:-.5,pick:true,
 src:cfg('0.,.1,.3','.24','.105','-.28','69.,214.,230.','2.',{glow:'1.',blush:'0.'})+`
vec2 map(vec3 p){vec3 q=vec3(abs(p.x),p.yz);vec2 r=vec2(9.,0);
 U(r,bx(p-vec3(0,.02,0),vec3(.68,.68,.6),.13),1.);U(r,bx(p-vec3(0,.02,.56),vec3(.57,.57,.07),.06),2.);
 U(r,limb(p,vec3(.7,-.1,.05),.36,.09),3.);U(r,cp(q,vec3(.3,-.6,0),vec3(.3,-.9,.02),.1),3.);U(r,el(q-vec3(.3,-.97,.1),vec3(.18,.09,.25)),4.);return r;}
vec3 col(float m,vec3 p){if(m<1.5)return hx(52.,166.,194.);if(m<2.5)return hx(27.,42.,63.);if(m<3.5)return hx(30.,112.,134.);return hx(242.,247.,250.);}`},
{id:'pyramid',yaw:-.42,
 src:cfg('0.,-.2,.1','.2','.085','-.17',DARK,'1.')+`
vec2 map(vec3 p){vec3 q=vec3(abs(p.x),p.yz);vec2 r=vec2(9.,0);
 vec2 n=normalize(vec2(1.75,.95));float s=sx(abs(p.x)*n.x+(p.y-.98)*n.y,abs(p.z)*n.x+(p.y-.98)*n.y,.06);s=sx(s,-.72-p.y,.08);
 U(r,s,p.y>.5?2.:1.);
 U(r,bx(p-vec3(0,.5,0),vec3(.3,.035,.3),.03),2.);
 U(r,limb(p,vec3(.72,-.32,.1),.34,.085),3.);U(r,cp(q,vec3(.32,-.7,.1),vec3(.32,-.95,.12),.1),3.);U(r,el(q-vec3(.32,-.98,.2),vec3(.16,.08,.22)),4.);return r;}
vec3 col(float m,vec3 p){if(m<1.5){float y=(p.y+.72)*6.2,row=floor(y);float l=abs(fract(y)-.5);float u=abs(p.x)*2.;float x=(abs(p.z)>abs(p.x)?p.x:p.z)*3.4+row*.5;float k=max(smoothstep(.43,.48,l),smoothstep(.46,.49,abs(fract(x)-.5)));
  bool f=abs(p.x)<.4&&p.y<.06&&p.y>-.55&&p.z>.2;return mix(hx(236.,196.,128.),hx(196.,148.,86.),f?0.:k*.8);}
 if(m<2.5)return hx(255.,196.,40.)*(1.+I*(.8+.65*sin(T*6.)));if(m<3.5)return hx(214.,166.,100.);return hx(43.,144.,170.);}`},
{id:'helmet',yaw:-.3,
 src:cfg('0.,-.4,.1','.22','.1','-10.','255.,236.,150.','2.',{glow:'1.',blush:'0.'})+`
vec2 map(vec3 p){vec3 q=vec3(abs(p.x),p.yz);vec2 r=vec2(9.,0);
 float lift=S==4?.18:S==3?.1:0.;vec3 h=p-vec3(0,-.03+lift+.11*H+I*(.14+.08*sin(T*5.)),0);h.yz*=rot(S==2?.12:.19*I*sin(T*4.));
 U(r,hat(h,.8),1.);U(r,cy(h-vec3(0,.05,0),.83,.05,.02),3.);
 U(r,el(p-vec3(0,-.38,0),vec3(.62,.44,.56)),2.);
 U(r,limb(p,vec3(.56,-.45,.12),.3,.085),2.);
 U(r,el(q-vec3(.28,-.92,.14),vec3(.2,.11,.27)),4.);return r;}
vec3 col(float m,vec3 p){if(m<1.5){return hx(250.,250.,247.);}if(m<2.5)return hx(40.,46.,66.);if(m<3.5)return hx(43.,144.,170.);return hx(255.,150.,60.);}`},
{id:'crane',yaw:-.3,
 src:cfg('0.,.14,.2','.17','.08','-.16','235.,248.,252.','2.',{glow:'.9',blush:'0.'})+`
vec2 map(vec3 p){vec3 q=vec3(abs(p.x),p.yz),a=abs(p);vec2 r=vec2(9.,0);
 float y=mod(p.y+.86,.26)-.13,sg=mod(floor((p.y+.86)/.26),2.)*2.-1.;
 float m=cp(vec3(a.x,p.y,a.z),vec3(.19,-.88,.19),vec3(.19,-.2,.19),.036);
 float g=min(cp(vec3(p.x*sg,y,a.z),vec3(-.19,-.13,.19),vec3(.19,.13,.19),.02),cp(vec3(a.x,y,p.z*sg),vec3(.19,-.13,-.19),vec3(.19,.13,.19),.02));
 g=max(g,max(p.y+.22,-p.y-.86));U(r,min(m,g),1.);
 U(r,bx(p-vec3(0,-.92,0),vec3(.36,.06,.32),.04),4.);
 U(r,cy(p-vec3(0,-.23,0),.32,.05,.03),4.);
 U(r,bx(p-vec3(0,.14,.04),vec3(.47,.35,.38),.12),1.);U(r,bx(p-vec3(0,.14,.4),vec3(.38,.26,.05),.05),2.);
 vec3 j=p;float tw=S==2?.4*sin(T*1.8):S==4?.2*sin(T*5.):.04*sin(T);j.xz*=rot(tw+.55*I*sin(T*2.));
 float jb=cp(j,vec3(-.62,.66,0),vec3(1.12,.66,0),.05);jb=min(jb,cp(j,vec3(0,.45,0),vec3(0,1.02,0),.055));U(r,jb,1.);
 U(r,min(cp(j,vec3(0,1.02,0),vec3(1.02,.69,0),.015),cp(j,vec3(0,1.02,0),vec3(-.58,.69,0),.015)),4.);
 U(r,bx(j-vec3(-.58,.56,0),vec3(.13,.15,.15),.03),4.);
 float yh=S==2?.12+.28*sin(T*3.):S==4?.36:S==5?-.3:.12;yh+=.15*H*B+I*.24*sin(T*3.);vec3 l=j-vec3(.88,0,0);
 U(r,cp(l,vec3(0,.66,0),vec3(0,yh+.14,0),.016),4.);U(r,bx(l-vec3(0,yh,0),vec3(.14),.025),5.);
 U(r,limb(p,vec3(.46,.0,.1),.28,.065),4.);return r;}
vec3 col(float m,vec3 p){if(m<1.5)return hx(255.,186.,42.);if(m<2.5)return hx(27.,42.,63.);if(m<4.5)return hx(74.,88.,108.);return hx(43.,168.,196.);}`},
{id:'sheet',yaw:-.3,
 src:cfg('0.,.14,-.1','.21','.085','-.18','255.,255.,255.','1.',{glow:'.95',blush:'0.'})+`
vec2 map(vec3 p){vec3 q=vec3(abs(p.x),p.yz);vec2 r=vec2(9.,0);
 vec3 s=p;s.z-=.16*p.x*p.x;
 U(r,bx(s-vec3(0,.02,0),vec3(.66,.68,.05),.03),1.);
 vec3 t=s-vec3(0,.72,.07);U(r,cy(t.yxz,.135,.74,.03),2.);
 t=s-vec3(0,-.64,.07);U(r,cy(t.yxz,.135,.74,.03),2.);
 vec3 k=vec3(q.x,q.y,s.z);U(r,min(cy((k-vec3(.75,.72,.07)).yxz,.06,.03,.01),cy((k-vec3(.75,-.64,.07)).yxz,.06,.03,.01)),3.);
 vec3 o=vec3(.68,.0,.1);U(r,limb(p,o,.32,.075),3.);
 U(r,cp(q,vec3(.26,-.7,.05),vec3(.26,-.92,.06),.085),3.);U(r,el(q-vec3(.26,-.97,.14),vec3(.17,.08,.23)),3.);
 float a=ang(1.);vec3 h=o+.32*vec3(sin(a),-cos(a),S==2?.7:.15)+vec3(.02,0,.09);vec3 d=normalize(vec3(.35,.9,.1));
 U(r,cp(p,h-d*.1,h+d*.26,.05),5.);U(r,cp(p,h+d*.3,h+d*.34,.052),6.);U(r,cp(p,h-d*.2,h-d*.13,.026),3.);return r;}
vec3 col(float m,vec3 p){if(m<1.5){vec3 c=hx(32.,104.,196.);if(p.z-.16*p.x*p.x<.03)return hx(236.,242.,247.);
  vec2 g=abs(fract(p.xy*8.+.5)-.5);c=mix(c,hx(110.,170.,235.),.45*(1.-smoothstep(.03,.07,min(g.x,g.y))));
  vec2 b=abs(p.xy-vec2(0,.04))-vec2(.57,.5);float l=abs(max(b.x,b.y))-.008;
  l=min(l,max(abs(p.y+.3)-.007,abs(p.x)-.36));l=min(l,max(abs(abs(p.x)-.36)-.007,abs(p.y+.3)-.045));
  l=min(l,max(abs(max(abs(p.x-.42)-.1,abs(p.y-.42)-.07))-.006,-1.));
  return mix(hx(240.,248.,255.),c,smoothstep(0.,.01,l));}
 if(m<2.5){float e=abs(p.x)-.7;return e>.0?hx(206.,218.,230.):hx(240.,245.,249.);}if(m<3.5)return hx(38.,56.,84.);if(m<5.5)return hx(255.,190.,50.);return hx(240.,110.,110.);}`},
{id:'station',yaw:-.42,
 src:cfg('0.,.14,.2','.16','.08','-.16','69.,214.,230.','2.',{glow:'1.',blush:'0.'})+`
vec2 map(vec3 p){vec3 q=vec3(abs(p.x),p.yz);vec2 r=vec2(9.,0);
 float g=min(cp(q,vec3(.14,-.3,.08),vec3(.52,-.96,.34),.06),cp(p,vec3(0,-.3,-.1),vec3(0,-.96,-.58),.06));U(r,g,5.);
 g=min(length(q-vec3(.53,-.98,.35))-.085,length(p-vec3(0,-.98,-.59))-.085);U(r,g,4.);
 U(r,cy(p-vec3(0,-.28,0),.31,.06,.03),4.);
 U(r,bx(q-vec3(.46,.16,0),vec3(.1,.42,.26),.07),1.);U(r,bx(p-vec3(0,-.17,0),vec3(.5,.08,.27),.06),1.);
 U(r,bx(p-vec3(0,.14,.02),vec3(.38,.31,.33),.09),3.);U(r,bx(p-vec3(0,.14,.34),vec3(.33,.25,.04),.04),2.);
 U(r,min(length(q-vec3(.57,.3,0))-.0,cy((q-vec3(.57,.3,0)).yxz,.1,.04,.02)),4.);
 vec3 s=p-vec3(0,.66,0);float w=S==2?.16*sin(T*2.2):S==1?-.25:S==4?-.3:S==5?.3:0.;s.yz*=rot(w+.23*I*sin(T*3.));s.xz*=rot(.5*I*sin(T*2.));
 U(r,cy((s-vec3(0,0,.02)).xzy,.175,.36,.04),3.);U(r,cy((s-vec3(0,0,.37)).xzy,.2,.06,.03),1.);U(r,el(s-vec3(0,0,.41),vec3(.145,.145,.06)),6.);U(r,cy((s-vec3(0,0,-.38)).xzy,.1,.07,.02),4.);
 U(r,bx(s-vec3(0,.2,-.02),vec3(.05,.05,.2),.02),4.);
 if(S==2||(K==5&&I>.75))U(r,cp(s,vec3(0,0,.45),vec3(0,0,1.5),.014),21.);
 U(r,limb(p,vec3(.56,-.05,.1),.3,.07),4.);return r;}
vec3 col(float m,vec3 p){if(m<1.5)return hx(236.,84.,66.);if(m<2.5)return hx(27.,42.,63.);if(m<3.5)return hx(242.,245.,247.);if(m<4.5)return hx(58.,70.,90.);if(m<5.5)return hx(238.,178.,92.);if(m<7.)return hx(40.,120.,190.);return hx(255.,60.,60.);}`}
];
const root=document.getElementById('pet');if(!root)return;
const box=root.querySelector('.pet-stage'),img=box.querySelector('img'),says=[...root.querySelectorAll('.pet-say [data-state]')],btns=[...root.querySelectorAll('[data-pet]')];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const glc=document.createElement('canvas'),gl=still?null:glc.getContext('webgl',{premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:false,failIfMajorPerformanceCaveat:true});
const cv=document.createElement('canvas');cv.width=cv.height=420;cv.hidden=true;cv.setAttribute('aria-hidden','true');box.append(cv);
let cur=PETS[0],start=0,last=0,clock=0,frame=0,seen=false,off=!gl,slow=0,count=0;
const par=gl&&gl.getExtension('KHR_parallel_shader_compile');
function begin(p){
 if(p.g||off)return;
 const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
 const g=p.g=gl.createProgram();gl.attachShader(g,mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(g,mk(gl.FRAGMENT_SHADER,COMMON+p.src+TAIL));
 gl.bindAttribLocation(g,0,'a');gl.linkProgram(g);}
function ready(p){
 if(p.u)return true;begin(p);
 if(par&&!gl.getProgramParameter(p.g,par.COMPLETION_STATUS_KHR))return false;
 if(!gl.getProgramParameter(p.g,gl.LINK_STATUS)){stop();return false}
 p.u={};for(const n of ['R','T','Y','S','I','K','H','B'])p.u[n]=gl.getUniformLocation(p.g,n);return true;}
function draw(p,t,s,yaw,idle,wave,swing){
 const n=cv.width,u=p.u;if(glc.width!==n)glc.width=glc.height=n;
 gl.viewport(0,0,n,n);gl.useProgram(p.g);gl.uniform2f(u.R,n,n);gl.uniform1f(u.T,t);gl.uniform1f(u.Y,yaw);gl.uniform1i(u.S,s);gl.uniform1i(u.K,PETS.indexOf(p));gl.uniform1f(u.I,idle);gl.uniform1f(u.H,wave);gl.uniform1f(u.B,swing);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
 const c=cv.getContext('2d');c.clearRect(0,0,n,n);
 c.save();c.translate(n/2,n*.85);c.scale(1,.2);const g=c.createRadialGradient(0,0,0,0,0,n*.34);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-n/2,-n/2,n,n);c.restore();
 c.drawImage(glc,0,0,n,n);}
function say(s){for(const e of says)e.hidden=+e.dataset.state!==s}
function stop(){off=true;cancelAnimationFrame(frame);cv.hidden=true;img.hidden=false;say(0)}
// one round: says hello, thinks, works, asks, finishes, then its own idle move
const ROUND=[[4,0],[7,1],[11.5,2],[14.5,3],[17.5,4],[26,0]];
function loop(t){
 if(off||!seen)return;frame=requestAnimationFrame(loop);
 if(last&&t-last<32)return;
 if(!ready(cur)){last=0;return}
 const gap=last?t-last:0;last=t;if(cv.hidden){start=t;cv.hidden=false;img.hidden=true}
 clock+=Math.min(gap,100)/1000;start+=Math.max(0,gap-100);
 // a slow graphics card gets a smaller drawing, then the still picture
 // (not counted: a window in the background, and the time the other characters are being prepared)
 if(gap&&gap<900&&(!par||PETS.every(p=>p.u))){slow+=gap;if(++count===30){if(slow/count>75){if(cv.width>240)cv.width=cv.height=240;else return stop()}slow=count=0}}
 const age=(t-start)/1000,x=age%26,s=ROUND.find(r=>x<r[0])[1],u=(age-.25)/1.8;
 const wave=u<0||u>=1?0:Math.sin(Math.min(1,u*6,(1-u)*5)*Math.PI/2)**2,idle=x>18.5&&x<23.5?Math.sin(Math.PI*(x-18.5)/5)**2:0;
 // while it waits, gets the other characters ready one by one so a choice shows at once
 if(par&&age>2.2){const next=PETS.find(p=>!p.u);if(next)ready(next)}
 say(s);draw(cur,clock,s,cur.yaw+.095*Math.sin(clock/1.6),idle,wave,Math.sin(u*Math.PI*7));}
function pick(id){
 cur=PETS.find(p=>p.id===id);for(const b of btns)b.setAttribute('aria-pressed',b.dataset.pet===id);
 img.src='/Assets/pet/'+(id==='block'?'block-large':id)+'.png';say(0);
 if(off)return;cv.hidden=true;img.hidden=false;last=0;slow=count=0;begin(cur);}
for(const b of btns){b.addEventListener('click',()=>pick(b.dataset.pet));b.addEventListener('pointerenter',()=>begin(PETS.find(p=>p.id===b.dataset.pet)))}
if(off)return;
glc.addEventListener('webglcontextlost',stop);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;cancelAnimationFrame(frame);last=0;if(seen&&!off)frame=requestAnimationFrame(loop)}).observe(box);
})();
