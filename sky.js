const canvas=document.querySelector('body > canvas'),ctx=canvas.getContext('2d')
const flight=document.querySelector('.flight')
const sprite=flight.querySelector('canvas').getContext('2d')
const ink={
  k:'#4b2534',b:'#8b3e2d',t:'#c36a40',s:'#f49a60',p:'#ffcb8d',
  r:'#ab2831',o:'#ef5019',a:'#ff9127',g:'#e5a137',y:'#ffdf69',w:'#fff4d0',
  d:'#202a43',m:'#445674',h:'#8496b0',l:'#c4d5e1',c:'#64cde8'
}
function stamp(x,y,rows){
  rows.forEach((row,j)=>{
    for(let i=0;i<row.length;i++){
      const colour=ink[row[i]]
      if(colour){sprite.fillStyle=colour;sprite.fillRect(x+i,y+j,1,1)}
    }
  })
}
let pass=0
function drawFlight(){
  sprite.clearRect(0,0,48,26)
  if(pass===2)return drawHanuman()
  const y=pass===0?4:1
  stamp(1,y+9,Math.sin(phase*13)>0
    ?['....oaay','oaaaywww','....oaay']
    :['......oy','...oayww','......oy'])
  stamp(6,y,[
    '...dddd','...mhhmd','....maahd','....mmmmmd',
    '.....mhhmmd..............ddddd',
    '.....mhhhmmd...........ddlcchmd',
    '......mhhhmmdddddddddddlcchmmddd',
    '..ddddhlllllllllllllllllllllllllhh',
    '...mmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmmd',
    '...ddmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmddd',
    '...ddmmmmmmhhhhhhhhhhhhhhmmmmmmddddd',
    '..ddddddddmhhhhhhhhhhhhmdddddd',
    '.........mhhhhhhhhhmmdd',
    '........mhhhhhhmmddd',
    '.......mhhmmddd',
    '......mhmmdd',
    '.....mmd'
  ])
}
sprite.canvas.addEventListener('animationiteration',()=>{
  pass=(pass+1)%3
  flight.classList.toggle('easter-egg',pass===2)
  drawFlight()
})
function drawHanuman(){
  const bob=Math.round(1.5*Math.sin(phase*1.7))
  sprite.save()
  sprite.translate(0,bob)
  const halo=sprite.createRadialGradient(31,9,3,31,9,10)
  halo.addColorStop(0,night?'#ffd67299':'#fff4a6ad')
  halo.addColorStop(1,'#ffcf6e00')
  sprite.fillStyle=halo
  sprite.fillRect(21,0,20,19)
  // Curled tail, trailing feet and saffron dhoti.
  stamp(1,4,[
    '..bbbb','.btssbb','bt....bb','bb..b..b','.bbb...b','.......bt',
    '........bt','.........bt','..........bbbbbb','............ttttbb'
  ])
  stamp(3,11,[
    '...kk....rroo','..bssgybroaaar','...bstttoaaaoorg',
    '.....bbrrooorrgy','.......kooaorgg','..bggtttorrrrk',
    '.bstttbbbbbkk','bskb','bk'
  ])
  // Scarf ripples behind the shoulders.
  for(let i=0;i<17;i++){
    const wave=Math.round(Math.sin(i*.55-phase*4)*i/10)
    stamp(27-i,10-Math.floor(i/5)+wave,i<14?['a','o','r']:['o'])
  }
  stamp(18,10,[
    '......brrrrr','...bbtroooybb','..bssstorgysst','gytsssttgytstb',
    'gyttttbgysttb','ggbbbbbyttbb','.bkk..bbbk'
  ])
  // Forward hand and gold cuff.
  stamp(32,7,[
    '..........bppb','........gyssssb','.....bstgysssb',
    '...bstssgybbb','bstssttbb','tttbbb','bbb'
  ])
  // Golden gada and the hand around its handle.
  for(let i=0;i<15;i++)stamp(14+i,19-Math.floor(i/3),['y','b'])
  stamp(10,17,['..ggg','.gywyg','gyyyggg','gygyggb','.ggggb','..bbb'])
  stamp(22,13,['....bssst','...gysstb','bspgytbb','bssbbb','.bb'])
  // Crown, tilak, earring and face in profile.
  stamp(26,1,[
    '.....g','....gyg','...gyyyg','..gygwygg','.gyygrygyg',
    '.bggyyyyyb','kkkbtsswrs','kkbppbsksb','kkbpttsspppb',
    '.kbybtsppppb','..kygttbbb','...rrbbppb','....orbbb'
  ])
  sprite.restore()
}
let phase=0
const theme=document.getElementById('theme')
// IST is UTC+05:30 year-round. Manual choices expire at the next sunrise or sunset.
function sceneSchedule(now){
  const hour=3600000
  const elapsed=(now+5.5*hour)%(24*hour)
  const next=elapsed<6*hour?6:elapsed<19*hour?19:30
  return {night:next!==19,until:now-elapsed+next*hour}
}
let schedule=sceneSchedule(Date.now()),night=schedule.night,sceneTimer
try{
  if(Number(localStorage.getItem('hqSceneUntil'))===schedule.until)
    night=localStorage.getItem('scene')==='night'
}catch{}
function checkScene(){
  clearTimeout(sceneTimer)
  const now=Date.now()
  if(now>=schedule.until){
    schedule=sceneSchedule(now)
    night=schedule.night
    syncTheme()
    draw()
  }
  sceneTimer=setTimeout(checkScene,schedule.until-now)
}
function syncTheme(){
  document.body.classList.toggle('night',night)
  theme.textContent=night?'☀ Day':'☾ Night'
  theme.setAttribute('aria-label',night?'Switch to day':'Switch to night')
}
theme.onclick=()=>{
  checkScene()
  night=!night
  syncTheme()
  draw()
  try{
    localStorage.setItem('scene',night?'night':'day')
    localStorage.setItem('hqSceneUntil',schedule.until)
  }catch{}
}
syncTheme()
const moonlight={
  '#fff2c1':'#fff9de','#ffd5ae':'#626495','#ecaaba':'#424976','#ffe0bd':'#797cab',
  '#cd8491':'#515484','#a57188':'#393e69','#765e7d':'#292e54','#625777':'#202943',
  '#343550':'#10182e','#d19587':'#686788','#987284':'#434868','#443e60':'#161830',
  '#edacaa':'#888cca','#b68ba6':'#545f9b','#79769e':'#354574','#ffe0aa':'#f2f2ff',
  '#edabb0':'#a3b9f6','#d2aec6':'#8395da','#fff0bf':'#b19381','#ff7444':'#c75e50',
  '#db5035':'#883d4b','#393950':'#111933','#494362':'#1b1d36','#ffc445':'#ffdf80'
}
function draw(){
drawFlight()
const w=canvas.width=Math.ceil(innerWidth/3),h=canvas.height=Math.ceil(document.body.offsetHeight/3)
let seed=32
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,a,b,c){ctx.fillStyle=night&&typeof c==='string'?moonlight[c]||c:c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
let sky=ctx.createLinearGradient(0,0,0,h*.85)
sky.addColorStop(0,night?'#0e1531':'#aaa6d8')
sky.addColorStop(.42,night?'#252e58':'#efacbc')
sky.addColorStop(.75,night?'#454579':'#ffc49f')
sky.addColorStop(1,night?'#96759c':'#ffdfaa')
box(0,0,w,h,sky)
if(night){
  const terrainSeed=seed
  for(let i=0;i<w*.42;i++){
    const x=rand()*w,y=rand()*h*.68
    ctx.globalAlpha=.55+.33*Math.sin(i*47+phase*1.4)
    box(x,y,1,1,'#fff7db')
    if(i%17===0){box(x-1,y,3,1,'#ccd9ff');box(x,y-1,1,3,'#ccd9ff')}
  }
  ctx.globalAlpha=1
  seed=terrainSeed
}
const compact=innerWidth<=850
const sx=Math.round(w*(night ? .11 : .17))
const sy=Math.round(h*(night ? (compact ? .15 : .47) : .64))
const radius=Math.round(Math.min(w*.084,h*.077)*(night ? .74 : 1))
const glow=ctx.createRadialGradient(sx,sy,radius,sx,sy,radius*3)
glow.addColorStop(0,night?'#b3ceff66':'#ffdf91aa')
glow.addColorStop(1,night?'#b3ceff00':'#ffdf9100')
box(0,0,w,h,glow)
for(let dy=-radius;dy<=radius;dy++){
  const span=Math.floor(Math.sqrt(radius*radius-dy*dy))
  box(sx-span,sy+dy,span*2+1,1,'#fff2c1')
}
function cloud(x,y,r){
x+=Math.sin(phase*.18+y)*w*.025
for(let i=-r;i<r;i++){
let f=i/r,t=Math.floor(Math.max(0,1-f*f)*r*(.25+.09*Math.sin(10*f)+.05*Math.cos(18*f))/2)*2
box(x+i,y-t,1,t+2,'#ffd5ae')
if(t>2)box(x+i,y-t,1,t-2,'#ecaaba')
}
box(x-r-4,y+4,r,1,'#ffe0bd')
}
cloud(w*.05,h*.35,w*.14);cloud(w*.92,h*.25,w*.095);cloud(w*.69,h*.12,w*.05);cloud(w*.25,h*.16,w*.055)
cloud(w*.98,h*.57,w*.16);cloud(w*.055,h*.65,w*.085)
if(!night)for(let i=0;i<4;i++){
let x=(w*.81+i*7+phase*4)%(w+36)-18,y=h*.195+Math.sin(i*4+phase)*4
let wing=y+1-Math.round(Math.cos(phase*4+i))
box(x,wing,1,1,'#514767');box(x+1,y+1,1,1,'#514767');box(x+2,wing,1,1,'#514767')
}
function pine(x,y,t,c){
box(x,y-t,1,t,c)
for(let j=0;j<t*.85;j++){let b=Math.floor(j*.22+Math.sin(j*1.2)*.8);box(x-b,y-t+j,b*2+1,1,c)}
}
for(let layer=0;layer<5;layer++){
let noise=0
for(let x=0;x<w;x++){
let f=x/w,edge=Math.pow(Math.abs(f*2-1),2)
noise=noise*.94+rand()-.5
let y=h*([.77,.82,.865,.91,.96][layer]-edge*[.19,.16,.12,.09,.055][layer]+.022*Math.sin(f*12+layer*2)+.015*Math.cos(f*7+layer))+noise
if(layer<2)y+=Math.sin(f*36)*4+Math.sin(f*82)*2
let c=['#cd8491','#a57188','#765e7d','#625777','#343550'][layer]
box(x,y,1,h,c)
if(layer===2||layer===4)if(rand()<.25)pine(x,y+2,4+rand()*(edge*22+6),c)
if(layer===3){box(x,y,1,2,'#d19587');if(rand()<.3)box(x,y+rand()*8,2,1,'#987284')}
}}
// Widen the bends and reflections toward the foreground.
const source=Math.round(h*.865)
for(let row=source;row<h;row++){
  const t=(row-source)/(h-source)
  const center=w*(.5+.085*Math.sin(t*6-.6))
  const width=Math.round(1+w*(.035*t+.105*t*t))
  const left=Math.round(center-width)
  box(left-2,row,width*2+4,1,'#443e60')
  box(left,row,width*2,1,t<.24?'#edacaa':t<.59?'#b68ba6':'#79769e')
  const shine=Math.round(center-width*(.28+rand()*.48+.16*Math.sin(row+phase*2)))
  if(rand()<.75)box(shine,row,1+rand()*width*.55,1,t<.6?'#ffe0aa':'#edabb0')
  if(rand()<.5)box(center+rand()*width*.6,row,1+width*.22,1,'#d2aec6')
}
let a=Math.round(w*.85),b=Math.round(h*.855)
for(let j=0;j<16;j++)box(a-16-j,b+j,33+j*2,1,'#625777');box(a-14,b-1,28,2,'#d19587')
box(a-9,b-11,18,11,'#fff0bf');box(a+4,b-16,3,9,'#754e47')
for(let j=0;j<12;j++){box(a-j,b-20+j,2*j+1,2,'#873e39');box(a-j,b-20+j,j+1,1,'#ff7444');box(a+1,b-20+j,j,1,'#db5035')}
box(a-2,b-6,4,6,'#554053')
for(let dx of [-7,4]){box(a+dx,b-6,3,4,'#755548');box(a+dx,b-6,2,3,'#ffc445')}
box(a,b-30,1,11,'#524654')
for(let i=1;i<=7;i++)box(a+i,b-30+Math.sin(i*.8-phase*4)*i/7,1,4,'#ed533b')
// Small brass trishul beside the entrance.
const tx=a-12,brass='#efb770'
box(tx,b-15,1,14,brass)
for(const side of [-1,1]){
  box(tx+side*2,b-14,1,4,brass)
  box(tx+side,b-10,1,1,brass)
}
box(tx-1,b-2,3,1,'#65465b')
pine(a-19,b,20,'#393950');pine(a+14,b,14,'#494362')
}
const motion=document.getElementById('motion')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches,timer
function updateMotion(){
  clearInterval(timer)
  flight.classList.toggle('moving',!paused&&!document.hidden)
  motion.textContent=paused?'Play scenery':'Pause scenery'
  if(!paused&&!document.hidden)timer=setInterval(()=>{phase+=.16;draw()},160)
}
motion.onclick=()=>{paused=!paused;updateMotion()}
const wallpaper=document.getElementById('wallpaper')
const restoreHQ=document.getElementById('restore-hq')
let previousScroll=0
function setWallpaper(active){
  if(active) previousScroll=window.scrollY
  document.body.classList.toggle('wallpaper',active)
  restoreHQ.hidden=!active
  draw()
  window.scrollTo(0,active?0:previousScroll)
  const control=active?restoreHQ:wallpaper
  control.focus({preventScroll:true,focusVisible:false})
}
wallpaper.onclick=()=>setWallpaper(true)
restoreHQ.onclick=()=>setWallpaper(false)
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!restoreHQ.hidden)setWallpaper(false)
})
reduced.addEventListener('change',()=>{paused=reduced.matches;updateMotion()})
document.addEventListener('visibilitychange',updateMotion)
document.addEventListener('visibilitychange',checkScene)
window.addEventListener('pageshow',checkScene)
checkScene()
draw();updateMotion();addEventListener('resize',draw)
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})+' IST'}
clock();setInterval(clock,10000)
