import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const stage=document.getElementById('stage'), mount=document.getElementById('scene');
let renderer;try{renderer=new T.WebGLRenderer({antialias:true});}catch(e){stage.hidden=true;throw e;}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;mount.append(renderer.domElement);
const world=new T.Scene();world.background=new T.Color(0x111b28);world.fog=new T.FogExp2(0x111b28,.028);const camera=new T.PerspectiveCamera(53,1,.08,60);camera.position.set(7,4,7);
const mat=(c,r=.75,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});const wood=mat(0x57382e),dark=mat(0x181d29),gold=mat(0xb9975c,.3,.65),felt=mat(0x164b47),wall=mat(0x23394c);
function mesh(g,m,x,y,z,parent=world){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
const box=(w,h,d,m,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);const ball=(a,b,c,m,x,y,z,p)=>{let o=mesh(new T.SphereGeometry(1,24,16),m,x,y,z,p);o.scale.set(a,b,c);return o;};const cyl=(a,b,h,m,x,y,z,p)=>mesh(new T.CylinderGeometry(a,b,h,48),m,x,y,z,p);
box(22,.2,22,mat(0x22323d),0,-.12,0);for(let i=-10;i<=10;i++){box(.025,.012,21,wood,i,.005,0);box(21,.008,.018,mat(0x4d4144),0,.005,i);} for(let i=0;i<4;i++){let g=new T.Group();g.rotation.y=i*Math.PI/2;world.add(g);box(18,7,.25,wall,0,3.5,-8,g);box(18,.22,.32,wood,0,.85,-7.73,g);box(18,.12,.27,gold,0,2.0,-7.73,g);for(let j=-7;j<=7;j+=2){box(.09,6,.12,wood,j,3,-7.8,g);box(1.7,1.1,.1,mat(0x1b2531),j,1,-7.78,g);}box(18,.12,.2,gold,0,1.7,-7.7,g);}
cyl(2.55,2.55,.19,wood,0,1.42,0);cyl(2.32,2.32,.025,felt,0,1.53,0);cyl(.48,.7,1.35,dark,0,.7,0);cyl(1.15,1.25,.13,wood,0,.1,0);cyl(2.56,2.56,.035,gold,0,1.48,0);
world.add(new T.HemisphereLight(0xffd5ad,0x46516e,1.65));const light=new T.SpotLight(0xffca85,115,20,Math.PI/3,.55,2);light.position.set(0,6,0);light.castShadow=true;light.shadow.mapSize.set(1024,1024);world.add(light,light.target);const rim=new T.PointLight(0x7c9edb,35,15);rim.position.set(-5,3,2);world.add(rim);cyl(.8,.4,.45,dark,0,4.8,0);cyl(.82,.82,.04,gold,0,4.56,0);cyl(.035,.035,2,dark,0,6,0);

// Warm Moroccan student-club lounge: architectural accents, cabinets, windows, books and lounge furniture.
const porcelain=mat(0xe7d6ad,.4),olive=mat(0x527e68),softBlue=mat(0x417da2),copper=mat(0xc48b61,.38,.35),darkGlass=mat(0x132735,.16,.45);
function lightFrame(x,y,z,rot=0){let g=new T.Group();g.position.set(x,y,z);g.rotation.y=rot;world.add(g);box(2.1,2.45,.11,gold,0,0,0,g);box(1.88,2.23,.14,darkGlass,0,0,.12,g);box(.08,2.16,.14,softBlue,-.8,0,.23,g);box(.08,2.16,.14,softBlue,.8,0,.23,g);box(1.8,.07,.15,gold,0,.68,.25,g);box(.075,2.25,.15,gold,0,0,.26,g);let gl=new T.PointLight(0x62a7ef,5,6);gl.position.set(0,0,.9);g.add(gl);}
lightFrame(-4,3.5,-7.62);lightFrame(4,3.5,-7.62);
for(const x of [-6.65,6.65]){box(1.6,2.4,.6,wood,x,1.2,-7.0);for(let row=0;row<4;row++){box(1.52,.065,.62,gold,x,.45+row*.55,-6.94);for(let v=0;v<5;v++){let tone=[mat(0x4f7292),mat(0x775667),mat(0x929162),mat(0x9f6b42)][(row+v)%4];box(.12,.35,.26,tone,x-.62+v*.31,.67+row*.55,-6.79);}}}
for(let x of [-5.7,5.7]){let b=new T.Group();b.position.set(x,0,3.1);b.rotation.y=x<0?-.35:.35;world.add(b);box(2.9,.5,1.25,mat(0x233c49),0,.62,0,b);box(2.9,.84,.35,mat(0x1e4c55),0,1.1,-.5,b);for(const side of [-1,1])box(.3,.65,1.4,wood,side*1.39,.82,0,b);for(const pad of [-.85,0,.85])box(.72,.19,.85,softBlue,pad,.93,.13,b);}
for(const x of [-5,5]){cyl(.24,.3,.78,wood,x,.39,-4.2);cyl(.46,.46,.06,gold,x,.83,-4.2);ball(.4,.4,.38,olive,x,1.14,-4.2);ball(.27,.35,.28,olive,x,1.55,-4.2);}
// Handmade patterned wall medallion and textured panel lights.
for(let i=0;i<9;i++){let ang=i*Math.PI*2/9;const ornament=box(.34,.7,.09,i%2?softBlue:copper,Math.cos(ang)*1.2,3.8+Math.sin(ang)*1.2,-7.68);ornament.rotation.z=ang;}
for(const x of [-3.5,3.5]){let lamp=new T.SpotLight(x<0?0x67bfe0:0xffad70,18,11,.72,.7,2);lamp.position.set(x,4.9,-3);lamp.target.position.set(x,0,-2);world.add(lamp,lamp.target);}
// Coasters, playing cards and discreet chips on the central table.
for(let i=0;i<6;i++){const a=i*Math.PI/3;const x=Math.sin(a)*1.84,z=Math.cos(a)*1.84;let dish=cyl(.2,.2,.018,porcelain,x,1.563,z);let card=box(.16,.008,.24,mat(0xdce6ec),x*.67,1.571,z*.67);card.rotation.y=a;}

window.ftrYaw=()=>yaw;const actors=new Map();let state=null, mode='orbit', phase='', phaseTime=0, yaw=0,drag=false,px=0,clock=new T.Clock();const palette=[0xd1dbe3,0xc5d2df,0xdde2e8,0xc6dce4,0xd5d3df,0xc4d1de];const skins=[0xc98b64,0x87553d,0xe2b18a,0x9d694e,0xe5bd99,0xb67c59];
function actor(p,i,n){let g=new T.Group();world.add(g);let a=i*2*Math.PI/n;g.position.set(Math.sin(a)*3.25,0,Math.cos(a)*3.25);g.rotation.y=a+Math.PI;const cloth=mat(palette[i]),skin=mat(skins[i]),hair=mat([0x30221d,0x171419,0x4c3023,0x25201e,0x855735,0x211b1b][i]);box(.86,.14,.85,wood,0,.84,0,g);box(.88,1.35,.14,dark,0,1.36,-.46,g);for(let x of [-.32,.32])for(let z of [-.32,.32])box(.09,.82,.09,wood,x,.42,z,g);ball(.42,.53,.28,cloth,0,1.43,0,g);// OFPPT-inspired light-grey vocational workshop blouses for every participant, including bots.
box(.79,.91,.47,cloth,0,1.4,.10,g);box(.75,.47,.49,cloth,0,1.00,.11,g);
const lapel=mat(0xf6f8f9),seam=mat(0x9faeba),patchBlue=mat(0x277da8),patchGreen=mat(0x4a9c53);

box(.19,.09,.055,lapel,-.115,1.84,.36,g);


box(.19,.09,.055,lapel,.115,1.84,.36,g);

box(.025,.73,.015,seam,0,1.27,.372,g);
                      for(let y of [1.65,1.48,1.31,1.14]){
  ball(.018,.018,.012,dark,0,y,.393,g);
}
for(const x of [-.25,.25]){box(.24,.19,.02,lapel,x,1.14,.364,g);box(.21,.02,.023,seam,x,1.2,.38,g);}
box(.16,.055,.02,patchGreen,-.21,1.57,.376,g);box(.14,.055,.022,patchBlue,-.20,1.51,.379,g);
// The large blue/green work-school emblem on each character's back.
box(.5,.17,.025,patchGreen,0,1.62,-.198,g);box(.54,.15,.027,patchBlue,0,1.44,-.201,g);
for(let x of [-.21,.21]){ball(.19,.2,.43,dark,x,.98,.27,g);ball(.15,.4,.16,dark,x,.59,.55,g);ball(.18,.12,.29,dark,x,.17,.66,g);}cyl(.12,.15,.23,skin,0,1.94,0,g);let head=new T.Group();head.position.set(0,2.18,0);g.add(head);ball(.31,.38,.29,skin,0,0,0,head);ball(.32,.19,.3,hair,0,.22,-.035,head);for(let x of [-.29,.29])ball(.065,.11,.07,skin,x,0,0,head);for(let x of [-.11,.11]){ball(.075,.045,.035,mat(0xf5e8d9),x,.04,.265,head);ball(.029,.032,.018,dark,x,.04,.296,head);box(.12,.025,.035,hair,x,.12,.26,head);}ball(.065,.075,.07,skin,0,-.035,.285,head);let mouth=ball(.09,.018,.018,mat(0x713e36),0,-.15,.263,head);let arms=[];for(let x of [-1,1]){let arm=new T.Group();arm.position.set(x*.38,1.68,0);g.add(arm);let upper=ball(.15,.31,.15,cloth,x*.08,-.19,.04,arm);upper.rotation.z=x*.35;let fore=ball(.13,.13,.39,cloth,x*.1,-.37,.32,arm);ball(.13,.09,.16,skin,x*.1,-.37,.69,arm);
// Five individually shaped fingers on every resting hand: four ahead and a thumb to the side.
for(let f=0;f<4;f++){let finger=ball(.026,.027,.085,skin,x*.1+(f-1.5)*.049,-.38,.825,arm);finger.rotation.x=-.12;}
let thumb=ball(.035,.033,.065,skin,x*.1+x*.135,-.37,.72,arm);thumb.rotation.y=x*.7;
arms.push(arm);}let gestureGroup=new T.Group();gestureGroup.position.set(.48,1.74,.07);g.add(gestureGroup);const gestureSleeve=mat(palette[i]);const fingerSkin=mat(skins[i]);ball(.16,.29,.16,gestureSleeve,.0,.20,.0,gestureGroup);// Full hand: palm, four separate fingers and a thumb. Only the middle finger extends.
box(.27,.27,.11,fingerSkin,0,.48,.02,gestureGroup);
const knuckleXs=[-.105,-.036,.036,.105];
for(let f=0;f<4;f++){
 const knuckle=knuckleXs[f],root=new T.Group();root.position.set(knuckle,.61,.02);gestureGroup.add(root);
 const middle=f===2;
 if(middle){cyl(.026,.034,.29,fingerSkin,0,.145,0,root);ball(.028,.034,.028,fingerSkin,0,.29,0,root);}
 else {let seg=ball(.031,.075,.031,fingerSkin,0,.025,.065,root);seg.rotation.x=1.12;ball(.029,.035,.03,fingerSkin,0,-.015,.12,root);}
}
const thumbRoot=new T.Group();thumbRoot.position.set(-.165,.47,.055);thumbRoot.rotation.z=.92;gestureGroup.add(thumbRoot);
cyl(.034,.043,.13,fingerSkin,0,.065,0,thumbRoot);ball(.035,.035,.034,fingerSkin,0,.13,0,thumbRoot);
gestureGroup.visible=false;let cv=document.createElement('canvas');cv.width=512;cv.height=128;let ctx=cv.getContext('2d');ctx.fillStyle='#211b19';ctx.fillRect(0,0,512,128);ctx.strokeStyle='#b68a48';ctx.lineWidth=5;ctx.strokeRect(4,4,504,120);ctx.font='bold 46px sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff0d0';ctx.fillText(p.name.slice(0,20),256,80,470);let sprite=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),depthTest:true}));sprite.scale.set(1.4,.35,1);sprite.position.set(0,2.85,0);g.add(sprite);return {g,head,arms,mouth,a,gestureGroup,gestureYaw:0};}
function sync(s){state=s;stage.hidden=false;if(!s){phase='';mode='orbit';for(const o of actors.values())world.remove(o.g);actors.clear();return;}let key=s.players.map(p=>p.id).join();if(key!==[...actors.keys()].join()){for(let o of actors.values())world.remove(o.g);actors.clear();s.players.forEach((p,i)=>actors.set(p.id,actor(p,i,s.players.length)));}if(s.phase!==phase){phase=s.phase;phaseTime=performance.now();mode=phase==='lobby'||phase==='reveal'?'orbit':'first';yaw=0;}if(window.ftrLabel)document.getElementById('sceneLabel').textContent=window.ftrLabel(phase);}
window.addEventListener('ftr-state',e=>sync(e.detail));if(typeof s!=='undefined')sync(s);document.getElementById('viewSwitch').onclick=()=>{mode=mode==='orbit'?'first':'orbit';phaseTime=performance.now();};mount.addEventListener('pointerdown',e=>{drag=true;px=e.clientX;mount.setPointerCapture(e.pointerId);});mount.addEventListener('pointermove',e=>{if(drag){yaw=Math.max(-1.2,Math.min(1.2,yaw+(e.clientX-px)*.008));px=e.clientX;}});mount.addEventListener('pointerup',()=>drag=false);mount.addEventListener('pointercancel',()=>drag=false);
const target=new T.Vector3(),pos=new T.Vector3(),look=new T.Vector3(0,1.5,0);function frame(){requestAnimationFrame(frame);if(stage.hidden)return;let dt=Math.min(clock.getDelta(),.05),t=performance.now()/1000;let me=actors.get(state?.you);for(let [id,o] of actors){o.g.visible=!(mode==='first'&&id===state?.you&&performance.now()-phaseTime>1400);const ge=state?.gestures?.find(q=>q.id===id);o.gestureGroup.visible=!!(state?.gesturesEnabled&&ge&&ge.until>Date.now());if(o.gestureGroup.visible){o.gestureGroup.rotation.y=ge.yaw||0;o.gestureGroup.rotation.z=.1+Math.sin(t*8)*.035;}o.head.rotation.y=Math.sin(t*.65+o.a)*.16;o.head.rotation.x=Math.sin(t*.9+o.a)*.045;o.arms.forEach((a,i)=>a.rotation.x=Math.sin(t*1.1+o.a+i)*.035);}if(mode==='first'&&me){pos.set(Math.sin(me.a)*3.06,2.22,Math.cos(me.a)*3.06);target.set(pos.x-Math.sin(me.a+yaw)*5,1.85,pos.z-Math.cos(me.a+yaw)*5);}else{let a=t*.15+yaw;pos.set(Math.sin(a)*7.2,3.7,Math.cos(a)*7.2);target.set(0,1.55,0);}let k=1-Math.exp(-dt*2.4);camera.position.lerp(pos,k);look.lerp(target,k);camera.lookAt(look);let w=mount.clientWidth,h=mount.clientHeight;if(w&&h&&(renderer.domElement.width!==Math.floor(w*renderer.getPixelRatio())||renderer.domElement.height!==Math.floor(h*renderer.getPixelRatio()))){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}renderer.render(world,camera);}frame();
