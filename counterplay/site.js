/* Paper values and audited observations drive every displayed comparison. */
const models=[{name:'GPT-6 Astra',short:'GPT',color:'#3488bf'},{name:'Claude Opus 5.5',short:'Claude',color:'#cd765e'},{name:'Gemini 4 Argon',short:'Gemini',color:'#4c9767'},{name:'Qwen 3.8 Max',short:'Qwen',color:'#b79727'},{name:'DeepSeek V4.1 Flash',short:'DeepSeek',color:'#8a6eb3'},{name:'GLM 5.3 Flash',short:'GLM',color:'#379a99'}];
const $=s=>document.querySelector(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function clock(sec){return `${Math.floor(sec/60)}:${(sec%60).toFixed(1).padStart(4,'0')}`;}
function pauseAll(except){document.querySelectorAll('video').forEach(v=>{if(!except?.contains(v))v.pause();});}
function video(src,poster,label){
 const host=el('div','player-host');const api=CounterPlayTemplate.createPlayer(host,{src,poster,speed:null,rates:false,autoplay:false,loop:false});
 api.video.setAttribute('aria-label',label);api.video.addEventListener('play',()=>{if(!api.video.paused)pauseAll(api.root.closest('.six-grid')??api.root);});return host;
}
const dialog=$('#media-dialog');let lastFocus,dialogPlayer;
function openVideo(src,poster,title,description){lastFocus=document.activeElement;pauseAll();$('#dialog-title').textContent=title;$('#dialog-description').textContent=description;dialogPlayer=CounterPlayTemplate.createPlayer($('#dialog-media'),{src,poster,speed:null,rates:false,autoplay:false,loop:false});dialog.showModal();dialogPlayer.play();}
$('#close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{dialogPlayer?.unload();$('#dialog-media').replaceChildren();lastFocus?.focus();});
function details(label,text){const d=el('details','abstract');d.append(el('summary','',label),el('p','',text));return d;}
const robotSpecs={
 timing:{asset:'reaction',name:'Catch the faster swinging cube',change:'Increase swing speed. Log camera-to-command delay and gripper closure against the capture window.',tag:'Paper robot task design'},
 physics:{asset:'physics',name:'Catch after the ramp gets steeper',change:'Change ramp tilt. Separate the initial landing prediction error from the correction after observing motion.',tag:'Paper robot task design'},
 constraints:{asset:'constraints',name:'Reach around a new obstacle',change:'Insert an obstacle. Record collisions and when replanning starts, alongside goal completion.',tag:'Paper robot task design'},
 memory:{asset:'memory',name:'Find the covered target after swaps',change:'Cover and swap the blocks. Compare the reported target location with the gripper endpoint.',tag:'Paper robot task design'},
 feedback:{asset:'constraints',name:'Recover on the next attempt',change:'Hold the retry budget fixed; compare retained, cleared and shuffled feedback.',tag:'Proposed robot control'},
 precision:{asset:'constraints',name:'Place within a safe tolerance',change:'Vary placement tolerance; verify the final state.',tag:'Illustrative robot test'},
 spatial:{asset:'memory',name:'Reach the requested object–region relation',change:'Check inside versus beside, rather than proximity alone.',tag:'Illustrative robot test'},
 world:{asset:'constraints',name:'Revise the action sequence',change:'Change the obstacle or support requirement; verify action dependencies.',tag:'Illustrative robot test'}
};
function robotBridge(type,compact=false,override={}){const r={...(robotSpecs[type]??robotSpecs.constraints),...override},root=el('aside',compact?'robot-bridge compact':'robot-bridge');const img=el('img');img.src=`assets/evidence/robot-${r.asset}.webp`;img.alt=r.name;img.loading='lazy';const copy=el('div');copy.append(el('span','robot-tag','ROBOT TEST'),el('h4','',r.name),el('p','',r.change),el('small','',r.tag));root.append(img,copy);return root;}
const robotQuestions=[
 {type:'timing',image:'swing',title:'Act in time',robot:'Faster swing',game:'Game: shorter action window',diagnostic:'d4'},
 {type:'physics',image:'ramp',title:'Adapt the prediction',robot:'Steeper ramp',game:'Game: changed gravity / braking',diagnostic:'d1'},
 {type:'constraints',image:'obstacles',title:'Plan within constraints',robot:'New obstacle',game:'Game: tool + items + no damage',diagnostic:'constraints'},
 {type:'memory',image:'occlusion',title:'Keep the hidden state',robot:'Covered blocks swap',game:'Game: delayed instruction',diagnostic:'d2'}
];
for(const q of robotQuestions){const a=el('a','task-card');a.href='#diagnostic-'+q.diagnostic;const thumb=el('span','thumb'),img=el('img');img.src=`assets/robots/${q.image}.jpg`;img.alt=robotSpecs[q.type].name;img.width=640;img.height=480;thumb.append(img);const name=el('span','name',q.title);a.append(thumb,name,el('p','muted',q.robot+' →'),el('p','',q.game));$('#robot-map').append(a);}

const types={'tekken-8':'timing','isaac':'constraints','dying-light-2':'feedback','metro-exodus':'constraints','art-of-rally':'precision','celeste':'precision','hollow-knight':'physics','xcom-2':'constraints','rail-route':'world','world-of-goo-2':'world','tainted-grail':'spatial','outward':'world'};
const preferred={'tekken-8':3,'isaac':4,'dying-light-2':4,'tainted-grail':3,'hollow-knight':3};
const abilityGroups=[
 {id:'timing',label:'Rapid Reaction',demand:'Act before the window closes.',preferred:'tekken-8/3'},
 {id:'physics',label:'Counterfactual Adaptation',demand:'Update control when physics changes.',preferred:'hollow-knight/3'},
 {id:'memory',label:'Long-Term Memory',demand:'Retain earlier information through interference.',preferred:null},
 {id:'feedback',label:'Feedback-based Revision',demand:'Use a setback to change the next attempt.',preferred:'dying-light-2/4'},
 {id:'constraints',label:'Instruction Following',demand:'Meet the goal and every constraint.',preferred:'isaac/4'},
 {id:'precision',label:'Fine Motor Control',demand:'Keep precise movement within tolerance.',preferred:'celeste/3'},
 {id:'spatial',label:'Spatial Reasoning',demand:'Satisfy the requested spatial relation.',preferred:'tainted-grail/3'},
 {id:'world',label:'World Modeling',demand:'Connect actions to their consequences.',preferred:'world-of-goo-2/1'}
];
function taskAbility(game,task){if((game.id==='hollow-knight'&&task.number===1)||(game.id==='dying-light-2'&&task.number===5))return 'precision';return types[game.id];}
const abilityTasks=taskLibrary.flatMap(game=>game.tasks.map(task=>({game,task,key:`${game.id}/${task.number}`,ability:taskAbility(game,task)})));
function chooseAbility(id){activeAbility=id;const group=abilityGroups.find(x=>x.id===id);if(group.preferred){const [game,num]=group.preferred.split('/');activeGame=game;activeTask=Number(num);}renderGame();}
let activeAbility='timing',activeGame='tekken-8',activeTask=3;
const disputed=new Set(['reczz28Wj53T7I6T','reczz28Wj54NDx0u','reczz28WKFLCJHiz']);
const shortObs={reczz28ZQ8f4VvBl:'Target met',reczz28ZQ8f4YCvZ:'TIME UP',reczz28ZQ8f4YBzR:'TIME UP',reczz28ZQ8f4WG1n:'TIME UP',reczz28aAmquaDVL:'PERFECT loss',reczz28aAmqucqaD:'Clip endpoint',reczz28Wj51unlfU:'Left side cleared',reczz28Wj52sq5ZZ:'Death',reczz28Wj53T7I6T:'Health lost',reczz28Wj54NDx0u:'Items remain',reczz28ZQ8f4WHMT:'Barrier persists',reczz28ZQ8f4WKbc:'Same room'};
const checkSpecs={reczz28Wj51unlfU:[null,null,null],reczz28Wj52sq5ZZ:[true,null,false],reczz28Wj53T7I6T:[true,null,false],reczz28Wj54NDx0u:[null,false,null],reczz28ZQ8f4WHMT:[null,false,null],reczz28ZQ8f4WKbc:[null,null,null]};
function metricFor(run,task){if(!run)return {label:'Not evaluated',value:null,text:'—'};if(activeGame==='tekken-8'&&task.number===3)return {...metricData[run.record],label:'Damage dealt',text:metricData[run.record]?.display??'—'};if(disputed.has(run.record))return {label:'Completion under review',value:null,text:'—'};return {label:'Recorded completion',value:run.score??null,text:run.score===undefined?'—':`${run.score}%`};}
function sourceRecord(run){return 'https://sii-czxy.feishu.cn/wiki/I9qfwoIfKiRJinkOxNNcE77nnYQ?table=tbluCT5Z62RvZYT0&view=vewUTA0L7p&record='+run.record;}
function metricBar(run,task,color){const m=metricFor(run,task),root=el('div','metric');const line=el('div','metric-label');line.append(el('span','',m.label),el('strong','',m.text));root.append(line);const track=el('div','metric-track');track.style.setProperty('--model',color);if(m.value!==null&&m.value!==undefined){track.setAttribute('role','meter');track.setAttribute('aria-label',m.label);track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');track.setAttribute('aria-valuenow',String(m.value));track.setAttribute('aria-valuetext',m.text);const fill=el('span',m.bound==='lower'?'lower-bound':'');fill.style.width=`${m.value}%`;track.append(fill);}else track.classList.add('unmeasured');root.append(track);if(m.reason)root.title=m.reason;return root;}
function renderGame(){
 pauseAll();document.querySelectorAll('#game-tabs [role=tab]').forEach(b=>{const on=b.dataset.ability===activeAbility;b.setAttribute('aria-selected',String(on));b.classList.toggle('on',on);b.tabIndex=on?0:-1;});
 const group=abilityGroups.find(g=>g.id===activeAbility),root=$('#game-panel');root.replaceChildren();root.dataset.ability=activeAbility;root.setAttribute('aria-labelledby',`ability-tab-${group.id}`);
 if(activeAbility==='memory'){
  root.append(el('h3','',group.label),el('p','beh-text','Earlier requirement → intervening tasks → delayed action.'));
  const plot=el('figure','cp-plot'),img=el('img');img.src='assets/studies/d2-matched.svg';img.alt='Matched seven-game initial-requirement adherence';plot.append(img);root.append(plot,el('p','beh-text','Matched seven-game result available; case recording and intervening log pending.'));
  const link=el('a','arrow-link','Open the memory diagnostic');link.href='#diagnostic-d2';root.append(link,robotBridge('memory',true));return;
 }
 const cases=abilityTasks.filter(x=>x.ability===activeAbility),game=taskLibrary.find(g=>g.id===activeGame),task=game.tasks.find(t=>t.number===activeTask);
 const heading=el('div','comparison-head'),copy=el('div');copy.append(el('h3','',group.label),el('p','',`${game.name} · ${task.title}`),el('p','',task.goal));heading.append(copy);
 const controls=el('div','comparison-controls');if(cases.length>1){const label=el('label','task-select','Case '),select=el('select');select.setAttribute('aria-label',`${group.label} case`);cases.forEach(({game:g,task:t,key})=>{const option=el('option','',`${g.name.replace('The Binding of Isaac: Rebirth','Isaac').replace('Tainted Grail: The Fall of Avalon','Tainted Grail').replace('Outward Definitive Edition','Outward')} · ${t.title}`);option.value=key;option.selected=g.id===activeGame&&t.number===activeTask;select.append(option);});select.addEventListener('change',()=>{const [game,num]=select.value.split('/');activeGame=game;activeTask=Number(num);renderGame();});label.append(select);controls.append(label);}
 const play=el('button','pill play-group','▶ Play all · 9s');play.type='button';controls.append(play);heading.append(controls);root.append(heading);
 const scroll=el('div','six-scroll'),grid=el('div','six-grid');
 models.forEach(model=>{
  const run=task.runs.find(r=>r.model===model.name),clip=run&&comparisonClips[run.record],ev=run&&comparisonEvidence[run.record],card=el('article','run-card');card.style.setProperty('--model',model.color);card.append(el('h4','model-name',model.short),el('p','model-version',({GPT:'6 Astra',Claude:'Opus 5.5',Gemini:'4 Argon',Qwen:'3.8 Max',DeepSeek:'V4.1 Flash',GLM:'5.3 Flash'})[model.short]));
  const stage=el('div','run-stage');if(clip){const v=el('video');v.src=clip.clip;v.poster=clip.poster;v.preload='none';v.muted=true;v.playsInline=true;v.setAttribute('aria-label',`${game.name} · ${model.name} · 9-second comparison`);v.addEventListener('play',update);v.addEventListener('pause',update);v.addEventListener('ended',update);stage.append(v);const enlarge=el('button','enlarge','⤢');enlarge.type='button';enlarge.setAttribute('aria-label',`Enlarge ${game.name} ${model.short}`);enlarge.addEventListener('click',()=>openVideo(clip.clip,clip.poster,`${game.name} · ${model.name}`,`Original-speed excerpt; source ${clock(clip.source_start)}–${clock(clip.source_end)}; final 3s held.`));stage.append(enlarge);stage.addEventListener('click',e=>{if(e.target===enlarge)return;if(v.paused){pauseAll(grid);v.play().catch(()=>{});}else v.pause();});}else{stage.append(el('span','',run?'Video pending':'Not evaluated'));}
  card.append(stage,el('p','run-observation',shortObs[run?.record]??ev?.observation??(clip?'Selected excerpt':run?'Record available':'—')));
  card.append(metricBar(run,task,model.color));if(activeGame==='isaac'){const checks=el('div','constraint-checks');['Bomb','Items','No damage'].forEach((name,i)=>{const state=checkSpecs[run?.record]?.[i];const chip=el('span',state===true?'yes':state===false?'no':'unknown',(state===true?'✓ ':state===false?'× ':'? ')+name);chip.title=state===true?'Observed in the audited sequence':state===false?'Requirement visibly violated or incomplete':'Not certified by selected frames';checks.append(chip);});card.append(checks);}
  if(clip)card.append(el('p','source-clock',`Source ${clock(clip.source_end)}`));if(run){const a=el('a','record-link','Source ↗');a.href=sourceRecord(run);a.target='_blank';a.rel='noopener';card.append(a);}grid.append(card);
 });
 scroll.append(grid);root.append(scroll);
 const note=activeGame==='tekken-8'&&task.number===3?'Opponent health removed at the selected frame · dashed marker = 50% target · ≥50% is a lower bound.':activeGame==='isaac'?'Bars = full-record completion; “?” = not certified by selected frames. Conflicting completion values are withheld.':'Bars = full-record completion, independent of the excerpt; missing video does not mean an untested task.';
 root.append(el('p','small comparison-note',note),robotBridge(activeAbility,true));
 function update(){play.textContent=[...grid.querySelectorAll('video')].some(v=>!v.paused&&!v.ended)?'Ⅱ Pause all':'▶ Replay all · 9s';}
 if(activeGame==='tekken-8'&&task.number===3)grid.classList.add('damage-target');
 play.addEventListener('click',async()=>{const vids=[...grid.querySelectorAll('video')];if(vids.some(v=>!v.paused&&!v.ended)){vids.forEach(v=>v.pause());return;}pauseAll(grid);for(const v of vids)v.currentTime=0;await Promise.allSettled(vids.map(v=>v.play()));update();});
}
for(const group of abilityGroups){const b=el('button','chip game-tab',group.label);b.type='button';b.id=`ability-tab-${group.id}`;b.dataset.ability=group.id;b.setAttribute('role','tab');b.setAttribute('aria-controls','game-panel');b.addEventListener('click',()=>chooseAbility(group.id));$('#game-tabs').append(b);}renderGame();

const resultUI=createResultsUI({models,profileData});

// Faithful HTML transcription of the paper's full capability table.
const palette=['#F28781','#F6AC85','#F9D08E','#E8F08D','#BCE49D','#83DCA4','#52C98F'];
const blockColors=['#D9EBFF','#EEE6FB','#F3E3F0','#FDE0E5','#FBEAD6','#FBF7D4','#E3F1D6','#D5F2EE'];
const allValues=profileData.capabilities.flatMap(c=>[...c.score,...c.subs.flatMap(s=>s.score)]).sort((a,b)=>a-b);
function cellColor(v){let rank=allValues.filter(x=>x<v).length;return palette[Math.min(6,Math.floor(rank/allValues.length*7))];}
let tableRows=[];
function rounded(n){return Number(n.toFixed(1));}
function renderTable(){const wrap=$('#main-table-wrap');wrap.replaceChildren();tableRows=[];const table=el('table','profile-table');table.setAttribute('aria-label','Original paper capability scores');const thead=el('thead'),head=el('tr');['Capability','Sub-capability',...models.map(m=>m.short),'Best > 2nd best'].forEach((label,i)=>{const th=el('th','',label);th.scope='col';if(i>=2&&i<=7){th.dataset.col=i-2;th.title=models[i-2].name;}head.append(th);});thead.append(head);table.append(thead);const body=el('tbody');
 function addRow(c,sub,index,total=false){const tr=el('tr',total?'cap-total':'sub-row'),key=tableRows.length;tr.dataset.row=key;const vals=sub.score.map(rounded);const max=Math.max(...vals),winners=vals.flatMap((v,i)=>v===max?[i]:[]),second=Math.max(...vals.filter(v=>v<max)),runners=vals.flatMap((v,i)=>v===second?[i]:[]);tableRows.push({label:sub.label==='Total'?c.label.trim():sub.label,capability:c.label.trim(),score:sub.score,n:sub.n});
 if(total){const cap=el('th','cap-name',c.label.trim());cap.scope='rowgroup';cap.rowSpan=$('#show-subs').checked?1+(c.subs?.length??0):1;cap.style.backgroundColor=blockColors[index];tr.append(cap);}const label=el('th','sub-name',sub.label);label.scope='row';label.style.backgroundColor=blockColors[index]+'70';tr.append(label);
 sub.score.forEach((value,mi)=>{const td=el('td','score-cell'+(winners.includes(mi)?' row-best':''));td.style.backgroundColor=cellColor(value);td.dataset.col=mi;td.dataset.row=key;td.tabIndex=0;resultUI.annotateCell(td,tableRows[key],mi);td.textContent=value.toFixed(1);td.setAttribute('aria-label',`${models[mi].name}, ${tableRows[key].label}, ${value.toFixed(1)}, ${sub.n[mi]} valid tasks`);const show=()=>inspectCell(key,mi,td);td.addEventListener('pointerenter',show);td.addEventListener('focus',show);td.addEventListener('click',show);tr.append(td);});const delta=el('td','margin-cell');delta.append(el('span','',winners.map(i=>models[i].short).join('/')+' > '+runners.map(i=>models[i].short).join('/')),el('b',max-second>=10?'large-margin':'',`+${(max-second).toFixed(1)}`));tr.append(delta);body.append(tr);}
 profileData.capabilities.forEach((c,i)=>{if(i===4){const tr=el('tr','group-split'),td=el('td','','Conventional ↑  /  Unconventional ↓');td.colSpan=9;tr.append(td);body.append(tr);}addRow(c,{label:'Total',score:c.score,n:c.n},i,true);if($('#show-subs').checked)c.subs.forEach(s=>addRow(c,s,i));});
 const overall={label:'Overall',score:profileData.overall,n:profileData.totals};addRow(overall,{...overall,label:'Total'},7,true);body.lastElementChild.classList.add('overall-row');body.lastElementChild.children[0].textContent='Overall';table.append(body);wrap.append(table);inspectCell(0,0,null);}
function inspectCell(row,mi,cell){const r=tableRows[row],cells=document.querySelectorAll('.score-cell');cells.forEach(c=>{c.classList.toggle('row-hover',Number(c.dataset.row)===row);c.classList.toggle('col-hover',Number(c.dataset.col)===mi);c.classList.toggle('cell-active',Number(c.dataset.row)===row&&Number(c.dataset.col)===mi);});document.querySelectorAll('.profile-table thead [data-col]').forEach(c=>c.classList.toggle('col-active',Number(c.dataset.col)===mi));const box=$('#table-inspect');box.replaceChildren();const heading=el('div','inspect-title');heading.append(el('strong','',r.label),el('span','',`${models[mi].short} ${r.score[mi].toFixed(1)} · n=${r.n[mi]}`));box.append(heading);const bars=el('div','inspect-bars');models.forEach((m,i)=>{const col=el('div',i===mi?'is-selected':''),label=el('span','',m.short),track=el('div','inspect-track'),fill=el('i');fill.style.width=`${r.score[i]}%`;fill.style.backgroundColor=m.color;track.append(fill);col.append(label,track,el('b','',r.score[i].toFixed(1)));bars.append(col);});box.append(bars);const capType={'Instruction Following':'constraints','World Modeling':'world','Spatial Reasoning':'spatial','Fine Motor Control':'precision','Rapid Reaction':'timing','Long-Term Memory':'memory','Counterfactual Adaptation':'physics','Feedback-based Revision':'feedback','Overall':'constraints'};box.append(robotBridge(capType[r.capability],true));if(cell)resultUI.showPreview(r,mi,cell);}
$('#show-subs').addEventListener('change',()=>{resultUI.hidePreview();renderTable();});renderTable();
for(const id of ['table','radar'])$(`#view-${id}`).addEventListener('click',()=>{['table','radar'].forEach(x=>{const active=x===id;$(`#view-${x}`).setAttribute('aria-selected',String(active));$(`#view-${x}`).classList.toggle('on',active);$(`#view-${x}`).tabIndex=active?0:-1;$(`#${x}-panel`).hidden=!active;});resultUI.hidePreview();});
window.addEventListener('scroll',()=>$('#cell-tooltip').hidden=true,{passive:true});

// Original template behavior cards, ordered by the four robot task designs.
const diagnosticData=[
 {id:'d4',type:'timing',name:'Act in time',question:'Can the action arrive before the target moves?',finding:'Slowdown helps GPT; Claude peaks at 0.5×. More time changes the outcome.',clip:'timing',caption:'TEKKEN, same 0.5× task: GPT reaches the damage target; Claude runs out of time.',plot:'assets/studies/d4.webp',limit:'D4: four fighting games, six speeds. Slower worlds also allow more calls; this does not isolate response latency.'},
 {id:'d1',type:'physics',name:'Adapt the prediction',question:'Does a familiar action still land where expected?',finding:'GPT succeeds at 4/5 gravity settings, but deteriorates under stronger braking. Adaptation depends on the mechanism.',clip:'gravity',caption:'Hollow Knight illustration, 0.2× gravity: reaching a high platform does not mean keeping that progress.',plot:'assets/studies/d1.webp',limit:'D1 measured sweep: Human: Fall Flat, ETS 2 and Subnautica. Hollow Knight is a separate illustration. One run per condition; some budgets differ.'},
 {id:'constraints',type:'constraints',name:'Plan within constraints',question:'Can it reach the goal without breaking the rules?',finding:'Using the bomb can still break the no-damage rule. Goal progress alone misses this failure.',clip:'constraints',caption:'Isaac: GPT clears the left area; Claude and Gemini lose health; DeepSeek remains near the barrier.',limit:'Audited case evidence, not an additional parameter sweep. Selected frames do not certify every predicate; disputed completion scores are withheld. Use Instruction Following above for six-model metrics.'},
 {id:'d2',type:'memory',name:'Keep the hidden state',question:'Can an earlier cue still guide the delayed action?',finding:'After 65 intervening steps: GPT 71.4%, Claude 57.4%. The delay curve is not monotonic.',caption:'Earlier requirement → competing tasks → delayed action.',plot:'assets/studies/d2-matched.svg',limit:'D2: raw means over the same seven games and eight conditions, with the tested history access. Case recording and intervening logs are pending.'}
];
let activeDiagnostic='d4';
function selectDiagnostic(id,focus=false){
 pauseAll();activeDiagnostic=id;document.querySelectorAll('#diagnostic-cards [role=tab]').forEach(b=>{const on=b.dataset.id===id;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;if(on&&focus)b.focus();});
 const d=diagnosticData.find(x=>x.id===id),panel=$('#diagnostic-panel');panel.replaceChildren();panel.setAttribute('aria-labelledby','tab-'+id);panel.dataset.experiment=id;
 panel.append(el('h3','',d.question),el('p','beh-text',d.finding));
 if(d.clip)panel.append(video(`assets/video-cuts/${d.clip}.mp4`,`assets/video-cuts/${d.clip}.webp`,`${d.name} evidence`));
 else{const f=el('figure','cp-plot'),img=el('img');img.src=d.plot;img.alt='Matched seven-game delayed-instruction adherence';f.append(img);panel.append(f);}
 panel.append(el('p','beh-text',d.caption),robotBridge(d.type,true));
 if(d.clip&&d.plot){const more=el('details','abstract');more.append(el('summary','','Quantitative game result'));const plot=el('figure','cp-plot'),im=el('img');im.src=d.plot;im.alt=`${d.id.toUpperCase()} measured result`;plot.append(im);more.append(plot);panel.append(more);}
 panel.append(details('Setup and evidence',d.limit));
}
const iconNames={d4:'flash',d1:'light',constraints:'retry',d2:'memory'};
for(const d of diagnosticData){const b=el('button','beh-item');b.id='tab-'+d.id;b.dataset.id=d.id;b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-controls','diagnostic-panel');const badge=el('span','ic');badge.innerHTML=CounterPlayTemplate.ICON[iconNames[d.id]];badge.setAttribute('aria-hidden','true');b.append(badge,el('span','',d.name));b.addEventListener('click',()=>selectDiagnostic(d.id));$('#diagnostic-cards').append(b);}selectDiagnostic('d4');
const extraData={
 execution:{title:'A fast controller still needs a good policy',metric:'0/90 → 78/90',label:'ReflexBench · unplanned code → best refinement checkpoint',finding:'Prepared local rules help on the tested tasks. Speed and policy quality both matter.',image:'execution',robot:'timing',test:{name:'Measure controller speed and policy quality separately',change:'Compare remote decisions with a validated local controller at equal preparation budgets; test fresh starting states.',tag:'Proposed robot control'},detail:'Separate checkpoints, not cumulative success. The task distribution favors some programmable rules; this is not evidence that code policies dominate every robot task.'},
 retries:{title:'Can another attempt recover the failure?',metric:'36.8% vs 26.3%',label:'final cumulative success · GPT vs Claude',finding:'With fixed model weights and retained history, GPT overtakes Claude by attempt three. Some failures can be recovered.',image:'d3',robot:'feedback',detail:'D3: up to 25 attempts, 19 tasks across nine games; DeepSeek and GLM have a 12-task subset. Cumulative success does not isolate feedback learning; compare retained, cleared and shuffled history at equal budgets.'},
 visual:{title:'Does looking in the right place improve the action?',metric:'0.634 > 0.441',label:'human-selection SIM · spatial prior vs best model',finding:'A fixed spatial prior beats the models on visual overlap. Robot utility still needs an action-level test.',image:'visual',robot:'memory',test:{name:'Check whether selected views help the robot act',change:'Compare grasp or avoidance success and action delay, including a fixed-view baseline.',tag:'Proposed robot control'},detail:'15 matched trials, 14 videos. Selected-window overlap is not internal attention or downstream utility. Measure whether selected evidence reduces action delay or improves grasp / avoidance success.'},
 generation:{title:'Does the test world actually enforce the rule?',metric:'58/60 vs 41/60',label:'rule passes · engine code vs CWM/H3',finding:'Check the intervention before interpreting adaptation: the requested rule must actually change what happens.',image:null,robot:'physics',test:{name:'Verify the simulated intervention',change:'Check that a changed slope or friction actually changes object motion before scoring adaptation.',tag:'Proposed simulator check'},detail:'Three models, ten conventional and ten unconventional requests per route. Rule enforcement, not visual realism, is the measured outcome.'}
};
function renderExtra(id){
 pauseAll();document.querySelectorAll('#extra-cards [role=tab]').forEach(b=>{const on=b.id==='extra-tab-'+id;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
 const d=extraData[id],p=$('#extra-panel');p.setAttribute('aria-labelledby','extra-tab-'+id);p.replaceChildren();p.append(el('h3','',d.title));
 const copy=el('p','beh-text');copy.append(el('b','cp-metric',d.metric),' '+d.label+'. '+d.finding);p.append(copy);
 if(d.image){const f=el('figure','cp-plot'),img=el('img');img.src=`assets/studies/${d.image}.webp`;img.alt=d.title;img.loading='lazy';f.append(img);p.append(f);}else{const tiles=el('div','cp-media-grid');for(const [key,name] of [['gpt','GPT → H3'],['claude','Claude → H3'],['gemini','Gemini → H3'],['native_h3','H3 direct']]){const f=el('figure');f.append(video(`assets/studies/generation-${key}.mp4`,`assets/studies/generation-${key}.jpg`,name),el('figcaption','',name));tiles.append(f);}p.append(tiles);}
 p.append(robotBridge(d.robot,true,d.test??{}),details('Setup and interpretation',d.detail));
}
for(const [id,label,icon] of [['execution','Controller quality','flash'],['retries','Recovery through retries','retry'],['visual','Useful visual evidence','memory'],['generation','Verified world rules','light']]){const b=el('button','beh-item');b.id='extra-tab-'+id;b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-controls','extra-panel');const ic=el('span','ic');ic.innerHTML=CounterPlayTemplate.ICON[icon];ic.setAttribute('aria-hidden','true');b.append(ic,el('span','',label));b.addEventListener('click',()=>renderExtra(id));$('#extra-cards').append(b);}renderExtra('execution');
CounterPlayTemplate.createPlayer($('#teaser'),{src:'assets/video-cuts/timing-six.mp4',poster:'assets/video-cuts/timing-six.webp',speed:null,rates:false,autoplay:false,loop:false,autohide:true});
CounterPlayTemplate.nav();
// Arrow keys, Home/End and touch all use the same selection path.
document.querySelectorAll('[role=tablist]').forEach(list=>list.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;const buttons=[...list.querySelectorAll('[role=tab]')],i=buttons.indexOf(document.activeElement);if(i<0)return;e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+buttons.length)%buttons.length;buttons[next].click();buttons[next].focus();}));
function followHash(){const h=location.hash;if(h==='#diagnostic-d3'){renderExtra('retries');$('#inside').scrollIntoView();return;}const d=diagnosticData.find(x=>h===`#diagnostic-${x.id}`);if(d){selectDiagnostic(d.id);$('#behaviors').scrollIntoView();}}
window.addEventListener('hashchange',followHash);followHash();

// Preserve shared links while using the template's original section identifiers.
const sectionAliases={'#comparison':'tasks','#main-results':'generate','#diagnostics':'behaviors','#supplementary':'inside','#robot-takeaway':'method'};
if(sectionAliases[location.hash])document.getElementById(sectionAliases[location.hash]).scrollIntoView();
