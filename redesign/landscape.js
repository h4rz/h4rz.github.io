// Draw on a low-resolution grid so the skyline stays crisp at every width.
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const themeButton = document.querySelector('#theme')
function showTheme(theme) {
  setTheme(theme)
  themeButton.setAttribute('aria-pressed', theme === 'dark')
  themeButton.title = theme === 'dark' ? 'Switch to daytime' : 'Switch to sunset'
  paint()
}
themeButton.onclick = () => {
  preferredTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  showTheme(preferredTheme)
  try { localStorage.setItem('theme', preferredTheme) } catch {}
}
systemDark.onchange = event => {
  if (!preferredTheme) showTheme(event.matches ? 'dark' : 'light')
}
themeButton.hidden = false
showTheme(document.documentElement.dataset.theme)

function paint() {
  const day = document.documentElement.dataset.theme === 'light'
  const mountains = day ? ['#82c6bd','#4caa97','#247b72'] : ['#e47f81','#a05c85','#584371']
  const mobile = canvas.clientWidth <= 680
  const h = canvas.height = mobile ? 246 : 200
  const w = canvas.width = Math.round(canvas.clientWidth * h / canvas.clientHeight)
  const horizon = h - 54
  const sun = Math.round(w * (mobile ? .38 : w < 245 ? .79 : .72))
  const desk = Math.round(w * (mobile ? .74 : .815))
  let seed = 89
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  function rect(x,y,width,height,color) {
    ctx.fillStyle = color
    ctx.fillRect(Math.floor(x),Math.floor(y),Math.floor(width),Math.floor(height))
  }
  function disk(x,y,r,color) {
    for(let i=-r;i<=r;i++){
      const dx = Math.round(Math.sqrt(r*r-i*i))
      rect(x-dx,y+i,2*dx+1,1,color)
    }
  }
  const sky = ctx.createLinearGradient(0,0,0,horizon)
  sky.addColorStop(0,day?'#86ceff':'#fff1d5')
  sky.addColorStop(.48,day?'#baeaff':'#ffddb5')
  sky.addColorStop(1,day?'#fff6ce':'#ff907b')
  rect(0,0,w,horizon,sky)
  const sy = horizon - (mobile ? 32 : 48)
  disk(sun,sy,mobile ? 19 : 26,day?'#ffdf78':'#fff7cf')
  if(day){
    // Stepped banks of clouds above the distant ridges.
    for(const [left,top,size] of [[.53,65,7],[.85,76,11],[.21,26,6],[.64,27,5],[-.03,40,8]]){
      const x=w*left, y=horizon-(mobile?top*.58:top)
      rect(x-size,y,size*7,2,'#f8fcff')
      for(const [offset,height] of [[0,.5],[1,.9],[2,1.4],[3,1],[4,.6]]){
        const r=Math.round(height*size)
        for(let j=0;j<r;j+=2){
          const dx=Math.round(Math.sqrt(r*r-j*j))
          rect(x+offset*size-dx,y-j,2*dx,2,'#fffef5')
        }
      }
      rect(x,y+2,size*4,2,'#d6edf2')
    }
  }
  for(let i=0;i<33;i++){
    const x=random()*w, y=horizon-12-random()*(x>w*.55&&!mobile?90:38)
    const color=day?'#ffffff50':i%3?'#ffebc170':'#ff987c66'
    rect(x-15,y,random()*52+4,1,color)
    for(let j=0;j<5;j++)rect(x+random()*20,y-random()*3,random()*19+2,2,color)
  }
  for(const [x,y] of [[-44,-11],[-34,-16],[-26,-10],[29,-24],[35,-27]]){
    const a=sun+x,b=sy+y
    rect(a,b,2,1,'#563951')
    rect(a+2,b+1,1,1,'#563951')
    rect(a+3,b,2,1,'#563951')
  }
  const ink='#18172f'
  function pine(x,y,size,color){
    rect(x-1,y-size,2,size,color)
    for(let i=3;i<size*.92;i++){
      const r=i*(.13+random()*.11)
      rect(x-r,y-size+i,r*2+1,1,color)
    }
  }
  for(let layer=0;layer<3;layer++){
    const color=mountains[layer]
    let noise=0
    for(let x=0;x<w;x++){
      noise=noise*.92+random()*2-1
      const t=x/w
      const ridge= (1-Math.exp(-Math.pow((t-sun/w)*5,2))) *
        (18+9*Math.sin(x*.05+layer*4)+5*Math.cos(x*.11)+Math.max(0,t-.83)*170)
      const height=Math.max(0,Math.round((ridge+noise)*(mobile?1:Math.min(1,.38+Math.max(0,t-.44)*3))*(1-layer*.24)-layer*4+5))
      rect(x,horizon-height,height?1:0,height,color)
      if(layer===2 && height>4 && random()<.45)pine(x,horizon-height+3,5+random()*9,color)
    }
  }
  rect(0,horizon,w,54,day?'#47b9d4':'#ee8c89')
  const ripples=day?['#2289b566','#befbff88']:['#b46a9066','#ffbd9766']
  for(let i=0;i<w*2;i++){
    const y=random()*54
    rect(random()*w,horizon+y,random()*15+1,1,ripples[random()<.5?0:1])
    if(i%6===0)rect(sun+(random()-.5)*(22+y*.7)-5,horizon+y,random()*13+2,1,day?'#fffbd4':'#ffe7a9')
  }
  for(let x=0;x<w;x++){
    const distance=Math.abs(x-desk)
    const hill=Math.max(0,25-distance*.26,19-x*.22,32-(w-x)*.2)
    const y=h-3-hill+Math.sin(x*.13)*1.6
    const edge=y-random()*3
    rect(x,edge,1,48,day?'#428352':ink)
    if(day){
      rect(x,edge,1,3,'#9ac956')
      rect(x,edge+5+Math.sin(x*.19)*2,1,48,'#246252')
    }
    if(x<w*.07||x>w*.91)pine(x,y+6,(1-Math.min(x,w-x)/(w*.1))*(22+random()*62),day?'#175456':ink)
    if(random()<.12)rect(x,y-3,2,1,day?'#fff195':'#ffb37f')
  }
  // A developer in a hoodie, sitting with a laptop on the ridge.
  const palette=day?{x:ink,p:'#d6553a',v:'#ff9755',s:'#f89473',l:'#ecfaff'}:{x:ink,p:'#493556',v:'#76517a',s:'#f89473',l:'#fff0b9'}
  const sprite=[
    '                xxxxxxx',
    '              xxxxxxxxxxx',
    '             xxxxxxxxxxxxx',
    '             xxxxxxxxxxxxxx',
    '            xxxxxxxxxxxxxxx',
    '            xsxxxxxxxxxxxxx',
    '             ssxxxxxxxxxxx',
    '             sssxsxxxxxxxx',
    '             ssssssxxxxxx',
    '              ssssxxxxxx',
    '                xxxppppxx',
    '              xppvvvvvpppx',
    '             xvpppppppppppx',
    '            xvppxxxxxxxxxxx',
    '            vppxxpppppppxxx',
    ' xxxxxxxx  xvppxxxppppxxxxxx',
    ' xllllllx  xppxxxxxxpxxxxxxx',
    '  xllllllx xvpxxxxxxxxxxxxxxx',
    '  xllllllxxvppxxxxxxxxxxxxxxx',
    '   xllllllxppxxxxxxxxxxxxxxxx',
    '   xxxxxxxppxxxxxxxxxxxxxxxxx',
    '    xxxxssxxxxxxxxxxxxxxxxxxx',
    '   xxxxxxxxxxxxxxxxxxxxxxxxxx',
    '  xxxxxxxxxxxxxxxxxxxxxxxxxxx',
    '  xxxxxx   xxxxxxxxxxxxxxxxxx',
    '  xxxxx     xxxxxxxxxxxxxxxxx',
    ' xxxxx       xxxxxxxxxxxxxxxx',
    ' xxxxx        xxxxxxxxxxxxxxx',
    'xxxxx'
  ]
  sprite.forEach((row,y)=>[...row].forEach((c,x)=>{
    if(palette[c])rect(desk+x-16,h-53+y,1,1,palette[c])
  }))
}
new ResizeObserver(paint).observe(canvas)
