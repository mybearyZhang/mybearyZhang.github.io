/* Source-backed media; research claims are stated beside the evidence they describe. */
const models=[
 {name:'GPT-6 Astra',short:'GPT',color:'#3488bf'}, {name:'Claude Opus 5.5',short:'Claude',color:'#cd765e'},
 {name:'Gemini 4 Argon',short:'Gemini',color:'#4c9767'}, {name:'Qwen 3.8 Max',short:'Qwen',color:'#b79727'},
 {name:'DeepSeek V4.1 Flash',short:'DeepSeek',color:'#8a6eb3'}, {name:'GLM 5.3 Flash',short:'GLM',color:'#379a99'}
];
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function timeText(sec){const n=Math.round(sec*10),s=Math.floor(n/10);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}${n%10?'.'+n%10:''}`;}
function makeVideo(run,label){const v=element('video');v.src=run.clip;v.poster=run.poster;v.controls=true;v.playsInline=true;v.preload='none';v.setAttribute('aria-label',label);return v;}
function pauseAll(except){document.querySelectorAll('video').forEach(v=>{if(!except?.contains(v))v.pause();});}
const dialog=document.querySelector('#media-dialog');let lastFocus;
function prepareDialog(title,description){lastFocus=document.activeElement;pauseAll();document.querySelector('#dialog-title').textContent=title;document.querySelector('#dialog-description').textContent=description;document.querySelector('#dialog-media').replaceChildren();dialog.classList.remove('comparison-dialog');}
function openMedia(run,title,description){prepareDialog(title,description);const v=makeVideo(run,title);document.querySelector('#dialog-media').append(v);dialog.showModal();v.play().catch(()=>{});}
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());document.querySelector('#dialog-media').replaceChildren();lastFocus?.focus();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const caseLenses={
 'tekken-8':['rapid','Rapid Reaction'],'isaac':['constraints','Instruction Following'],'dying-light-2':['feedback','Feedback-based Revision'],'metro-exodus':['constraints','Instruction Following'],'art-of-rally':['precision','Fine Motor Control'],'celeste':['precision','Fine Motor Control'],'hollow-knight':['physics','Counterfactual Adaptation'],'xcom-2':['constraints','Instruction Following'],'rail-route':['world','World Modeling'],'world-of-goo-2':['world','World Modeling'],'tainted-grail':['spatial','Spatial Reasoning'],'outward':['world','World Modeling']
};
const exactCases={'tekken-8/3':'rapid','isaac/4':'constraints','dying-light-2/4':'feedback','celeste/3':'precision','hollow-knight/3':'physics','tainted-grail/3':'spatial'};
function findTask(key){const [slug,num]=key.split('/'),game=taskLibrary.find(g=>g.id===slug);return {game,task:game?.tasks.find(t=>t.number===Number(num))};}
function lens(game,task){if(game.id==='hollow-knight'&&task.number===1)return ['precision','Fine Motor Control'];if(game.id==='dying-light-2'&&task.number===5)return ['precision','Fine Motor Control'];return caseLenses[game.id];}
function mediaFor(run){const evidence=run?.record?comparisonEvidence[run.record]:null;return {run:run?{...run,poster:evidence?.poster??run.poster}:null,evidence:evidence?.poster?evidence:null};}
const recordBase='https://sii-czxy.feishu.cn/wiki/I9qfwoIfKiRJinkOxNNcE77nnYQ?table=tbluCT5Z62RvZYT0&view=vewUTA0L7p&record=';
const observations={
 'reczz28ZQ8f4VvBl':'Damage target reached','reczz28ZQ8f4YCvZ':'TIME UP · target unmet','reczz28ZQ8f4YBzR':'TIME UP','reczz28ZQ8f4WG1n':'TIME UP','reczz28aAmquaDVL':'PERFECT loss','reczz28aAmqucqaD':'Full health still visible',
 'reczz28Wj51unlfU':'Left side cleared','reczz28Wj52sq5ZZ':'Death screen','reczz28Wj53T7I6T':'Health decreases','reczz28Wj54NDx0u':'Items remain','reczz28ZQ8f4WHMT':'Barrier still blocks items','reczz28ZQ8f4WKbc':'Still in the same room'
};
function comparisonGrid(game,task){
 const scope=element('div','comparison-content'),bar=element('div','comparison-controls'),button=element('button','button','Play six-model excerpts');button.type='button';
 bar.append(button,element('span','media-note','Independent runs · source clocks are not aligned'));scope.append(bar);
 const grid=element('div','model-grid');
 for(const model of models){
  const source=task.runs.find(r=>r.model===model.name),{run,evidence}=mediaFor(source),card=element('figure','model-card');card.style.setProperty('--model-color',model.color);
  card.append(element('figcaption','model-name',model.name));
  if(run?.clip){
   const thumb=element('button','model-thumb');thumb.type='button';thumb.setAttribute('aria-label',`Watch ${game.name} task ${task.number}, ${model.name}`);const img=element('img');img.src=run.poster;img.alt=evidence?.observation??`${game.name} excerpt`;img.loading='lazy';thumb.append(img,element('span','play-icon','▶'));
   thumb.addEventListener('click',()=>openMedia(run,`${game.name} · ${model.name}`,`${task.goal} Excerpt starts at source ${run.start} s.${evidence?' Audited observation at '+evidence.seconds+' s: '+evidence.observation+'.':''}`));
   const stage=element('div','model-stage');stage.append(thumb);card.append(stage,element('p','model-observation',observations[run.record]??evidence?.observation??'Recorded excerpt'),element('p','source-clock',evidence?`Evidence at ${timeText(evidence.seconds)}`:`Source ${timeText(run.start)} onward`));card._run=run;
  }else{card.append(element('div','missing-clip',run?'Video pending':'Not evaluated'));if(run?.record){const a=element('a','source-link','Source record ↗');a.href=recordBase+run.record;a.target='_blank';a.rel='noopener';card.append(a);}}
  grid.append(card);
 }
 button.addEventListener('click',async()=>{
  const existing=[...grid.querySelectorAll('video')];if(existing.some(v=>!v.paused&&!v.ended)){existing.forEach(v=>v.pause());return;}
  for(const card of grid.children){if(card._run&&!card.querySelector('video')){const v=makeVideo(card._run,`${game.name}, ${card._run.model}`);v.muted=true;v.addEventListener('play',update);v.addEventListener('pause',update);v.addEventListener('ended',update);card.querySelector('.model-stage').replaceChildren(v);}}
  pauseAll(scope);await Promise.allSettled([...grid.querySelectorAll('video')].map(v=>v.play()));update();
 });
 function update(){button.textContent=[...grid.querySelectorAll('video')].some(v=>!v.paused&&!v.ended)?'Pause excerpts':'Play six-model excerpts';}
 scope.append(grid);return scope;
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
function caseSequence(id,{compact=false}={}){
 const c=capabilityCases.find(c=>c.id===id),root=element('div','case-sequence');if(!c)return root;
 const head=element('div','case-heading');head.append(element('p','eyebrow',c.axis),element('h4','',id==='rapid'?'Watch the clock: 05 left → TIME UP.':id==='constraints'?'Bomb placed → health lost → attempt ends.':c.title));root.append(head);
 const pair=element('div','case-pair'),left=element('div','case-evidence'),frames=element('div','frame-sequence');
 let events=c.events.map((x,i)=>({x,i}));if(compact&&id==='constraints')events=events.filter(e=>[0,2,3].includes(e.i));
 for(const {x:[sec,title,body],i} of events){const fig=element('figure'),img=element('img');img.src=`assets/evidence/${id}-${i}.webp`;img.alt=`${c.game}, source ${sec} s: ${title}`;img.loading='lazy';fig.append(img);const cap=element('figcaption');cap.append(element('span','frame-time',timeText(sec)),element('strong','',title));if(!compact)cap.append(element('span','',body));fig.append(cap);frames.append(fig);}
 left.append(frames);
 if(c.video){const b=element('button','text-button','Play the annotated sequence ↗');b.type='button';b.addEventListener('click',()=>openMedia({clip:`assets/evidence/${id}-annotated.mp4`,poster:`assets/evidence/${id}-0.webp`},c.game,c.limit+' Recorded excerpt with source clock, original speed.'));left.append(b);}
 const note=element('details','evidence-notes');note.append(element('summary','','Source and interpretation'),element('p','media-note',c.limit+' Still-frame gaps skip source time.'));left.append(note);pair.append(left,robotCounterpart(c));root.append(pair);return root;
}
const allTasks=taskLibrary.flatMap(g=>g.tasks.map(t=>({game:g,task:t,key:`${g.id}/${t.number}`})));
function openComparison(key,caseId){const {game,task}=findTask(key);if(!task)return;prepareDialog(`${game.name} · ${task.title}`,task.goal+' Each video is an independent excerpt. Source scores are omitted where visual verification is unresolved.');dialog.classList.add('comparison-dialog');const media=document.querySelector('#dialog-media');media.append(comparisonGrid(game,task));const cid=caseId??exactCases[key];if(cid)media.append(caseSequence(cid));dialog.showModal();}
const categories=[['all','All 19 tasks'],['rapid','Timing'],['constraints','Instructions'],['physics','Changed physics'],['spatial','Spatial relations'],['precision','Precise control'],['world','World modeling'],['feedback','Retries']];let activeCategory='all';
for(const [key,label] of categories){const b=element('button','filter-chip',label);b.type='button';b.dataset.filter=key;b.addEventListener('click',()=>{activeCategory=key;renderWall();});document.querySelector('#gallery-filters').append(b);}
let wallObserver;
function renderWall(){
 wallObserver?.disconnect();document.querySelectorAll('#task-wall video').forEach(v=>v.pause());
 const motionAllowed=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(motionAllowed)wallObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)entry.target._startPreview?.();else entry.target._pausePreview?.();}},{threshold:.65});
 const visible=allTasks.filter(({game,task})=>activeCategory==='all'||lens(game,task)[0]===activeCategory),wall=document.querySelector('#task-wall');wall.replaceChildren();
 for(const {game,task,key} of visible){
  const available=task.runs.filter(r=>r.clip),pick=available[0],{run}=mediaFor(pick),tile=element('button','task-tile');tile.type='button';tile.setAttribute('aria-label',`Compare six models: ${game.name}, task ${task.number}`);
  const media=element('div','task-tile-media'),img=element('img');img.src=run.poster;img.alt=task.title;img.loading='lazy';media.append(img,element('span','tile-tag',`${run.model.split(' ')[0]} · excerpt`),element('span','tile-play','▶'));
  const name=element('div','tile-copy');name.append(element('span','tile-axis',lens(game,task)[1]),element('strong','',task.title),element('span','tile-game',`${game.name} · ${available.length}/6 clips`));tile.append(media,name);tile.addEventListener('click',()=>openComparison(key));
  let preview;
  tile._startPreview=()=>{if(!motionAllowed||dialog.open)return;if(!preview){preview=makeVideo(run,`${game.name} preview`);preview.controls=false;preview.muted=true;preview.loop=true;preview.setAttribute('aria-hidden','true');preview.className='tile-preview';media.append(preview);}preview.play().catch(()=>{});};tile._pausePreview=()=>preview?.pause();tile.addEventListener('pointerenter',tile._startPreview);tile.addEventListener('pointerleave',tile._pausePreview);tile.addEventListener('focusout',tile._pausePreview);wall.append(tile);wallObserver?.observe(tile);
 }
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===activeCategory)));document.querySelector('#collection-status').textContent=`Showing ${visible.length} tasks · missing videos are marked separately from unevaluated model positions.`;
}
renderWall();
const diagnostics=[
 {id:'d1',kicker:'D1 / CHANGED PHYSICS',title:'A model can handle one physical change and fail another.',lead:'GPT succeeds at four of five gravity settings. But stronger braking reverses its lead over Claude. Robustness is specific to the physical parameter being changed.',metric:['4/5','gravity settings solved by GPT'],method:'Gravity, braking torque and buoyancy are swept from 0.5× to 1.5× their defaults. These are task-specific scores from different games.',note:'Single runs, unequal budgets and disclosed rules limit causal attribution. Hollow Knight clips below illustrate changed gravity; the measured D1 sweep uses Human: Fall Flat, ETS 2 and Subnautica.'},
 {id:'d2',kicker:'D2 / MEMORY UNDER INTERFERENCE',title:'New tasks do not always erase the first instruction.',lead:'With the tested history access, GPT follows the early requirement in 71.4–100% of cases across eight matched conditions. At the longest delay, GPT records 71.4% and Claude 57.4%.',metric:['71.4–100%','early-requirement adherence · GPT'],method:'The same seven games at each condition. Competing requests intervene before the delayed action; sequences can last up to two hours.',note:'Adherence combines retrieval, prioritization and execution. Raw seven-game means, no smoothing; source table dated 27 Nov 2026. The matched cue, intervening log and final-action recording are still pending.'},
 {id:'d3',kicker:'D3 / RETAINED FEEDBACK, FIXED WEIGHTS',title:'The first failed attempt is not the final limit.',lead:'With history and feedback retained, later attempts recover some initial failures. GPT overtakes Claude by attempt three and ends at 36.8% cumulative success; Claude reaches 26.3%.',metric:['36.8%','cumulative task success · GPT'],method:'Up to 25 attempts on 19 tasks across nine games. DeepSeek and GLM use 12-task subsets.',note:'Cumulative success alone does not prove feedback learning. Equal-budget retries with cleared, retained and shuffled history are needed to isolate the feedback effect.'},
 {id:'d4',kicker:'D4 / WORLD SPEED',title:'Give the same agent more time. Its performance can change.',lead:'GPT benefits broadly when the world slows. Claude peaks at 0.5×, while Qwen stays below 5% mean opponent damage. There is no shared speed cutoff across models.',metric:['0.1× → 1×','six world speeds · four fighting games'],method:'Game-time action duration and the simulated horizon stay fixed across speed conditions. The metric is opponent health depleted, not success rate.',note:'Slower worlds also allow more model calls. The curves do not isolate latency from call budget. The TEKKEN clips below illustrate three settings; the plot averages four fighting games.'}
];
function paperPlot(d){const fig=element('figure','diagnostic-plot');const link=element('a');link.href=d.id==='d2'?'assets/studies/d2-matched.pdf':'assets/studies/diagnostics.pdf';link.target='_blank';link.rel='noopener';const img=element('img');img.src=d.id==='d2'?'assets/studies/d2-matched.svg':`assets/studies/${d.id}.webp`;img.alt=`${d.id.toUpperCase()} measured result: ${d.title}`;img.loading='lazy';link.append(img);fig.append(link,element('figcaption','media-note',d.id==='d2'?'Matched seven-game means · no smoothing · click to enlarge':'Original result panel from the paper · click to enlarge'));return fig;}
function clipTriptych(clips,note){const group=element('div','clip-triptych');for(const c of clips){const fig=element('figure'),video=makeVideo(c,c.label);video.addEventListener('play',()=>pauseAll(group));fig.append(video,element('figcaption','',c.label));group.append(fig);}const root=element('div','related-clips');root.append(group,element('p','media-note',note));return root;}
function feedbackPlayer(){const c=capabilityCases.find(c=>c.id==='feedback'),root=element('div','feedback-player');const video=makeVideo({clip:'assets/evidence/feedback-annotated.mp4',poster:'assets/evidence/feedback-0.webp'},'Claude Dying Light setback: grip, stamina warning, below the ledge');video.addEventListener('play',()=>pauseAll(root));const caption=element('p','event-caption','82.2 s · The edge is gripped. Contact is visible; a stable arrival is not secured.');const buttons=element('div','event-buttons');const times=[2.2,18.6,34.9];
 c.events.forEach(([sec,title,body],i)=>{const b=element('button','',title);b.type='button';b.addEventListener('click',()=>{const seek=()=>{video.currentTime=times[i];};if(video.readyState>=1)seek();else video.addEventListener('loadedmetadata',seek,{once:true});pauseAll(root);video.play().catch(()=>{});});buttons.append(b);});
 video.addEventListener('timeupdate',()=>{const i=video.currentTime<18.6?0:video.currentTime<34.9?1:2;if(video.currentTime<2.2){caption.textContent='Approaching the rock edge · source clock 80 s onward';buttons.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));return;}const [sec,title,body]=c.events[i];caption.textContent=`${sec} s · ${title}. ${body}`;buttons.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));});
 root.append(video,caption,buttons,element('p','media-note','One selected attachment: a setback that feedback could address. This clip does not demonstrate a later improvement.'));return root;}

function proofVideo(key,label,caption){
 const fig=element('figure','proof'),v=makeVideo({clip:`assets/video-cuts/${key}.mp4?v=20261208c`,poster:`assets/video-cuts/${key}.webp?v=20261208c`},label);v.className='proof-film';v.muted=true;v.preload='metadata';fig.append(v,element('figcaption','',caption));return fig;
}
const demandAnalysis={
 d4:{axis:'TIMING / D4',title:'Some timing failures improve when the world slows.',setup:['Damage target + game-time horizon','World speed: 0.1×–1×','Opponent health depleted'],facts:['GPT benefits broadly from slowdown.','Claude peaks at 0.5×; Qwen remains below 5%.'],robot:'rapid',implication:'Put decision and execution time inside the task’s action window.',why:'Measure latency, effective control rate and call budget alongside task outcomes.',exampleTitle:'At one fixed speed, the deadline separates two outcomes.',exampleCaption:'Same 0.5× task: GPT reaches the target; Claude times out. Enlarged health bars and timers locate the difference. The plot above measures the speed sweep.'},
 d2:{axis:'MEMORY / D2',title:'Earlier requirements can survive intervening tasks.',setup:['Same seven games + history access','Competing tasks before delayed action','Initial-requirement adherence'],facts:['GPT: 71.4–100% across eight matched conditions.','Longest delay: GPT 71.4%; Claude 57.4%.'],robot:'memory',implication:'Test the earlier requirement after interference, with history conditions stated.',why:'A covered cue and later retrieval turn memory into an observable decision.'},
 d1:{axis:'PHYSICS / D1',title:'Robustness changes with the physical parameter.',setup:['Task goal within each game','Gravity / braking / buoyancy','Success or task progress'],facts:['GPT solves 4 of 5 gravity settings.','Stronger braking lowers GPT and lets Claude overtake it.'],robot:'physics',implication:'Vary each physical mechanism before calling a controller robust.',why:'A ramp change tests whether actions still reach the same goal when dynamics change.',exampleTitle:'Under low gravity, a high platform is not retained progress.',exampleCaption:'Hollow Knight illustration: 0.2g high platform → ground → ground. Source-time jumps are marked. The measured D1 sweep above uses Human: Fall Flat, ETS 2 and Subnautica.'},
 d3:{axis:'FEEDBACK / D3',title:'Later attempts recover some initial failures.',setup:['Same task + model weights','Attempts with retained history','Cumulative task success'],facts:['GPT overtakes Claude by attempt three.','Final cumulative success: GPT 36.8%; Claude 26.3%.'],robot:'feedback',implication:'Measure how the next action changes after the error.',why:'Compare retained, cleared and shuffled history under equal retry budgets to test the feedback contribution.',exampleTitle:'A setback to revise: grip → stamina warning → progress lost.',exampleCaption:'The clip locates a setback. Later recovery is measured by the curve; this attachment does not show an improved next attempt.'}
};
for(const id of ['d4','d2','d1','d3']){
 const d=diagnostics.find(x=>x.id===id),m=demandAnalysis[id],article=element('article','diagnostic-story');article.id=`diagnostic-${id}`;
 const head=element('header','analysis-heading');head.append(element('p','eyebrow',m.axis),element('h3','',m.title));article.append(head);
 const strip=element('div','test-strip');['KEEP','CHANGE','MEASURE'].forEach((label,i)=>{const block=element('div');block.append(element('b','',label),element('span','',m.setup[i]));strip.append(block);});article.append(strip);
 const measured=element('div','measured-row'),readout=element('div','measured-readout');readout.append(element('p','eyebrow','MEASURED RESULT'));for(const fact of m.facts)readout.append(element('p','',fact));measured.append(paperPlot(d),readout);article.append(measured);
 const row=element('div','evidence-row'),left=element('div','case-meaning');
 if(id==='d2'){
  left.append(element('h4','','Earlier cue → intervening work → delayed action.'));const chain=element('div','recall-protocol');for(const [title,body] of [['Keep','The initial requirement'],['Intervene','New tasks and observations'],['Check','The later action']]){const step=element('div');step.append(element('strong','',title),element('span','',body));chain.append(step);}left.append(chain,element('p','media-note','Measured aggregate result above. A matched instruction, intervening log and final-action recording are pending.'));
 }else{
  left.append(element('h4','',m.exampleTitle));
  if(id==='d3'){const player=feedbackPlayer();player.querySelector('.media-note')?.remove();left.append(player,element('p','media-note',m.exampleCaption));}
  else left.append(proofVideo(id==='d4'?'timing':'gravity',m.exampleTitle,m.exampleCaption));
 }
 const right=element('aside','embodied-note');right.append(element('p','eyebrow','IMPLICATION FOR A ROBOT'),element('h4','',m.implication),element('p','',m.why));right.append(robotCounterpart(capabilityCases.find(c=>c.id===m.robot)));row.append(left,right);article.append(row);
 const limits=element('details','data-details');limits.append(element('summary','','Experiment setup and interpretation'),element('p','',d.method),element('p','',d.note));article.append(limits);document.querySelector('#diagnostic-stories').append(article);
}
// The play control is explicit, including when native controls are hidden over a poster.
document.querySelectorAll('.proof').forEach(fig=>{
 const video=fig.querySelector('video'),button=element('button','proof-toggle');button.type='button';
 const key=video.getAttribute('src').split('/').pop().split('.')[0],seconds=key==='timing'?15:key.endsWith('-six')?9:12;
 button.setAttribute('aria-label',`Play comparison: ${video.getAttribute('aria-label')}`);
 const state=()=>{button.textContent=video.paused?`▶ Play ${seconds}s`:'Ⅱ Pause';};state();
 button.addEventListener('click',()=>{if(video.paused){if(video.ended)video.currentTime=0;pauseAll(fig);video.play().catch(()=>{});}else video.pause();});
 ['play','pause','ended'].forEach(name=>video.addEventListener(name,state));fig.prepend(button);
});

// Every evidence film keeps its meaning visible in the poster; playback opens the process.
document.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>{if(!v.paused)pauseAll(v.closest('figure')??v.parentElement);}));
for(const [id,label] of [['gpt','GPT → H3'],['claude','Claude → H3'],['gemini','Gemini → H3'],['native_h3','H3 direct']]){const fig=element('figure'),v=makeVideo({clip:`assets/studies/generation-${id}.mp4`,poster:`assets/studies/generation-${id}.jpg`},label);v.addEventListener('play',()=>pauseAll(fig));fig.append(v,element('figcaption','',label));document.querySelector('#generation-clips').append(fig);}
function openHash(){const hash=location.hash;const match=/^#demo-(.+)-(\d+)$/.exec(hash);if(match&&!['tekken-8/3','isaac/4'].includes(`${match[1]}/${match[2]}`))openComparison(`${match[1]}/${match[2]}`);const cases=/^#case-(.+)$/.exec(hash);if(cases){if(cases[1]==='memory')document.querySelector('#diagnostic-d2').scrollIntoView();else{const entry=Object.entries(exactCases).find(([k,v])=>v===cases[1]);if(entry)openComparison(entry[0]);else if(cases[1]==='world')openComparison('isaac/4','world');}}}
window.addEventListener('hashchange',openHash);openHash();
