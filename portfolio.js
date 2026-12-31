const select = selector => document.querySelector(selector)
const stage = select('.stage'), journey = select('#journey')
const intro = select('.skills'), scrollLink = select('.scroll')
const preference = matchMedia('(prefers-reduced-motion: reduce)')
const root = document.documentElement
const dialog = select('dialog')
const header = select('header')
const runForms = createForms()
let quiet=preference.matches
const moving = () => !document.hidden && !dialog.open && !quiet
if(!quiet && !window.scrollY && (!location.hash || location.hash==='#top')){
  stage.classList.add('enter')
  header.classList.add('appear')
}
setTimeout(()=>{
  stage.classList.remove('enter')
  header.classList.remove('appear')
},1700)
const clamp = n => Math.min(1, Math.max(0, n))
const portrait = select('.portrait'), opening = select('.opening')
const lines = document.querySelectorAll('.skills h2 span')
const glyphs = [...opening.querySelectorAll('h1 path')]
const original = glyphs.map(letter => letter.getAttribute('d'))
const upright = [
  "M30.0 0.0V714.0H223.7L481.2 268.3L736.3 714.0H930.0V0.0H767.6V479.4L545.0 100.0H416.2L192.4 479.4V0.0Z",
  "M149.0 0.0V524.9H275.1V0.0ZM212.5 596.7Q178.9 596.7 157.0 619.1Q135.0 641.5 135.0 675.9Q135.0 710.2 157.0 732.6Q178.9 755.0 212.5 755.0Q247.1 755.0 269.0 732.6Q291.0 710.2 291.0 675.9Q291.0 641.5 269.0 619.1Q247.1 596.7 212.5 596.7Z",
  "M283.4 0.0Q235.7 0.0 200.3 17.6Q164.8 35.3 145.0 76.4Q125.3 117.6 125.3 189.1V417.8H48.0V538.6H125.3L138.7 685.0H246.5V538.6H366.0V417.8H246.5V187.0Q246.5 150.7 260.0 136.8Q273.5 122.9 305.8 122.9H365.1V0.0Z",
  "M257.8 0.0Q191.6 0.0 148.5 21.3Q105.4 42.6 84.9 78.4Q64.5 114.2 64.5 157.8Q64.5 205.5 89.1 241.8Q113.8 278.2 163.7 298.9Q213.6 319.7 289.3 319.7H420.6Q420.6 358.1 410.1 383.5Q399.6 408.9 377.5 421.4Q355.5 433.8 318.7 433.8Q278.8 433.8 250.9 416.7Q223.1 399.6 216.8 364.3H79.2Q84.4 420.3 116.5 461.3Q148.5 502.3 201.6 525.2Q254.6 548.0 319.8 548.0Q394.4 548.0 449.0 523.1Q503.6 498.2 533.0 451.5Q562.5 404.8 562.5 336.3V12.5H442.7L426.9 92.4Q415.4 71.6 399.6 55.0Q383.8 38.4 362.8 25.9Q341.8 13.5 315.6 6.7Q289.3 0.0 257.8 0.0ZM291.4 107.9Q318.7 107.9 340.2 117.8Q361.8 127.7 377.5 144.8Q393.3 161.9 402.2 184.2Q411.2 206.5 414.3 232.5V233.5H306.1Q273.5 233.5 253.0 225.7Q232.6 218.0 223.1 203.4Q213.6 188.9 213.6 170.2Q213.6 149.5 223.1 136.0Q232.6 122.5 250.4 115.2Q268.3 107.9 291.4 107.9Z",
  "M69.0 0.0V535.3H236.6L254.8 436.5Q279.9 471.5 318.3 496.0Q356.8 520.4 406.3 534.2Q455.9 548.0 516.0 548.0V396.1H451.7Q409.8 396.1 374.2 388.7Q338.6 381.3 312.1 364.8Q285.5 348.3 271.5 319.7Q257.6 291.0 257.6 247.4V0.0Z"
]
// Square, stepped display letters on the same baseline.
const pixel = [
  'M30 0V720H240V610H345V500H425V390H535V500H615V610H720V720H930V0H720V410H615V295H535V180H425V295H345V410H240V0Z',
  'M135 0V530H295V0ZM135 600V755H295V600Z',
  'M117 700H277V530H375V390H277V135H375V0H185V70H117V390H40V530H117Z',
  'M55 70V270H135V335H395V410H90V540H480V475H550V0H130V70ZM210 130H395V212H210Z',
  'M70 0V530H220V445H300V530H510V375H322V300H230V0Z'
]
const faces = [original, upright, pixel]
let swapTimer, face=1, index=0, frozen=false
const outgoing=new Set()
function swap(){
  if(!moving() || frozen) return
  const letter=glyphs[index]
  if(!quiet && letter.animate){
    const previous=letter.cloneNode(false)
    previous.removeAttribute('id')
    letter.before(previous)
    outgoing.add(previous)
    const exit=previous.animate([
      {transform:'none',opacity:1},
      {transform:'translateY(26%) scale(.86,.65) skewX(-9deg)',opacity:0}
    ],{duration:245,easing:'cubic-bezier(.45,0,.8,.5)',fill:'forwards'})
    exit.onfinish=()=>{previous.remove();outgoing.delete(previous)}
  }
  letter.setAttribute('d',faces[face][index])
  if(!quiet && letter.animate){
    letter.animate([
      {transform:'translateY(-29%) scale(.84,.62) skewX(9deg)',opacity:0},
      {transform:'translateY(4%) scale(1.02,1.07)',opacity:1,offset:.7},
      {transform:'none',opacity:1}
    ],{duration:420,delay:65,easing:'cubic-bezier(.22,.74,.27,1)',fill:'backwards'})
  }
  if(++index===glyphs.length){
    index=0
    face=(face+1)%faces.length
  }
  swapTimer=setTimeout(swap,index?235:3300)
}
function pauseLetters(){
  clearTimeout(swapTimer)
  opening.classList.remove('playing')
  for(const node of outgoing) node.remove()
  outgoing.clear()
  for(const letter of glyphs) letter.getAnimations?.().forEach(a=>a.cancel())
}
function resumeLetters(){
  clearTimeout(swapTimer)
  if(moving() && !frozen) swapTimer=setTimeout(swap,index?650:2700)
}
function animateScene(){
  root.classList.toggle('still',quiet)
  root.classList.toggle('motion-on',!quiet)
  if(!moving()){
    pauseLetters()
    stage.classList.remove('enter')
    header.classList.remove('appear')
  }
  else resumeLetters()
  runForms(moving())
  refresh()
}
preference.addEventListener?.('change',()=>{quiet=preference.matches;animateScene()})
document.addEventListener('visibilitychange',animateScene)


const title=opening.querySelector('h1')
const canvas=document.createElement('canvas')
canvas.setAttribute('aria-hidden','true')
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
opening.append(canvas)
const ctx=canvas.getContext('2d')
let grains=[], frameWidth=0, frameHeight=0
function sampleLetters(w,h){
  frameWidth=w
  frameHeight=h
  const ratio=Math.min(devicePixelRatio||1,2,2000/w)
  canvas.width=Math.round(w*ratio)
  canvas.height=Math.round(h*ratio)
  ctx.setTransform(ratio,0,0,ratio,0,0)
  const rect=stage.getBoundingClientRect()
  const box=title.getBoundingClientRect()
  const left=box.left-rect.left-8, top=box.top-rect.top-8
  const step=Math.max(1.36,box.width/485)
  const mask=document.createElement('canvas')
  const cols=mask.width=Math.ceil((box.width+16)/step)
  const rows=mask.height=Math.ceil((box.height+16)/step)
  const ink=mask.getContext('2d')
  ink.lineJoin='round'
  ink.lineWidth=29
  for(const letter of glyphs){
    const m=letter.getScreenCTM()
    ink.setTransform(m.a/step,m.b/step,m.c/step,m.d/step,(m.e-rect.left-left)/step,(m.f-rect.top-top)/step)
    const outline=new Path2D(letter.getAttribute('d'))
    ink.fill(outline,'evenodd')
    ink.stroke(outline)
  }
  const data=ink.getImageData(0,0,cols,rows).data
  particles=[]
  let seed=751
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  grains=Array.from({length:12},()=>[])
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const coverage=data[4*(y*cols+x)+3]/255
    if(coverage<.14)continue
    const u=x/cols,v=y/rows
    const start=.22*(1-v)+.07*u+.045*Math.sin(32*u+v*6)+rand()*.12
    const wind=rand()-.36
    particles.push({
      x:left+(x+.5)*step,y:top+(y+.5)*step,
      start:Math.max(0,start),life:.38+rand()*.19,
      dx:wind*w*.36,dy:-(.1+.38*rand())*h,
      phase:rand()*6.28,swirl:(rand()+.3)*Math.min(w,h)*.055,
      size:step*1.18,alpha:coverage,shrink:.45+.55*rand()
    })
  }
}
let particles=[]
function scatter(progress,w,h){
  const t=clamp(progress/.69)
  if(!ctx || quiet || typeof Path2D==='undefined'){
    title.style.opacity=1-clamp(progress*2.25)
    canvas.hidden=true
    return
  }
  canvas.hidden=t===0||t===1
  if(canvas.hidden){
    title.style.opacity=t===0?1:0
    return
  }
  if(w!==frameWidth||h!==frameHeight)sampleLetters(w,h)
  const blend=clamp(t*12)
  title.style.opacity=1-blend
  canvas.style.opacity=blend
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle='#fafafa'
  for(const bin of grains)bin.length=0
  for(const g of particles){
    const f=clamp((t-g.start)/g.life)
    if(f===1)continue
    const size=g.size*(1-g.shrink*f)
    const drift=f*f
    const swirl=Math.sin(f*6+g.phase)*g.swirl*f
    g.px=g.x+g.dx*drift+swirl-size/2
    g.py=g.y+g.dy*f*(.34+.66*f)+swirl*.52-size/2
    g.s=size
    const level=Math.round(g.alpha*(1-f*f)*12)
    if(level)grains[level-1].push(g)
  }
  grains.forEach((bin,i)=>{
    ctx.globalAlpha=(i+1)/12
    for(const g of bin)ctx.fillRect(g.px,g.py,g.s,g.s)
  })
}
let pending=false, current=null
function update(){
  pending=false
  const width=stage.clientWidth, height=stage.clientHeight
  const scroll=Math.max(0,-journey.getBoundingClientRect().top)
  const beyond=scroll>=journey.offsetHeight
  stage.classList.toggle('offstage',beyond)
  header.classList.toggle('floating',scroll>height*.9)
  const target=clamp(scroll/Math.max(height*.62,1))
  if(current===null || quiet || scroll>height || Math.abs(target-current)<.002)current=target
  else current+=(target-current)*.22
  const p=current
  if(p!==target)refresh()
  if(p>0 && !frozen){
    frozen=true
    pauseLetters()
    stage.classList.remove('enter')
    frameWidth=0
  }else if(p===0 && frozen){
    frozen=false
    resumeLetters()
  }
  scatter(p,width,height)
  const narrow = width <= height
  const phone = narrow && width <= 550
  const x = width * (phone ? .245 : narrow ? .27 : .255) * p
  const y = -height * (phone ? .07 : narrow ? .07 : .105) * p
  const scale = 1 + (phone ? -.235 : narrow ? -.37 : .10) * p
  portrait.style.transform = 'translate(-50%, -50%) translate3d('+x+'px,'+y+'px,0) scale('+scale+')'
  const fade = clamp(1-p*2.25)
  const reveal = clamp((p-.42)/.4)
  stage.style.setProperty('--p',p)
  stage.style.setProperty('--fade',fade)
  stage.style.setProperty('--show',reveal)
  lines.forEach((line,i)=>{
    const fraction = quiet ? 1 : clamp((p-.13-i*.055)/.63)
    const offset = -width*.65*(1-fraction)**2
    line.style.transform = 'translate3d('+offset+'px,0,0)'
  })
  intro.inert = p < .63
  intro.setAttribute('aria-hidden',String(intro.inert))
  scrollLink.inert = fade < .2
}
function refresh(){
  if(!pending){pending=true;requestAnimationFrame(update)}
}
window.addEventListener('scroll',refresh,{passive:true})
window.addEventListener('resize',refresh)
window.addEventListener('pageshow',refresh)
update()
animateScene()
for(const link of document.querySelectorAll('a[href^="#"]')){
  link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    history.pushState(null,'',link.hash)
    const destination=select(link.hash)
    destination.focus({preventScroll:true})
    destination.scrollIntoView({behavior:quiet?'instant':'smooth'})
  })
}
const dust = select('#dust')
for(let i=0;i<134;i++){
  const star=document.createElementNS('http://www.w3.org/2000/svg','circle')
  star.setAttribute('cx',((i*47.37+.8)%100)+'%')
  star.setAttribute('cy',((i*i*7.13+3.24)%79)+'%')
  star.setAttribute('r',.5+(i%5)*.22)
  star.setAttribute('opacity',.28+(i%4)*.16)
  dust.append(star)
}

// Project viewer
const preview=select('.preview'),zoom=select('.zoom'),story=select('#story')
let options=[], active=0, swipe=null
function resetZoom(){
  preview.classList.remove('zoomed','symbol')
  preview.style.removeProperty('--x')
  preview.style.removeProperty('--y')
  zoom.hidden=false
  zoom.textContent='Zoom in'
  zoom.setAttribute('aria-pressed','false')
}
function showVariant(index,focus=false){
  if(!options.length)return
  const next=(index+options.length)%options.length
  resetZoom()
  options[active].setAttribute('aria-pressed','false')
  active=next
  const choice=options[active]
  choice.setAttribute('aria-pressed','true')
  if(focus)choice.focus({preventScroll:true})
  preview.classList.toggle('dark',active===1)
  preview.classList.toggle('symbol',active===2)
  zoom.hidden=active===2
  if(!quiet && preview.firstElementChild.animate)preview.firstElementChild.animate([
    {opacity:.45},
    {opacity:1}
  ],{duration:360,easing:'cubic-bezier(.2,.78,.23,1)'})
}
for(const button of document.querySelectorAll('.cover')){
  button.addEventListener('click',()=>{
    const article=button.closest('article')
    resetZoom()
    preview.className='preview '+(button.classList.contains('spina')?'spina':'tkns')
    preview.replaceChildren(button.querySelector('img').cloneNode())
    select('#project').textContent=article.querySelector('h3').textContent
    story.replaceChildren(article.querySelector('template').content.cloneNode(true))
    options=[...story.querySelectorAll('.options button')]
    active=0
    swipe=null
    zoom.hidden=!options.length
    options.forEach((option,i)=>option.addEventListener('click',()=>showVariant(i)))
    dialog.showModal()
    dialog.scrollTop=0
    animateScene()
  })
}
select('.close').onclick=()=>dialog.close()
dialog.addEventListener('close',animateScene)
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
dialog.addEventListener('keydown',e=>{
  if(options.length && (e.key==='ArrowLeft'||e.key==='ArrowRight')){
    e.preventDefault()
    showVariant(active+(e.key==='ArrowLeft'?-1:1),true)
  }
})
zoom.onclick=()=>{
  if(preview.classList.contains('zoomed'))return resetZoom()
  preview.firstElementChild.getAnimations?.().forEach(a=>a.finish())
  preview.classList.add('zoomed')
  zoom.textContent='Zoom out'
  zoom.setAttribute('aria-pressed','true')
}
function pan(e){
  if(!preview.classList.contains('zoomed'))return
  const box=preview.getBoundingClientRect()
  preview.style.setProperty('--x',100*clamp((e.clientX-box.left)/box.width)+'%')
  preview.style.setProperty('--y',100*clamp((e.clientY-box.top)/box.height)+'%')
}
preview.onpointermove=pan
preview.onpointerdown=e=>{
  if(!e.isPrimary)return
  preview.setPointerCapture(e.pointerId)
  if(preview.classList.contains('zoomed'))pan(e)
  else if(options.length)swipe={x:e.clientX,y:e.clientY}
}
preview.onpointerup=e=>{
  if(swipe && e.isPrimary){
    const distance=e.clientX-swipe.x
    if(Math.abs(distance)>Math.max(38,Math.abs(swipe.y-e.clientY)))showVariant(active+(distance<0?1:-1))
    swipe=null
  }
}
preview.onpointercancel=()=>{swipe=null}

for(const button of document.querySelectorAll('.contact button')){
  const value=button.parentElement.querySelector('div > *')
  const message=button.querySelector('span'),label=message.textContent
  let timer
  button.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(value.textContent)
      message.textContent='Copied!'
      button.classList.add('copied')
    }catch{
      window.getSelection().selectAllChildren(value)
      message.textContent='Text selected'
    }
    clearTimeout(timer)
    timer=setTimeout(()=>{
      message.textContent=label
      button.classList.remove('copied')
    },2100)
  }
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      if(!quiet)entry.target.classList.add('in-view')
      observer.unobserve(entry.target)
    }
  }, {threshold:.1})
  document.querySelectorAll('[data-reveal]').forEach(item => observer.observe(item))
}
