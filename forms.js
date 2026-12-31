// Parametric wireframes. Precompute the geometry, then only rotate and
// project the visible meshes. No WebGL or external assets required.
function createForms() {
  const tau = Math.PI * 2, { sin, cos } = Math

  function mesh(selector, size, detail) {
    const canvas = document.querySelector(selector)
    const ctx = canvas.getContext('2d')
    const points = [], faces = []
    function grid(rows,cols,point) {
      for(let i=0;i<=rows;i++) for(let j=0;j<=cols;j++){
        const id = points.length
        const [x,y,z] = point(i/rows,j/cols)
        points.push({x,y,z,u:0,v:0,d:0})
        if(i && j) faces.push({a:points[id-cols-2],b:points[id-1],c:points[id],d:points[id-cols-1],depth:0})
      }
    }
    function draw(rx,ry,rz) {
      if(!ctx)return
      const width = canvas.clientWidth
      if(!width) return
      const res = Math.min(detail ? 1050 : 480,Math.round(width * Math.max(1.5,devicePixelRatio||1)))
      if(canvas.width!==res) canvas.width=canvas.height=res
      ctx.setTransform(1,0,0,1,0,0)
      ctx.clearRect(0,0,res,res)
      const cx=cos(rx),sx=sin(rx),cy=cos(ry),sy=sin(ry),cz=cos(rz),sz=sin(rz)
      for (const p of points) {
        const y=p.y*cx-p.z*sx,z=p.z*cx+p.y*sx
        const x=p.x*cy+z*sy
        p.d=z*cy-p.x*sy
        const k=res*size/(1-p.d*size*.27)
        p.u=res*.5+(x*cz-y*sz)*k
        p.v=res*.5+(x*sz+y*cz)*k
      }
      // Draw front quads back-to-front to occlude the far side of each loop.
      const front=[]
      for(const face of faces){
        const {a,b,c,d}=face
        if((b.u-a.u)*(d.v-a.v)-(b.v-a.v)*(d.u-a.u)<=0)continue
        face.depth=(a.d+b.d+c.d+d.d)*size*.25
        front.push(face)
      }
      front.sort((p,q)=>p.depth-q.depth)
      ctx.lineJoin='round'
      ctx.fillStyle=detail?'#050505':'#000'
      ctx.lineWidth=Math.max(res/365,res/width*(detail ? .93 : .88))
      for (const f of front) {
        const {a,b,c,d}=f
        ctx.beginPath()
        ctx.moveTo(a.u,a.v)
        ctx.lineTo(b.u,b.v)
        ctx.lineTo(c.u,c.v)
        ctx.lineTo(d.u,d.v)
        ctx.closePath()
        ctx.fill()
        const light = Math.round(Math.min(255, (detail ? 166 : 188) + f.depth*205))
        ctx.strokeStyle='rgb('+light+','+light+','+light+')'
        ctx.stroke()
      }
    }
    return {canvas,grid,draw}
  }
  const ring=mesh('.torus canvas',.335)
  ring.grid(32,14,(u,v)=>{
    const radius=1+.36*cos(tau*v)
    return [radius*cos(tau*u),radius*sin(tau*u),.36*sin(tau*v)]
  })
  const box=mesh('.cube canvas',.28)
  for(const sign of [-1,1])for(let axis=0;axis<3;axis++){
    box.grid(5,5,(u,v)=>{
      const p=[sign*(2*u-1),2*v-1,sign]
      return [...p.slice(axis),...p.slice(0,axis)]
    })
  }

  let time=0, prev=0, raf=0, playing=false, dirty=true
  let mouseX=0, mouseY=0, x=0, y=0
  const stage=document.querySelector('.stage')
  const inView=new Set()
  function schedule(){
    if(!raf && !document.hidden && inView.size)raf=requestAnimationFrame(frame)
  }
  function frame(now) {
    raf=0
    const dt=prev ? Math.min(50,now-prev) : 34
    if(dt<30 && !dirty){schedule();return}
    prev=now
    if(playing)time+=dt*.001
    if(inView.has(stage)){
      x+=((playing?mouseX:0)-x)*.14
      y+=((playing?mouseY:0)-y)*.14
      if(!playing) x=y=0
      const mx=x.toFixed(4), my=y.toFixed(4)
      if(stage.style.getPropertyValue('--mx')!==mx)stage.style.setProperty('--mx',mx)
      if(stage.style.getPropertyValue('--my')!==my)stage.style.setProperty('--my',my)
      if(stage.style.getPropertyValue('--fade')!=='0'){
        ring.draw(.85+.16*sin(time*.56)+y*.2,.14*cos(time*.4)+x*.23,-.57+.16*sin(time*.41))
        box.draw(-.45+.19*sin(time*.51)+y*.33,.58+time*.18+x*.3,.25+.16*cos(time*.49))
      }
    }

    dirty=false
    if(playing)schedule()
  }
  function invalidate(){dirty=true;schedule()}
  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries){
        const el=entry.target
        if(entry.isIntersecting)inView.add(el)
        else inView.delete(el)
      }
      invalidate()
    })
    observer.observe(stage)
  }else{
    inView.add(stage)
  }
  window.addEventListener('resize',invalidate)
  stage.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!playing)return
    mouseX=e.clientX/window.innerWidth*2-1
    mouseY=e.clientY/window.innerHeight*2-1
  },{passive:true})
  stage.addEventListener('pointerleave',()=>{mouseX=mouseY=0})

  return active=>{
    playing=active
    invalidate()
  }
}
