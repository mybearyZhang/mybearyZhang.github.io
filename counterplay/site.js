const models = [
 {name:'GPT-6 Astra',short:'GPT',color:'#3188c9'}, {name:'Claude Opus 5.5',short:'Claude',color:'#ce6755'},
 {name:'Gemini 4 Argon',short:'Gemini',color:'#3e925d'}, {name:'Qwen 3.8 Max',short:'Qwen',color:'#b78e0a'},
 {name:'DeepSeek V4.1 Flash',short:'DeepSeek',color:'#8564bd'}, {name:'GLM 5.3 Flash',short:'GLM',color:'#259c97'}
];
const recordBase='https://sii-czxy.feishu.cn/wiki/I9qfwoIfKiRJinkOxNNcE77nnYQ?table=tbluCT5Z62RvZYT0&view=vewUTA0L7p&record=';
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function timeText(sec){const tenths=Math.round(sec*10),whole=Math.floor(tenths/10);return `${Math.floor(whole/60)}:${String(whole%60).padStart(2,'0')}${tenths%10?'.'+tenths%10:''}`;}
function makeVideo(run,label){const v=element('video');v.controls=true;v.playsInline=true;v.preload='none';v.poster=run.poster;v.src=run.clip;v.setAttribute('aria-label',label);return v;}
function pauseAll(except){document.querySelectorAll('video').forEach(v=>{if(!except?.contains(v))v.pause();});}
const dialog=document.querySelector('#media-dialog');let lastFocus;
function openMedia(run,title,description){lastFocus=document.activeElement;pauseAll();document.querySelector('#dialog-title').textContent=title;document.querySelector('#dialog-description').textContent=description;const media=document.querySelector('#dialog-media');const v=makeVideo(run,title);media.replaceChildren(v);dialog.showModal();v.play().catch(()=>{});}
function closeMedia(){dialog.close();}
document.querySelector('#close-dialog').addEventListener('click',closeMedia);
dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());document.querySelector('#dialog-media').replaceChildren();lastFocus?.focus();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMedia();}});
const taskSelect=document.querySelector('#task-select');
const orderedGames=[...taskLibrary].sort((a,b)=>({'tekken-8':0,isaac:1}[a.id]??2)-({'tekken-8':0,isaac:1}[b.id]??2));
for(const g of orderedGames){const group=element('optgroup');group.label=g.name;for(const t of g.tasks){const option=element('option','',`T${t.number} · ${t.title}`);option.value=`${g.id}/${t.number}`;group.append(option);}taskSelect.append(group);}
const caseLenses={
 'tekken-8':['rapid','Rapid Reaction'],'isaac':['constraints','Instruction Following / World Modeling'],'dying-light-2':['feedback','Feedback-based Revision'],'metro-exodus':['world','World Modeling'],'art-of-rally':['precision','Fine Motor Control'],'celeste':['precision','Fine Motor Control'],'hollow-knight':['physics','Counterfactual Adaptation'],'xcom-2':['constraints','Instruction Following'],'rail-route':['world','World Modeling'],'world-of-goo-2':['world','World Modeling'],'tainted-grail':['spatial','Spatial Reasoning'],'outward':['world','World Modeling']
};
const exactCases={'tekken-8/3':'rapid','isaac/4':'constraints','dying-light-2/4':'feedback','celeste/3':'precision','hollow-knight/3':'physics','tainted-grail/3':'spatial'};
let currentTask='';
function chooseTask(key,{scroll=false,caseId}={}){
 const [slug,num]=key.split('/'),game=taskLibrary.find(g=>g.id===slug),task=game?.tasks.find(t=>t.number===Number(num));if(!task)return;
 pauseAll();currentTask=key;taskSelect.value=key;
 document.querySelectorAll('[data-task]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.task===key)));
 const article=element('article','task-comparison');article.id=`demo-${slug}-${num}`;
 const heading=element('div','task-heading');const title=element('div');
 const primary=key==='tekken-8/3'?'GPT reaches the damage target; Claude runs out of time.':key==='isaac/4'?'A sub-action can succeed while the task fails.':task.title;
 title.append(element('p','axis-tag',caseLenses[slug][1]),element('h4','',primary));
 const play=element('button','button play-group','Play all available');play.type='button';heading.append(title,play);
 article.append(heading,element('p','task-goal',`${game.name} · Task ${num} — ${task.goal}`));
 const grid=element('div','model-grid');
 for(const model of models){
  const run=task.runs.find(r=>r.model===model.name),recordEvidence=run?.record?comparisonEvidence[run.record]:null,evidence=recordEvidence?.poster?recordEvidence:null;
  const card=element('figure','model-card');card.style.setProperty('--model-color',model.color);
  const caption=element('figcaption','model-caption',model.name);card.append(caption);
  if(run?.clip){
   const media={...run,poster:evidence?.poster??run.poster};const v=makeVideo(media,`${game.name}, task ${num}, ${model.name}`);
   v.addEventListener('play',()=>pauseAll(article));card.append(v);
   const observation=element('p','model-observation',evidence?.observation??'Recorded excerpt');
   const clock=element('p','source-clock',evidence?`Evidence ${timeText(evidence.seconds)} · source ${evidence.seconds} s`:`Excerpt starts at source ${run.start} s`);
   const zoom=element('button','zoom-video','Enlarge ↗');zoom.type='button';zoom.setAttribute('aria-label',`Enlarge ${model.name} video`);
   zoom.addEventListener('click',()=>openMedia(media,`${game.name} · ${model.name}`,`${evidence?evidence.observation+' at source '+evidence.seconds+' s. ':''}Excerpt starts at ${run.start} s. Independent run; clocks are not aligned across models.`));
   card.append(observation,clock,zoom);
  }else{
   const empty=element('div','missing-clip',run?'Recording pending':'Not evaluated');card.append(empty);
   if(run?.record){const a=element('a','source-link','Source record ↗');a.href=recordBase+run.record;a.target='_blank';a.rel='noopener';card.append(a);}
  }
  grid.append(card);
 }
 article.append(grid,element('p','small-note','Posters show audited evidence where available; playback shows the surrounding excerpt. Runs and source clocks are independent. Unresolved record scores are omitted.'));
 play.addEventListener('click',async()=>{const videos=[...grid.querySelectorAll('video')];if(videos.some(v=>!v.paused&&!v.ended))videos.forEach(v=>v.pause());else{pauseAll(article);await Promise.allSettled(videos.map(v=>v.play()));}update();});
 function update(){play.textContent=[...grid.querySelectorAll('video')].some(v=>!v.paused&&!v.ended)?'Pause all':'Play all available';}
 grid.addEventListener('play',update,true);grid.addEventListener('pause',update,true);grid.addEventListener('ended',update,true);
 document.querySelector('#comparison-gallery').replaceChildren(article);
 renderExplanation(caseId??exactCases[key],key);
 if(scroll)document.querySelector('#comparison-board').scrollIntoView({block:'start'});
}
function diagram(type){
 const svg=element('div','task-diagram');
 const shapes={
  feedback:'<path d="M55 75h65m25 0h65m25 0h65" stroke="#9aabc0" stroke-width="2"/><g fill="none" stroke="#567564" stroke-width="2" stroke-dasharray="4 3"><rect x="60" y="100" width="35" height="35"/><rect x="165" y="100" width="35" height="35"/><rect x="270" y="100" width="35" height="35"/></g><g fill="#ce775b"><rect x="100" y="110" width="20" height="20"/><rect x="185" y="110" width="20" height="20"/></g><rect x="277" y="108" width="20" height="20" fill="#547c63"/><g font-size="13"><text x="52" y="50">Observe offset</text><text x="158" y="50">Update command</text><text x="267" y="50">Re-test</text></g>',
  support:'<rect x="100" y="65" width="170" height="20" fill="#a0b3a3"/><rect x="180" y="85" width="30" height="70" fill="#c79361"/><path d="M240 145V88" stroke="#5d866c" stroke-width="8"/><path d="M195 170h-75" stroke="#bc6756" stroke-width="3"/><g font-size="14"><text x="30" y="38">1. Insert support</text><text x="195" y="38">2. Remove part</text><text x="20" y="195">Preserve stability through the action sequence.</text></g>',
  spatial:'<rect x="185" y="65" width="95" height="90" rx="5" fill="#e3eddf" stroke="#5b7c64" stroke-width="2"/><rect x="220" y="95" width="24" height="24" fill="#5b7c64"/><rect x="120" y="115" width="24" height="24" fill="#cf8269"/><g font-size="14"><text x="100" y="176">Beside ✕</text><text x="205" y="176">Inside ✓</text><text x="37" y="35">The object must satisfy the requested relation.</text></g>',
  precision:'<rect x="175" y="65" width="40" height="90" rx="4" fill="#e3eddf" stroke="#5b7c64" stroke-width="2" stroke-dasharray="4 3"/><path d="M40 100h145" stroke="#5d866c" stroke-width="3"/><path d="M40 130h215" stroke="#ce775b" stroke-width="3"/><circle cx="195" cy="100" r="10" fill="#5d866c"/><circle cx="265" cy="130" r="10" fill="#ce775b"/><g font-size="14"><text x="65" y="35">Reach the safe terminal region.</text><text x="155" y="180">Tolerance matters</text></g>'
 };
 svg.innerHTML=`<svg viewBox="0 0 360 215" role="img" aria-label="Illustrative robot task design" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="215" rx="6" fill="#f0f4ed"/><g font-family="system-ui" fill="#34473c">${shapes[type]??shapes.spatial}</g></svg>`;return svg;
}
function robotCounterpart(c){
 const box=element('aside','robot-counterpart');box.append(element('p','eyebrow','WHY THIS MATTERS FOR ROBOTS'));
 const paper={rapid:['reaction','Catch a swinging target','The gripper must reach the target before the grasp window closes. Increase swing speed to tighten that window.'],constraints:['constraints','Reach the goal while respecting the path constraint','Adding an obstacle changes which route is valid. Reaching the object alone is insufficient.'],physics:['physics','Keep the goal fixed; change the ramp tilt','The same motion can have a different physical consequence. A controller must update its plan.'],memory:['memory','Retain the object–location binding through swaps','See the cue, cover it, swap the containers, then choose using the earlier information.']};
 const spec=paper[c.id];box.append(element('h4','',spec?.[1]??c.robot.name));
 const pic=element('div','robot-design-media');if(spec){const im=element('img');im.src=`assets/evidence/robot-${spec[0]}.webp`;im.alt=spec[1];im.loading='lazy';pic.append(im);}else pic.append(diagram(c.robot.type));
 box.append(pic,element('p','',spec?.[2]??c.robot.why),element('p','small-note',spec?'Task design from the paper; no measured transfer claim.':'Illustrative task design, not an evaluated robot result.'));return box;
}
function renderExplanation(id,key){
 const root=document.querySelector('#case-explanation');root.replaceChildren();if(!id)return;
 const c=capabilityCases.find(c=>c.id===id);if(!c)return;
 const section=element('article','case-explanation');section.id=`case-${id}`;
 const header=element('div','explanation-heading');header.append(element('p','axis-tag',c.axis),element('h3','',c.conclusion));
 if(key==='isaac/4'){
  const tabs=element('div','explanation-tabs');for(const [cid,label] of [['constraints','Claude · constraint violation'],['world','DeepSeek · unused tool']]){const b=element('button','',label);b.type='button';b.setAttribute('aria-pressed',String(cid===id));b.addEventListener('click',()=>renderExplanation(cid,key));tabs.append(b);}header.append(tabs);
 }
 const layout=element('div','explanation-layout'),evidence=element('div','sequence-evidence');evidence.append(element('p','eyebrow',`WHERE THE TRAJECTORY BREAKS / ${c.game}`));
 const sequence=element('div','frame-sequence');sequence.style.setProperty('--frame-count',c.events.length);
 c.events.forEach(([sec,title,body],i)=>{const fig=element('figure'),img=element('img');img.src=`assets/evidence/${id}-${i}.webp`;img.alt=`${c.game}, source ${sec} s: ${title}`;img.loading='lazy';const caption=element('figcaption');caption.append(element('span','frame-time',timeText(sec)),element('strong','',title),element('span','',body));fig.append(img,caption);sequence.append(fig);});
 evidence.append(sequence);
 if(c.video){const b=element('button','button','Watch the annotated sequence ↗');b.type='button';b.addEventListener('click',()=>openMedia({clip:`assets/evidence/${c.video}-annotated.mp4`,poster:`assets/evidence/${id}-0.webp`},c.game,c.limit+' Continuous excerpt at original source speed, with caption band and source clock.'));evidence.append(b);}
 evidence.append(element('p','small-note',c.limit+' Still-frame gaps skip source time.'));
 layout.append(evidence,robotCounterpart(c));section.append(header,layout);root.append(section);
}
taskSelect.addEventListener('change',()=>chooseTask(taskSelect.value));
document.querySelectorAll('[data-task]').forEach(b=>b.addEventListener('click',()=>chooseTask(b.dataset.task)));
const diagnostics=[
 {id:'d1',label:'Physics',title:'Robustness depends on which physical parameter changes.',metric:'4/5 gravity settings',finding:'GPT succeeds at four of five gravity settings, but stronger braking reverses its lead over Claude.',method:'Vary gravity, braking and buoyancy from 0.5× to 1.5× the defaults.',note:'Separate games and task-specific scales. Single runs, unequal budgets and disclosed rules limit causal attribution.'},
 {id:'d2',label:'Memory',title:'Early requirements can survive intervening tasks.',metric:'71.4–100% adherence',finding:'GPT stays at 71.4–100% across the eight matched conditions. At the longest delay, GPT records 71.4% and Claude 57.4%.',method:'Seven games; competing requests before a delayed action; sequences up to two hours.',note:'Measures adherence under the tested history access, combining retrieval, priority and execution. A matched cue→delay→choice recording is pending.'},
 {id:'d3',label:'Retries',title:'Some initial failures are recoverable with more attempts.',metric:'36.8% vs 26.3%',finding:'GPT overtakes Claude by attempt three and ends at 36.8% cumulative success; Claude reaches 26.3%.',method:'Retain feedback and history across up to 25 attempts, with fixed weights. 19 tasks in nine games; two models use 12-task subsets.',note:'Cumulative success alone does not establish feedback learning; equal-budget history controls are needed.'},
 {id:'d4',label:'Timing',title:'Slowing the world helps some models, by different amounts.',metric:'6 speeds · 4 fighting games',finding:'GPT benefits broadly from slowdown; Claude peaks at 0.5×; Qwen remains below 5% mean opponent damage.',method:'Sweep 0.1× to 1× speed with game-time action duration and simulated horizon held fixed.',note:'The metric is opponent health depleted, not success rate. Slower worlds also permit more model calls.'}
];
for(const d of diagnostics){
 const article=element('article','diagnostic-card');article.id=`diagnostic-${d.id}`;
 article.append(element('p','eyebrow',`${d.id.toUpperCase()} / ${d.label}`),element('h3','',d.title),element('p','diagnostic-metric',d.metric),element('p','diagnostic-finding',d.finding));
 const fig=element('figure','paper-figure'),link=element('a');link.href=d.id==='d2'?'assets/studies/d2-matched.pdf':'assets/studies/diagnostics.pdf';link.target='_blank';link.rel='noopener';const img=element('img');img.src=d.id==='d2'?'assets/studies/d2-matched.svg':`assets/studies/${d.id}.webp`;img.alt=d.id==='d2'?'Matched seven-game D2 adherence across eight interference conditions, raw means without smoothing':`${d.id.toUpperCase()} original paper result: ${d.label}`;img.loading='lazy';link.append(img);fig.append(link);if(d.id==='d2')fig.append(element('figcaption','','Matched seven-game author table · 27 Nov 2026 · raw means, no smoothing'));article.append(fig,element('p','diagnostic-method',d.method));
 if(d.id==='d2'){
  const memory=element('div','memory-pair');const chain=element('div','memory-chain');chain.append(element('strong','','Earlier cue → interference → delayed choice'),element('p','','The aggregate is measured. The original cue, elapsed log and matched final action are still needed for an annotated forgetting case.'));
  const robot=element('figure');const img=element('img');img.src='assets/evidence/robot-memory.webp';img.alt='Robot memory task design: color cues are covered before containers are swapped';img.loading='lazy';robot.append(img,element('figcaption','','Robot counterpart: remember the covered cue · task design'));memory.append(chain,robot);article.append(memory);
 }
 const details=element('details','data-details');details.append(element('summary','','Interpretation and limits'),element('p','small-note',d.note));article.append(details);document.querySelector('#diagnostic-panels').append(article);
}
const generation=document.querySelector('#generation-clips');
for(const [id,label] of [['gpt','GPT → H3'],['claude','Claude → H3'],['gemini','Gemini → H3'],['native_h3','H3 direct']]){
 const fig=element('figure'),run={clip:`assets/studies/generation-${id}.mp4`,poster:`assets/studies/generation-${id}.jpg`};const video=makeVideo(run,label);video.addEventListener('play',()=>pauseAll(fig));fig.append(video,element('figcaption','',label));generation.append(fig);
}
function openHash(){
 const hash=location.hash;
 const match=/^#demo-(.+)-(\d+)$/.exec(hash);if(match){chooseTask(`${match[1]}/${match[2]}`,{scroll:true});return;}
 const caseMatch=/^#case-(.+)$/.exec(hash);if(caseMatch){const entry=Object.entries(exactCases).find(([k,v])=>v===caseMatch[1]);if(entry)chooseTask(entry[0],{scroll:true});else if(caseMatch[1]==='world')chooseTask('isaac/4',{scroll:true,caseId:'world'});else if(caseMatch[1]==='memory')document.querySelector('#diagnostic-d2').scrollIntoView();return;}
 if(['#demos','#task-library','#raw-library','#capability-cases'].includes(hash))document.querySelector('#main-experiments').scrollIntoView();
}
chooseTask('tekken-8/3');window.addEventListener('hashchange',openHash);openHash();
