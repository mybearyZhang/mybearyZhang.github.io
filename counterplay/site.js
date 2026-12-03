const models = [
  {name:'GPT-6 Astra',short:'GPT',color:'#3ca6ee'},
  {name:'Claude Opus 5.5',short:'Claude',color:'#e26858'},
  {name:'Gemini 4 Argon',short:'Gemini',color:'#49a768'},
  {name:'Qwen 3.8 Max',short:'Qwen',color:'#d9ad19'},
  {name:'DeepSeek V4.1 Flash',short:'DeepSeek',color:'#9672e3'},
  {name:'GLM 5.3 Flash',short:'GLM',color:'#2eaca5'}
];
const gallery = document.querySelector('#comparison-gallery');
const filters = document.querySelector('#game-filters');
const completeOnly = document.querySelector('#complete-only');
let activeGame = 'all';
const recordBase = 'https://sii-czxy.feishu.cn/wiki/I9qfwoIfKiRJinkOxNNcE77nnYQ?table=tbluCT5Z62RvZYT0&view=vewUTA0L7p&record=';
const orderedGames = [...taskLibrary].sort((a,b)=>{
  const priority={'isaac':0,'tekken-8':1,'dying-light-2':2};
  return (priority[a.id]??3)-(priority[b.id]??3);
});
function element(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
function pauseOutside(scope){document.querySelectorAll('video').forEach(v=>{if(!scope.contains(v))v.pause();});}
function makeVideo(run,label){
  const video=element('video');video.controls=true;video.playsInline=true;video.preload='none';video.poster=run.poster;video.src=run.clip;video.setAttribute('aria-label',label);return video;
}
function comparisonTask(game,task){
  const article=element('article','task-comparison');article.id=`demo-${game.id}-${task.number}`;
  const head=element('div','task-heading');
  const title=element('div');title.append(element('p','eyebrow',`${game.name} / TASK ${task.number}`),element('h3','',task.title));
  const play=element('button','button play-group','Play available clips');play.type='button';
  const grid=element('div','model-grid');
  for(const model of models){
    const run=task.runs.find(r=>r.model===model.name);
    const card=element('figure','model-card');card.style.setProperty('--model-color',model.color);
    const caption=element('figcaption','model-caption');caption.append(element('strong','',model.name));
    card.append(caption);
    if(run?.clip){
      const video=makeVideo(run,`${game.name}, Task ${task.number}, ${model.name}`);
      video.addEventListener('play',()=>pauseOutside(article));
      card.append(video,element('p','source-clock',`Source ${run.start} s · excerpt`));
    }else{
      const empty=element('div','missing-clip');empty.append(element('span','',run?'Recording pending':'Not evaluated'));
      if(run?.record){const link=element('a','','Source record ↗');link.href=recordBase+run.record;link.target='_blank';link.rel='noopener';empty.append(link);}
      card.append(empty);
    }
    grid.append(card);
  }
  play.addEventListener('click',async()=>{
    const videos=[...grid.querySelectorAll('video')];
    if(videos.some(v=>!v.paused&&!v.ended)){videos.forEach(v=>v.pause());}
    else{pauseOutside(article);await Promise.allSettled(videos.map(v=>v.play()));}
    update();
  });
  function update(){play.textContent=[...grid.querySelectorAll('video')].some(v=>!v.paused&&!v.ended)?'Pause clips':'Play available clips';}
  grid.addEventListener('play',update,true);grid.addEventListener('pause',update,true);grid.addEventListener('ended',update,true);
  const lenses={'tekken-8':['rapid','Rapid Reaction'],'isaac':['constraints','Instruction Following'],'dying-light-2':task.number===4?['feedback','Feedback Self-Improvement']:['precision','Fine Motor Control'],'metro-exodus':['world','World Modeling'],'art-of-rally':['precision','Fine Motor Control'],'celeste':['precision','Fine Motor Control'],'hollow-knight':task.number===1?['precision','Fine Motor Control']:['physics','Counterfactual Adaptation'],'xcom-2':['constraints','Instruction Following'],'rail-route':['world','World Modeling'],'world-of-goo-2':['world','World Modeling'],'tainted-grail':['spatial','Spatial Reasoning'],'outward':['world','World Modeling']};
  const lens=lenses[game.id];const axis=element('a','task-axis',`Case lens / ${lens[1]} · see the explained case ↗`);axis.href=`#case-${lens[0]}`;
  head.append(title,play);article.append(head,axis,element('p','task-goal',task.goal),grid);return article;
}
function renderGallery(){
  gallery.querySelectorAll('video').forEach(v=>v.pause());const fragment=document.createDocumentFragment();let tasks=0,runs=0;
  for(const game of orderedGames){
    if(activeGame!=='all'&&activeGame!==game.id)continue;
    const gameTasks=game.id==='tekken-8'?[...game.tasks].sort((a,b)=>Number(b.number===3)-Number(a.number===3)):game.tasks;
    for(const task of gameTasks){const count=models.filter(m=>task.runs.some(r=>r.model===m.name&&r.clip)).length;if(completeOnly.checked&&count<6)continue;fragment.append(comparisonTask(game,task));tasks++;runs+=count;}
  }
  if(!tasks)fragment.append(element('p','empty-state','No complete six-model recording set is available for this game yet. Turn off the filter to see the available runs.'));
  gallery.replaceChildren(fragment);document.querySelector('#gallery-count').textContent=`${tasks} tasks · ${runs} playable excerpts · fixed order: GPT / Claude / Gemini / Qwen / DeepSeek / GLM`;
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.game===activeGame)));
}
for(const game of [{id:'all',name:'All 12 games'},...taskLibrary]){const button=element('button','',game.name);button.type='button';button.dataset.game=game.id;button.addEventListener('click',()=>{activeGame=game.id;renderGallery();});filters.append(button);}
for(const model of models){const label=element('span','',model.name);label.style.setProperty('--model-color',model.color);document.querySelector('#model-key').append(label);}
completeOnly.addEventListener('change',renderGallery);
renderGallery();
function openHash(){
  let hash=location.hash;if(hash==='#demos'||hash==='#task-library'){document.querySelector('#raw-library').open=true;document.querySelector('#raw-library').scrollIntoView();return;}
  const match=/^#demo-(.+)-(\d+)$/.exec(hash);if(!match)return;
  const game=taskLibrary.find(g=>g.id===match[1]);if(!game||!game.tasks.some(t=>t.number===Number(match[2])))return;
  document.querySelector('#raw-library').open=true;
  if(activeGame!=='all'&&activeGame!==game.id||completeOnly.checked){activeGame=game.id;completeOnly.checked=false;renderGallery();}
  requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView());
}
window.addEventListener('hashchange',openHash);openHash();

const diagnostics=[
 {id:'d1',name:'Physical adaptation',question:'Which physical changes can an agent accommodate?',method:'Gravity, braking torque and buoyancy are swept from 0.5× to 1.5× the defaults, keeping the goal within each task.',finding:'Robustness is parameter-specific. GPT solves four of five gravity conditions; Claude improves as braking strengthens. Off-default buoyancy progress is lower for all three.',note:'Task-specific scores differ. Single runs, unequal durations and some disclosed rules limit causal comparisons.',clips:[['assets/gravity-normal','Hollow Knight · 1.0g'],['assets/gravity-heavy','Hollow Knight · 1.5g'],['assets/gravity-light','Hollow Knight · 0.2g']],clipNote:'Related gameplay illustration: GPT under three gravity settings in Hollow Knight. The plotted D1 sweep uses Human: Fall Flat, ETS 2 and Subnautica.'},
 {id:'d2',name:'Memory under interference',question:'Will the early requirement survive new requests?',method:'An initial requirement is followed by competing tasks before the delayed action. Sequences span seven games and can last up to two hours.',finding:'Leading agents retain early requirements across intervening tasks, with GPT most robust in the reported comparison.',note:'Adherence combines retrieval, prioritization and execution under the available history. It does not isolate forgetting.',clips:[]},
 {id:'d3',name:'Recovery across retries',question:'Can agents recover after an initial failure?',method:'Feedback and trial history are retained across up to 25 attempts, with fixed weights. The experiment covers 19 tasks in nine games; DeepSeek and GLM use 12-task subsets.',finding:'GPT reaches 36.8% cumulative success and Claude 26.3%. GLM recovers some tasks only at attempts 23 and 24.',note:'Cumulative success is not a direct estimate of feedback learning; equal-budget history controls are needed.',related:[['dying-light-2',4,'GPT-6 Astra'],['dying-light-2',4,'Claude Opus 5.5'],['dying-light-2',4,'DeepSeek V4.1 Flash']],clipNote:'Selected Dying Light 2 task-4 excerpts illustrate the retry trajectories. Independent excerpt clocks are not aligned attempts.'},
 {id:'d4',name:'Game-speed sensitivity',question:'How much must the world slow down?',method:'Six speeds from 0.1× to 1× are tested across four fighting games and six models, keeping game-time action duration and the simulated horizon fixed.',finding:'Models respond differently: GPT benefits broadly from slowdown, Claude peaks at 0.5×, and Qwen stays below 5% mean opponent damage.',note:'The plotted metric is mean opponent health depleted, not success rate. Slower play also permits more model calls.',related:[['tekken-8',1,'GPT-6 Astra'],['tekken-8',2,'GPT-6 Astra'],['tekken-8',3,'GPT-6 Astra']],clipNote:'GPT in TEKKEN 8 at 0.1×, 0.25× and 0.5×. The aggregate curve averages four fighting games.'}
];
function addClipGrid(parent,clips,note){
 if(!clips.length)return;const grid=element('div','study-clips');
 for(const clip of clips){const figure=element('figure');const video=makeVideo(clip,clip.label);video.addEventListener('play',()=>pauseOutside(parent));figure.append(video,element('figcaption','',clip.label));grid.append(figure);}
 parent.append(grid,element('p','media-note',note));
}
for(const d of diagnostics){
 const article=element('article','diagnostic-panel');article.id='diagnostic-'+d.id;
 const title=element('div','diagnostic-title');title.append(element('span','diagnostic-number',d.id.toUpperCase()),element('h3','',d.name));
 const body=element('div','diagnostic-body');const copy=element('div','diagnostic-copy');copy.append(element('h4','',d.question),element('p','',d.method),element('p','finding',d.finding));
 const fig=element('figure','paper-figure');const link=element('a');link.href='assets/studies/diagnostics.pdf';link.target='_blank';link.rel='noopener';const img=element('img');img.src=`assets/studies/${d.id}.webp`;img.loading='lazy';img.alt=`${d.id.toUpperCase()} panel from the paper: ${d.name}`;link.append(img);fig.append(link);body.append(copy,fig);article.append(title,body);
 let clips=(d.clips??[]).map(([stem,label])=>({clip:stem+'.mp4',poster:stem+'.jpg',label}));
 for(const [slug,num,name] of d.related??[]){const task=taskLibrary.find(g=>g.id===slug)?.tasks.find(t=>t.number===num);const run=task?.runs.find(r=>r.model===name&&r.clip);if(run)clips.push({...run,label:d.id==='d4'?['0.1× speed','0.25× speed','0.5× speed'][num-1]:name});}
 const caseMap={d1:'physics',d2:'memory',d3:'feedback',d4:'rapid'};const caseLink=element('a','diagnostic-case-link','See the corresponding capability case and robot task ↗');caseLink.href=`#case-${caseMap[d.id]}`;article.append(caseLink);
 addClipGrid(article,clips,d.clipNote);article.append(element('p','method-note',d.note));document.querySelector('#diagnostic-panels').append(article);
}
const generationClips=['gpt','claude','gemini','native_h3'].map((id,i)=>({clip:`assets/studies/generation-${id}.mp4`,poster:`assets/studies/generation-${id}.jpg`,label:['GPT → CWM / H3','Claude → CWM / H3','Gemini → CWM / H3','H3 without proxy'][i]}));
addClipGrid(document.querySelector('#generation-clips'),generationClips,'Same reversed-boost request, different generated consequences. These are video-generation outputs; aggregate rule results are reported below.');
document.querySelector('.hero video').addEventListener('play',()=>pauseOutside(document.querySelector('.hero')));
