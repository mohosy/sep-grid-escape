const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<div class="grid" id="g"></div><button id="reset">Reset</button><small>Use arrow keys</small>';
const g=document.getElementById('g');let p={x:0,y:0},goal={x:7,y:7};const w=8,h=8;const walls=new Set(['1,1','2,1','3,1','3,2','5,3','5,4','1,6','2,6']);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=document.createElement('div');c.className='cell';c.dataset.x=x;c.dataset.y=y;g.appendChild(c)}
function draw(){for(const c of g.children){const x=+c.dataset.x,y=+c.dataset.y,k=`${x},${y}`;c.className='cell';if(walls.has(k))c.style.opacity='0.3';else c.style.opacity='1';if(x===goal.x&&y===goal.y)c.classList.add('on');if(x===p.x&&y===p.y){c.textContent='P';c.style.color='#0a1a2f';c.style.fontWeight='700';c.style.display='grid';c.style.placeItems='center';}else c.textContent='';}
out.textContent=`Player: (${p.x},${p.y})`+(p.x===goal.x&&p.y===goal.y?'\nEscaped!':'');}
function mv(dx,dy){const nx=p.x+dx,ny=p.y+dy;if(nx<0||ny<0||nx>=w||ny>=h)return;if(walls.has(`${nx},${ny}`))return;p={x:nx,y:ny};draw();}
window.addEventListener('keydown',e=>{if(e.key==='ArrowUp')mv(0,-1);if(e.key==='ArrowDown')mv(0,1);if(e.key==='ArrowLeft')mv(-1,0);if(e.key==='ArrowRight')mv(1,0)});
ui.onclick=e=>{if(e.target.id==='reset'){p={x:0,y:0};draw();}};draw();
