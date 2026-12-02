const el=id=>document.getElementById(id);
const counts=new Map();
for(const q of questions) for(const tag of q[4]) counts.set(tag,(counts.get(tag)||0)+1);
const topics=[...counts.keys()].sort((a,b)=>a.localeCompare(b));
const fmt=n=>n.toLocaleString('en-US');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const featured=[
 ['Array','#e4eee2','#427252','<path d="M8 26h113"/><g fill="#f7fcf3">'+[0,1,2,3,4].map((n)=>'<rect x="'+(7+n*24)+'" y="16" width="19" height="19" rx="3"/>').join('')+'</g>'],
 ['String','#ece7f4','#76578c','<path d="M8 34q30 -35 55 -6t57 -10" stroke-dasharray="3 3"/><g fill="#faf7fe">'+[0,1,2].map((n)=>'<rect x="'+(19+n*32)+'" y="'+(n===1?20:12)+'" width="26" height="26" rx="4"/>').join('')+'</g><g stroke="none" fill="currentColor" font-family="Georgia" font-size="19"><text x="27" y="31">a</text><text x="59" y="39">b</text><text x="91" y="31">c</text></g>'],
 ['Hash Table','#f4ead8','#916938','<g fill="#fff6e6"><rect x="17" y="9" width="26" height="13" rx="3"/><rect x="17" y="33" width="26" height="13" rx="3"/><rect x="85" y="6" width="29" height="41" rx="3"/></g><path d="M85 20h29M85 33h29M43 15h13l16 24h13M43 39h13l16-26h13"/>'],
 ['Dynamic Programming','#e0ebf0','#476f85','<g fill="#edf6f9">'+Array.from({length:15},(_,i)=>'<rect x="'+(27+(i%5)*15)+'" y="'+(6+Math.floor(i/5)*15)+'" width="13" height="13" rx="2" '+([0,5,6,7,12,13,14].includes(i)?'fill="#96b6c3"':'')+'/>').join('')+'</g>']
];
el('count').textContent=fmt(questions.length);el('topics').textContent=topics.length;
el('cards').innerHTML=featured.map(([t,c,s,art])=>'<button class="card" data-topic="'+t+'"><span class="art" style="--tint:'+c+'"><svg aria-hidden="true" viewBox="0 0 130 55" stroke="'+s+'" color="'+s+'" stroke-width="1.5" fill="none">'+art+'</svg></span><span class="cardtext"><strong>'+t+'</strong><small>'+fmt(counts.get(t))+' questions</small></span></button>').join('');
el('topic').add(new Option('All topics',''));for(const t of topics)el('topic').add(new Option(t,t));
el('more').innerHTML=topics.map(t=>'<button data-topic="'+esc(t)+'">'+esc(t)+' · '+counts.get(t)+'</button>').join('');
el('expand').onclick=()=>{const m=el('more');m.hidden=!m.hidden;el('expand').setAttribute('aria-expanded',!m.hidden);el('expand').textContent=m.hidden?'View all topics ＋':'Show fewer topics −'};
let page=0;const size=25;
function render(){
 const topic=el('topic').value,difficulty=el('difficulty').value,query=el('search').value.trim().toLowerCase().replace(/^#/,'');
 const rows=questions.filter(([id,title,,d,t])=>(!topic||t.includes(topic))&&(!difficulty||d===difficulty)&&(!query||title.toLowerCase().includes(query)||id===query));
 const start=page*size;
 document.querySelector('tbody').innerHTML=rows.slice(start,start+size).map(([id,title,slug,d,t,paid])=>'<tr><td>'+esc(id)+'</td><td><a href="https://leetcode.com/problems/'+encodeURIComponent(slug)+'/" target="_blank" rel="noopener">'+esc(title)+'</a>'+(paid?'<span class="premium">Premium</span>':'')+'</td><td><span class="diff '+esc(d)+'">'+esc(d)+'</span></td><td>'+t.map(x=>'<button class="tag" data-topic="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</td></tr>').join('');
 el('tabletitle').textContent=topic||'All questions';el('total').textContent=fmt(rows.length);el('empty').hidden=rows.length>0;
 el('range').textContent=rows.length?fmt(start+1)+'–'+fmt(Math.min(start+size,rows.length))+' of '+fmt(rows.length):'0 questions';
 el('prev').disabled=page===0;el('next').disabled=start+size>=rows.length;
 document.querySelectorAll('.card').forEach(card=>card.classList.toggle('active',card.dataset.topic===topic));
}
function reset(){page=0;render()}
el('search').oninput=reset;el('topic').onchange=reset;el('difficulty').onchange=reset;
document.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b){el('topic').value=b.dataset.topic;reset();el('library').scrollIntoView({block:'start'})}});
for(const [id,delta] of [['prev',-1],['next',1]])el(id).onclick=()=>{page+=delta;render();el('library').scrollIntoView()};
render();
// Draw nested elevation contours over a field of overlapping, rotated hills.
function drawTerrain(){
 const canvas=el('terrain'),ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight,r=devicePixelRatio||1;
 canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
 const step=5,nx=Math.ceil(w/step)+1,ny=Math.ceil(h/step)+1;
 const heights=Array.from({length:ny},(_,j)=>Array.from({length:nx},(_,i)=>{const x=(i*step-w*.76)/195,y=(j*step-h*.54)/110;return .78*Math.sin(x*2.2+y*.9)+.64*Math.cos(y*2-x*.85)+.35*Math.sin(y*2.8+x*2.9)+.16*Math.cos(x*4-y*2.3)}));
 const grad=ctx.createLinearGradient(w*.3,0,w,0);grad.addColorStop(0,'rgba(170,194,143,0)');grad.addColorStop(.43,'rgba(185,200,144,.45)');grad.addColorStop(1,'rgba(207,209,145,.72)');ctx.strokeStyle=grad;ctx.lineWidth=.95;
 for(let level=-2;level<2;level+=.087){ctx.beginPath();for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=[heights[j][i],heights[j][i+1],heights[j+1][i+1],heights[j+1][i]],xx=[i,i+1,i+1,i],yy=[j,j,j+1,j+1];let found=0;for(let k=0;k<4;k++){const n=(k+1)%4;if((v[k]<level)===(v[n]<level))continue;const t=(level-v[k])/(v[n]-v[k]),x=(xx[k]+t*(xx[n]-xx[k]))*step,y=(yy[k]+t*(yy[n]-yy[k]))*step;if(found++%2)ctx.lineTo(x,y);else ctx.moveTo(x,y)}}ctx.stroke()}
}
new ResizeObserver(drawTerrain).observe(el('terrain'));
