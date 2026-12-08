/* Paper data stays separate from the representative recordings shown on demand. */
function createResultsUI({models,profileData}){
 const q=s=>document.querySelector(s),make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const tip=q('#cell-tooltip');let activeCell=null,hideTimer=0;
 function recording(row,mi){return tableMedia.find(x=>x.model===mi&&(row.capability==='Overall'||x.capability===row.capability)&&(row.label===row.capability||x.subcapability===row.label));}
 function hidePreview(){clearTimeout(hideTimer);tip.querySelector('video')?.pause();tip.hidden=true;activeCell?.removeAttribute('aria-describedby');activeCell=null;}
 function deferHide(){clearTimeout(hideTimer);hideTimer=setTimeout(hidePreview,140);}
 tip.addEventListener('pointerenter',()=>clearTimeout(hideTimer));tip.addEventListener('pointerleave',deferHide);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePreview();});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.score-cell,#cell-tooltip'))hidePreview();});
 window.addEventListener('scroll',hidePreview,{passive:true});q('#main-table-wrap').addEventListener('scroll',hidePreview,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hidePreview();});
 function annotateCell(cell,row,mi){const clip=recording(row,mi);cell.dataset.preview=clip?'video':'pending';cell.addEventListener('pointerleave',deferHide);cell.addEventListener('blur',deferHide);}
 function showPreview(row,mi,cell){
  clearTimeout(hideTimer);if(activeCell===cell&&!tip.hidden)return;
  hidePreview();activeCell=cell;cell.setAttribute('aria-describedby','cell-tooltip');const clip=recording(row,mi);tip.replaceChildren();tip.className='table-preview';
  tip.append(make('strong','preview-heading',`${models[mi].short} · ${row.label}`),make('span','preview-score',`${row.score[mi].toFixed(1)} / 100 · ${row.n[mi]} valid tasks`));
  if(clip){const v=make('video');v.muted=true;v.defaultMuted=true;v.playsInline=true;v.loop=true;v.preload='none';v.poster=clip.poster;v.src=clip.clip;v.setAttribute('aria-label',`${models[mi].name} representative recording, ${clip.game}`);tip.append(v,make('span','preview-case',clip.game+' · '+clip.task_title),make('small','preview-note','Representative task excerpt; the cell aggregates multiple tasks.'));tip.dataset.record=clip.record;v.addEventListener('error',()=>{v.hidden=true;tip.append(make('span','preview-note','Recording could not load.'));},{once:true});v.play().catch(()=>{});
  }else{delete tip.dataset.record;tip.append(make('span','preview-pending','Matching recording pending'),make('small','preview-note','No verified clip for this model and row is available yet.'));}
  tip.hidden=false;const rect=cell.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;let top=rect.top-h-10;if(top<8)top=rect.bottom+10;if(top+h>innerHeight-8)top=Math.max(8,innerHeight-h-8);tip.style.left=`${Math.max(8,Math.min(rect.left+rect.width/2-w/2,innerWidth-w-8))}px`;tip.style.top=`${top}px`;
 }
 // Native inline SVG: the same eight paper totals, in the paper's clockwise order.
 function renderRadar(){
  const panel=q('#radar-chart');if(!panel)return;const ns='http://www.w3.org/2000/svg';
  function svg(tag,attrs={},text){const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(text!==undefined)n.textContent=text;return n;}
  const axes=['Rapid Reaction','Long-Term Memory','Counterfactual Adaptation','Feedback-based Revision','Fine Motor Control','Spatial Reasoning','World Modeling','Instruction Following'].map(name=>profileData.capabilities.find(c=>c.label.trim()===name));
  const labels=[['Rapid','Reaction'],['Long-Term','Memory'],['Counterfactual','Adaptation'],['Feedback-based','Revision'],['Fine Motor','Control'],['Spatial','Reasoning'],['World','Modeling'],['Instruction','Following']];
  const visible=new Set(models.map((_,i)=>i)),groups=[],buttons=[],center=[460,365],radius=235;
  const point=(i,value)=>{const a=(-67.5+i*45)*Math.PI/180,r=value/100*radius;return [center[0]+Math.cos(a)*r,center[1]+Math.sin(a)*r];};
  const legend=make('div','radar-legend');legend.setAttribute('aria-label','Choose models in the radar');
  const chart=svg('svg',{viewBox:'0 0 920 730',class:'paper-radar','aria-labelledby':'radar-title radar-desc',role:'group'});chart.append(svg('title',{id:'radar-title'},'Eight-capability model comparison'),svg('desc',{id:'radar-desc'},'Paper capability scores on a linear zero-to-100 scale. Human reference equals 100. Toggle models above and focus a point to read its score and coverage.'));
  chart.append(svg('path',{d:'M460 130 A235 235 0 0 0 460 600 Z',fill:'#eaf0f8'}),svg('path',{d:'M460 130 A235 235 0 0 1 460 600 Z',fill:'#fcebdd'}));
  chart.append(svg('text',{x:225,y:34,'text-anchor':'middle',class:'radar-group-label'},'Conventional'),svg('text',{x:695,y:34,'text-anchor':'middle',class:'radar-group-label'},'Unconventional'));
  for(let v=20;v<=100;v+=20){chart.append(svg('circle',{cx:460,cy:365,r:radius*v/100,fill:'none',stroke:v===100?'#66717d':'#ccd4dc','stroke-dasharray':v===100?'6 5':'none','stroke-width':v===100?1.7:1}));chart.append(svg('text',{x:466,y:365-radius*v/100-5,class:'radar-scale'},v===100?'Human = 100':String(v)));}
  chart.append(svg('line',{x1:460,y1:95,x2:460,y2:635,stroke:'#a8b3bc','stroke-dasharray':'4 5'}));
  const readout=make('div','radar-readout');readout.setAttribute('aria-live','polite');
  function showAxis(ai,mi=null){readout.replaceChildren();const axis=axes[ai];readout.append(make('strong','',axis.label.trim()));const values=make('div','radar-values');models.forEach((m,i)=>{if(!visible.has(i))return;const value=make('span',i===mi?'radar-value current':'radar-value');value.style.setProperty('--model',m.color);value.append(make('b','',m.short),` ${axis.score[i].toFixed(1)}`,make('small','',`n=${axis.n[i]}`));values.append(value);});readout.append(values);}
  axes.forEach((axis,i)=>{const [x,y]=point(i,100);chart.append(svg('line',{x1:460,y1:365,x2:x,y2:y,stroke:'#c3ccd5'}));const [lx,ly]=point(i,127);const label=svg('text',{x:lx,y:ly-9,'text-anchor':lx>510?'start':lx<410?'end':'middle',class:'radar-axis',tabindex:0,role:'button','aria-label':`Read ${axis.label.trim()} scores`});labels[i].forEach((line,j)=>label.append(svg('tspan',{x:lx,dy:j?'1.25em':0},line)));label.addEventListener('pointerenter',()=>showAxis(i));label.addEventListener('focus',()=>showAxis(i));label.addEventListener('click',()=>showAxis(i));label.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showAxis(i);}});chart.append(label);});
  function highlight(mi){groups.forEach((g,i)=>g.classList.toggle('radar-dim',mi!==null&&mi!==i));}
  function sync(){groups.forEach((g,i)=>{const on=visible.has(i);g.style.display=on?'':'none';g.querySelectorAll('[tabindex]').forEach(p=>p.setAttribute('tabindex',on?'0':'-1'));buttons[i].setAttribute('aria-pressed',String(on));});showAxis(0);}
  models.forEach((model,mi)=>{const g=svg('g',{'data-model':mi,class:'radar-model'}),points=axes.map((axis,i)=>point(i,axis.score[mi]).join(',')).join(' ');g.append(svg('polygon',{points,fill:model.color,'fill-opacity':.045,stroke:'white','stroke-width':5,'stroke-linejoin':'round'}),svg('polygon',{points,fill:'none',stroke:model.color,'stroke-width':2.6,'stroke-linejoin':'round'}));
   axes.forEach((axis,i)=>{const [x,y]=point(i,axis.score[mi]),dot=svg('circle',{cx:x,cy:y,r:4.5,fill:model.color,stroke:'white','stroke-width':1.5,tabindex:0,role:'button','aria-label':`${model.short}, ${axis.label.trim()}, ${axis.score[mi].toFixed(1)}, ${axis.n[mi]} valid tasks`});dot.append(svg('title',{},`${model.name} · ${axis.label.trim()} · ${axis.score[mi].toFixed(1)} / 100 · n=${axis.n[mi]}`));dot.addEventListener('pointerenter',()=>{highlight(mi);showAxis(i,mi);});dot.addEventListener('pointerleave',()=>highlight(null));dot.addEventListener('focus',()=>{highlight(mi);showAxis(i,mi);});dot.addEventListener('blur',()=>highlight(null));dot.addEventListener('click',()=>showAxis(i,mi));g.append(dot);});groups.push(g);chart.append(g);
   const button=make('button','chip radar-model-button',model.short);button.type='button';button.style.setProperty('--model',model.color);button.setAttribute('aria-pressed','true');button.setAttribute('aria-label',`Show ${model.name}`);button.addEventListener('click',()=>{if(visible.has(mi)){if(visible.size===1)return;visible.delete(mi);}else visible.add(mi);sync();});button.addEventListener('pointerenter',()=>highlight(mi));button.addEventListener('pointerleave',()=>highlight(null));buttons.push(button);legend.append(button);
  });
  const reset=make('button','chip','Show all');reset.type='button';reset.addEventListener('click',()=>{models.forEach((_,i)=>visible.add(i));sync();highlight(null);});legend.append(reset);panel.replaceChildren(legend,chart,readout);showAxis(0);
 }
 renderRadar();return {showPreview,hidePreview,annotateCell};
}
